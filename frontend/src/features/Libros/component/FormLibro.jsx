import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router"
import Button from "../../../shared/components/atoms/button/Button"
import Text from "../../../shared/components/atoms/text/Text"
import FormField from "../../../shared/components/molecules/formField/FormField"
import ModalConfirmacion from "../../../shared/components/molecules/modalConfirmacion/ModalConfirmacion"
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import SelectConAlta from "../../../shared/components/molecules/selectConAlta/SelectConAlta"
import Toast from "../../../shared/components/molecules/toast/Toast"
import { RUTAS } from "../../../app/router/rutas"
import { actualizarLibro, crearLibro, darDeBajaLibro } from "../api/librosApi"
import { useCatalogosLibro, useLibro } from "../hooks/useLibros"
import { ESTADOS_LIBRO, IDIOMAS, REGISTROS } from "../utils/catalogos"
import { mananaISO, pasilloDeZona } from "../utils/formato"
import AltaRegistroModal from "./AltaRegistroModal"

// Opciones fijas de los selects
const OPCIONES_IDIOMA = IDIOMAS;
const OPCIONES_ESTADO = Object.entries(ESTADOS_LIBRO).map(([valor, etiqueta]) => ({ valor, etiqueta }));

// Convierte una lista [{ id, nombre }] en opciones de select [{ valor, etiqueta }] (el valor como texto)
const comoOpciones = (lista = []) => lista.map(r => ({ valor: String(r.id), etiqueta: r.nombre }));

// Formulario con todos los campos. Arranca con los valores del libro (o vacio si es nuevo), asi que quien lo usa
// tiene que crearlo cuando ya tiene los datos.
// - libro: el libro a editar (con `stock.actual` real), o undefined si es uno nuevo.
// - catalogos: { autores, editoriales, categorias } para los selects; se actualizan solos al dar de alta uno.
function Formulario ({ libro, catalogos }) {
    const navigate = useNavigate();
    const editando = Boolean(libro);
    const [valores, setValores] = useState({
        titulo: libro?.titulo ?? '',
        autorId: libro ? String(libro.autorId) : '',
        editorialId: libro ? String(libro.editorialId) : '',
        categoriaId: libro ? String(libro.categoriaId) : '',
        isbn: libro?.isbn ?? '',
        idioma: libro?.idioma ?? 'Español',
        paginas: libro ? String(libro.paginas) : '',
        fechaPublicacion: libro?.fechaPublicacion ?? '',
        sinopsis: libro?.sinopsis ?? '',
        precio: libro ? String(libro.precio) : '',
        precioOferta: libro?.precioOferta != null ? String(libro.precioOferta) : '',
        stockInicial: '',
        stockMinimo: libro ? String(libro.stock.minimo) : '',
        pasillo: pasilloDeZona(libro?.stock.ubicacion?.zona),
        estante: libro?.stock.ubicacion?.estante ?? '',
        estado: libro?.estado ?? 'publicado',
        enPreventa: libro?.enPreventa ?? false,
        fechaSalida: libro?.fechaSalida ?? '',
    });
    const [errores, setErrores] = useState({}); // un mensaje por campo con problema
    const [enviando, setEnviando] = useState(false);
    const [altaDe, setAltaDe] = useState(null); // 'autores' | 'editoriales' | 'categorias' mientras la ventana de alta esta abierta
    const [vistaPrevia, setVistaPrevia] = useState(null); // direccion temporal de la imagen elegida, o null
    const [aviso, setAviso] = useState(null); // { id, tipo, mensaje } del Toast que se esta mostrando, o null
    const [confirmandoBaja, setConfirmandoBaja] = useState(false); // true mientras la ventana de confirmacion de la baja esta abierta

    // La vista previa usa una direccion temporal del navegador: se libera al cambiarla y al salir de la pantalla
    const ultimaVistaPrevia = useRef(null);
    useEffect(() => () => { if (ultimaVistaPrevia.current) URL.revokeObjectURL(ultimaVistaPrevia.current); }, []);

    const mostrarAviso = (tipo, mensaje) => setAviso({ id: Date.now(), tipo, mensaje }); // el id nuevo reinicia el Toast

    // Guarda el valor de un campo y borra su error
    const poner = (campo, valor) => {
        setValores(anteriores => ({ ...anteriores, [campo]: valor }));
        setErrores(anteriores => ({ ...anteriores, [campo]: undefined }));
    };
    // Devuelve un manejador de onChange que guarda lo escrito en `campo`
    const cambiar = (campo) => (evento) => poner(campo, evento.target.value);

    // Muestra la imagen elegida como vista previa. Todavia no se guarda: la portada del libro no cambia.
    const elegirImagen = (evento) => {
        if (ultimaVistaPrevia.current) URL.revokeObjectURL(ultimaVistaPrevia.current);
        const archivo = evento.target.files[0];
        ultimaVistaPrevia.current = archivo ? URL.createObjectURL(archivo) : null;
        setVistaPrevia(ultimaVistaPrevia.current);
    };

    // Al marcar o desmarcar la preventa se borra la fecha de salida (solo existe en las preventas)
    const cambiarPreventa = (evento) => {
        setValores(anteriores => ({ ...anteriores, enPreventa: evento.target.checked, fechaSalida: '' }));
        setErrores(anteriores => ({ ...anteriores, fechaSalida: undefined }));
    };

    // Despues de crear un registro nuevo, queda elegido en su select
    const alCrearRegistro = (registro) => {
        poner(REGISTROS[altaDe].campo, String(registro.id));
        setAltaDe(null);
        mostrarAviso('success', `Se agregó ${registro.nombre}`);
    };

    const guardar = async (evento) => {
        evento.preventDefault();
        setEnviando(true);
        try {
            const guardado = editando ? await actualizarLibro(libro.id, valores) : await crearLibro(valores);
            navigate(RUTAS.panelStock, { state: { aviso: editando ? `Libro «${guardado.titulo}» actualizado` : `Libro «${guardado.titulo}» dado de alta` } });
        } catch (error) {
            setErrores(error.errores ?? {}); // si el error no es de validacion no hay campo que marcar
            mostrarAviso('error', error.message);
            setEnviando(false);
        }
    };

    // Da de baja el libro cuando ya se confirmo en la ventana (queda en estado Baja, no se borra)
    const darDeBaja = async () => {
        setEnviando(true);
        try {
            await darDeBajaLibro(libro.id);
            navigate(RUTAS.panelStock, { state: { aviso: `Libro «${libro.titulo}» dado de baja` } });
        } catch (error) {
            setConfirmandoBaja(false);
            mostrarAviso('error', error.message);
            setEnviando(false);
        }
    };

    // Un select con «+» por cada catalogo. Los tres se arman igual y solo cambian estos datos.
    const selectConAlta = (tipo, id, label, placeholder) => (
        <SelectConAlta id={id} name={REGISTROS[tipo].campo} label={label} placeholder={placeholder}
            opciones={comoOpciones(catalogos[tipo])} valor={valores[REGISTROS[tipo].campo]} onChange={cambiar(REGISTROS[tipo].campo)}
            onAgregar={() => setAltaDe(tipo)} textoAgregar={`Agregar ${REGISTROS[tipo].singular}`} error={errores[REGISTROS[tipo].campo]} />
    );

    const portada = vistaPrevia ?? libro?.portadaUrl;

    return (
        <>
            <form onSubmit={guardar} noValidate>
                <div className="row g-4">
                    <div className="col-lg-8">
                        <PanelCard titulo="Datos del libro">
                            <FormField id="libro-titulo" name="titulo" label="Título" tipo="text" maxLength={150}
                                valor={valores.titulo} onChange={cambiar('titulo')} error={errores.titulo} />
                            <div className="row">
                                <div className="col-md-6">{selectConAlta('autores', 'libro-autor', 'Autor', 'Seleccionar autor...')}</div>
                                <div className="col-md-6">{selectConAlta('editoriales', 'libro-editorial', 'Editorial', 'Seleccionar editorial...')}</div>
                                <div className="col-md-6">
                                    <FormField id="libro-isbn" name="isbn" label="ISBN" tipo="text" maxLength={17} ayuda="10 o 13 números; los guiones se ignoran."
                                        valor={valores.isbn} onChange={cambiar('isbn')} error={errores.isbn} />
                                </div>
                                <div className="col-md-6">{selectConAlta('categorias', 'libro-categoria', 'Categoría', 'Seleccionar categoría...')}</div>
                                <div className="col-md-4">
                                    <FormField id="libro-idioma" name="idioma" label="Idioma" tipo="select" opciones={OPCIONES_IDIOMA}
                                        valor={valores.idioma} onChange={cambiar('idioma')} error={errores.idioma} />
                                </div>
                                <div className="col-md-4">
                                    <FormField id="libro-paginas" name="paginas" label="Páginas" tipo="number" placeholder="0" minimo="1" step="1"
                                        valor={valores.paginas} onChange={cambiar('paginas')} error={errores.paginas} />
                                </div>
                                <div className="col-md-4">
                                    <FormField id="libro-fecha-publicacion" name="fechaPublicacion" label="Fecha de publicación" tipo="date"
                                        valor={valores.fechaPublicacion} onChange={cambiar('fechaPublicacion')} error={errores.fechaPublicacion} />
                                </div>
                            </div>
                            <FormField id="libro-sinopsis" name="sinopsis" label="Sinopsis" tipo="textarea" rowsTextArea={6} maxLength={1500} clase="mb-0"
                                valor={valores.sinopsis} onChange={cambiar('sinopsis')} error={errores.sinopsis} />
                        </PanelCard>
                    </div>

                    <div className="col-lg-4">
                        <PanelCard titulo="Portada">
                            <div className="ratio mb-3 border rounded bg-light overflow-hidden" style={{ '--bs-aspect-ratio': '150%' }}>
                                {portada
                                    ? <img src={portada} alt="Portada del libro" className="object-fit-cover" />
                                    : <div className="d-flex align-items-center justify-content-center text-secondary">Portada</div>}
                            </div>
                            <FormField id="libro-portada" name="portada" label="Subir imagen" tipo="file" accept="image/*" clase="mb-0"
                                onChange={elegirImagen} ayuda="Es solo una vista previa: por ahora la imagen no se guarda." />
                        </PanelCard>

                        <PanelCard titulo="Precio y stock">
                            <div className="row">
                                <div className="col-6">
                                    <FormField id="libro-precio" name="precio" label="Precio ($)" tipo="number" placeholder="0" minimo="0" step="0.01"
                                        valor={valores.precio} onChange={cambiar('precio')} error={errores.precio} />
                                </div>
                                <div className="col-6">
                                    <FormField id="libro-precio-oferta" name="precioOferta" label="Precio en oferta ($)" tipo="number" placeholder="Sin oferta" minimo="0" step="0.01"
                                        valor={valores.precioOferta} onChange={cambiar('precioOferta')} error={errores.precioOferta} />
                                </div>
                                <div className="col-6">
                                    {editando
                                        ? <FormField id="libro-stock-actual" name="stockActual" label="Stock actual" tipo="number" disabled
                                            valor={String(libro.stock.actual)} ayuda="Se cambia con «Registrar movimiento»." />
                                        : <FormField id="libro-stock-inicial" name="stockInicial" label="Stock inicial" tipo="number" placeholder="0" minimo="0" step="1"
                                            valor={valores.stockInicial} onChange={cambiar('stockInicial')} error={errores.stockInicial} />}
                                </div>
                                <div className="col-6">
                                    <FormField id="libro-stock-minimo" name="stockMinimo" label="Stock mínimo" tipo="number" placeholder="0" minimo="0" step="1"
                                        valor={valores.stockMinimo} onChange={cambiar('stockMinimo')} error={errores.stockMinimo} />
                                </div>
                                <div className="col-6">
                                    <FormField id="libro-pasillo" name="pasillo" label="Pasillo (opcional)" tipo="text" placeholder="A" maxLength={10} clase="mb-0"
                                        valor={valores.pasillo} onChange={cambiar('pasillo')} error={errores.pasillo} />
                                </div>
                                <div className="col-6">
                                    <FormField id="libro-estante" name="estante" label="Estante (opcional)" tipo="text" placeholder="3" maxLength={10} clase="mb-0"
                                        valor={valores.estante} onChange={cambiar('estante')} error={errores.estante} />
                                </div>
                            </div>
                        </PanelCard>

                        <PanelCard titulo="Publicación">
                            <FormField id="libro-estado" name="estado" label="Estado" tipo="select" opciones={OPCIONES_ESTADO}
                                valor={valores.estado} onChange={cambiar('estado')} error={errores.estado} />
                            <FormField id="libro-preventa" name="enPreventa" label="Libro en preventa" tipo="checkbox"
                                marcado={valores.enPreventa} onChange={cambiarPreventa} />
                            <FormField id="libro-fecha-salida" name="fechaSalida" label="Fecha de salida" tipo="date" minimo={mananaISO()} clase="mb-0"
                                disabled={!valores.enPreventa} valor={valores.fechaSalida} onChange={cambiar('fechaSalida')} error={errores.fechaSalida}
                                ayuda={valores.enPreventa ? 'Tiene que ser una fecha futura.' : 'Solo se completa si el libro está en preventa.'} />
                        </PanelCard>
                    </div>
                </div>

                <div className="d-flex flex-wrap gap-2 mb-3">
                    <Button type="submit" disabled={enviando}>Guardar libro</Button>
                    <Button variante="light" onClick={() => navigate(RUTAS.panelStock)}>Cancelar</Button>
                    {editando && <Button variante="outline" disabled={enviando || libro.estado === 'baja'} onClick={() => setConfirmandoBaja(true)}>Dar de baja</Button>}
                </div>
            </form>

            {/* La ventana tiene su propio formulario: va afuera del formulario del libro */}
            {altaDe && <AltaRegistroModal tipo={altaDe} onCreado={alCrearRegistro} onCerrar={() => setAltaDe(null)} />}
            {confirmandoBaja && (
                <ModalConfirmacion titulo="¿Dar de baja este libro?" textoConfirmar="Sí, dar de baja" onConfirmar={darDeBaja} onCancelar={() => setConfirmandoBaja(false)}
                    texto={`«${libro.titulo}» dejará de mostrarse en la tienda. El historial de ventas y de movimientos de stock se conserva, y se puede reactivar cambiando el estado.`} />
            )}
            {aviso && <Toast key={aviso.id} tipo={aviso.tipo} mensaje={aviso.mensaje} onCerrar={() => setAviso(null)} />}
        </>
    )
}

// Pantalla de alta (sin `id`) o edicion (con `id`) de un libro. Pide lo que hace falta (el libro, los catalogos)
// y, cuando llega, dibuja el formulario.
// - id: id del libro a editar. Sin id es un alta.
export default function FormLibro ({ id }) {
    const { datos: libro, cargando: cargandoLibro, error: errorLibro } = useLibro(id);
    const { datos: catalogos, error: errorCatalogos } = useCatalogosLibro();

    if (errorLibro || errorCatalogos) return <Text>Ocurrió un error al cargar los datos</Text>;
    if (cargandoLibro || !catalogos) return <Text>Cargando...</Text>;
    if (id && !libro) return <Text>El libro no existe.</Text>;

    return <Formulario key={id ?? 'nuevo'} libro={libro} catalogos={catalogos} />
}
