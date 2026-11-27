import { useState } from "react"
import { useNavigate } from "react-router"
import Button from "../../../shared/components/atoms/button/Button"
import Text from "../../../shared/components/atoms/text/Text"
import FormField from "../../../shared/components/molecules/formField/FormField"
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import Toast from "../../../shared/components/molecules/toast/Toast"
import { RUTAS } from "../../../app/router/rutas"
import { actualizarPromocion, crearPromocion } from "../api/promocionesApi"
import { useOpcionesPromocion } from "../hooks/useOpcionesPromocion"
import { usePromocion } from "../hooks/usePromocion"
import { puedeEditar } from "../utils/estadoPromocion"
import SelectorLibros from "./SelectorLibros"
import VistaPreviaPromocion from "./VistaPreviaPromocion"

// Valores con los que arranca el formulario
const VALORES_INICIALES = {
    nombre: '', tipo: 'porcentaje', valor: '', alcance: 'libros_seleccionados', libroIds: [], categoriaId: '',
    fechaInicio: '', fechaFin: '', codigoCupon: '', activarAlGuardar: true,
};

const OPCIONES_TIPO = [{ valor: 'porcentaje', etiqueta: 'Porcentaje' }, { valor: 'monto_fijo', etiqueta: 'Monto fijo ($)' }];
const OPCIONES_ALCANCE = [
    { valor: 'libros_seleccionados', etiqueta: 'Libros seleccionados' },
    { valor: 'categoria', etiqueta: 'Categoría' },
    { valor: 'todo_el_catalogo', etiqueta: 'Todo el catálogo' },
];

// Pasa una promocion guardada a los valores del formulario (todo el formulario trabaja con texto)
const valoresDe = (p) => ({
    nombre: p.nombre, tipo: p.tipo, valor: String(p.valor), alcance: p.alcance, libroIds: p.libroIds,
    categoriaId: p.categoriaId ? String(p.categoriaId) : '', fechaInicio: p.fechaInicio, fechaFin: p.fechaFin,
    codigoCupon: p.codigoCupon ?? '', activarAlGuardar: true,
});

// Formulario de promocion, para crear una nueva o editar una existente.
// - id: id de la promocion a editar. Si no se pasa, el formulario es de una promocion nueva.
// Al editar espera a que llegue la promocion; si no existe o ya no se puede editar (solo activas y programadas), lo avisa.
export default function FormPromocion ({ id }) {
    const { datos: promocion, cargando, error } = usePromocion(id);
    if (id === undefined) return <Formulario valoresIniciales={VALORES_INICIALES} />;
    if (error) return <Text>Ocurrió un error al cargar la promoción</Text>;
    if (cargando) return <Text>Cargando...</Text>;
    if (!promocion) return <Text>La promoción no existe</Text>;
    if (!puedeEditar(promocion)) return <Text>Esta promoción no se puede editar porque está {promocion.estado === 'finalizada' ? 'finalizada' : 'cancelada'}</Text>;
    return <Formulario id={id} valoresIniciales={valoresDe(promocion)} />;
}

// Pantalla del formulario: campos a la izquierda y vista previa a la derecha.
// Guarda lo escrito (`valores`, que arranca con `valoresIniciales`) y se lo pasa a los dos lados, asi la vista
// previa se actualiza sola con cada cambio. Al guardar vuelve al listado y le avisa con un Toast (por el state de la ruta).
function Formulario ({ id, valoresIniciales }) {
    const editando = id !== undefined;
    const [valores, setValores] = useState(valoresIniciales);
    const [errores, setErrores] = useState({}); // un mensaje por campo con problema
    const [enviando, setEnviando] = useState(false);
    const [aviso, setAviso] = useState(null); // { id, mensaje } del Toast de error que se muestra, o null
    const { datos: opciones } = useOpcionesPromocion();
    const navigate = useNavigate();

    const libros = opciones?.libros ?? [];
    const categorias = opciones?.categorias ?? [];

    // Guarda el valor de un campo y borra su error
    const poner = (campo, valor) => {
        setValores(anteriores => ({ ...anteriores, [campo]: valor }));
        setErrores(anteriores => ({ ...anteriores, [campo]: undefined }));
    };
    // Devuelve un manejador de onChange que guarda lo escrito en `campo`
    const cambiar = (campo) => (evento) => poner(campo, evento.target.value);

    // Libro que se dibuja en la vista previa y la nota que explica por que ese
    let libroMuestra, nota;
    if (valores.alcance === 'libros_seleccionados') {
        libroMuestra = libros.find(l => l.id === valores.libroIds[0]);
        nota = libroMuestra ? 'Se muestra el primer libro elegido.' : 'Elegí un libro para ver cómo queda.';
    } else if (valores.alcance === 'categoria') {
        libroMuestra = libros.find(l => String(l.categoriaId) === valores.categoriaId);
        nota = libroMuestra ? 'Libro de muestra de la categoría elegida.' : 'Elegí una categoría para ver cómo queda.';
    } else {
        libroMuestra = libros[0];
        nota = 'Libro de muestra del catálogo.';
    }

    const enviar = async (evento) => {
        evento.preventDefault();
        setEnviando(true);
        try {
            const promocion = editando ? await actualizarPromocion(id, valores) : await crearPromocion(valores);
            navigate(RUTAS.panelAdminPromociones, { state: { aviso: `Promoción «${promocion.nombre}» ${editando ? 'actualizada' : 'creada'}` } });
        } catch (error) {
            setErrores(error.errores ?? {}); // si el error no es de validacion no hay campo que marcar
            setAviso({ id: Date.now(), mensaje: error.message });
            setEnviando(false);
        }
    };

    return (
        <div className="row g-4">
            <div className="col-lg-7">
                <PanelCard titulo="Datos de la promoción">
                    <form onSubmit={enviar} noValidate>
                        <div className="row g-3">
                            <div className="col-12">
                                <FormField id="promo-nombre" name="nombre" label="Nombre de la promoción" clase="mb-0"
                                    valor={valores.nombre} onChange={cambiar('nombre')} error={errores.nombre} />
                            </div>

                            <div className="col-12 col-sm-6">
                                <FormField id="promo-tipo" name="tipo" label="Tipo" tipo="select" clase="mb-0"
                                    opciones={OPCIONES_TIPO} valor={valores.tipo} onChange={cambiar('tipo')} />
                            </div>
                            <div className="col-12 col-sm-6">
                                <FormField id="promo-valor" name="valor" label="Valor" tipo="number" placeholder="[X]" clase="mb-0"
                                    minimo="1" maximo={valores.tipo === 'porcentaje' ? '100' : undefined} step="1"
                                    valor={valores.valor} onChange={cambiar('valor')} error={errores.valor} />
                            </div>

                            <div className="col-12">
                                <FormField id="promo-alcance" name="alcance" label="Alcance" tipo="select" clase="mb-0"
                                    opciones={OPCIONES_ALCANCE} valor={valores.alcance} onChange={cambiar('alcance')} />
                            </div>

                            {/* Segun el alcance se elige libros, una categoria o nada */}
                            {valores.alcance === 'libros_seleccionados' && (
                                <div className="col-12">
                                    <SelectorLibros libros={libros} seleccionados={valores.libroIds}
                                        onChange={(ids) => poner('libroIds', ids)} error={errores.libroIds} />
                                </div>
                            )}
                            {valores.alcance === 'categoria' && (
                                <div className="col-12">
                                    <FormField id="promo-categoria" name="categoriaId" label="Categoría" tipo="select" clase="mb-0"
                                        opciones={[{ valor: '', etiqueta: 'Seleccionar categoría...' }, ...categorias.map(c => ({ valor: String(c.id), etiqueta: c.nombre }))]}
                                        valor={valores.categoriaId} onChange={cambiar('categoriaId')} error={errores.categoriaId} />
                                </div>
                            )}

                            <div className="col-12 col-sm-6">
                                <FormField id="promo-inicio" name="fechaInicio" label="Inicio" tipo="date" clase="mb-0"
                                    valor={valores.fechaInicio} onChange={cambiar('fechaInicio')} error={errores.fechaInicio} />
                            </div>
                            <div className="col-12 col-sm-6">
                                <FormField id="promo-fin" name="fechaFin" label="Fin" tipo="date" clase="mb-0"
                                    minimo={valores.fechaInicio || undefined}
                                    valor={valores.fechaFin} onChange={cambiar('fechaFin')} error={errores.fechaFin} />
                            </div>

                            <div className="col-12">
                                <FormField id="promo-cupon" name="codigoCupon" label="Código de cupón (opcional)" placeholder="[CÓDIGO]" clase="mb-0"
                                    valor={valores.codigoCupon} onChange={cambiar('codigoCupon')} error={errores.codigoCupon} />
                            </div>

                            {/* Al editar el estado no cambia, asi que esta opcion solo va en las nuevas */}
                            {!editando && (
                                <div className="col-12">
                                    <FormField id="promo-activar" name="activarAlGuardar" label="Activar al guardar" tipo="checkbox" clase="mb-0"
                                        marcado={valores.activarAlGuardar} onChange={(evento) => poner('activarAlGuardar', evento.target.checked)}
                                        ayuda="Si no se tilda, queda programada hasta su fecha de inicio." />
                                </div>
                            )}

                            <div className="col-12 col-sm-6">
                                <Button type="submit" anchoCompleto disabled={enviando}>{editando ? 'Guardar cambios' : 'Guardar promoción'}</Button>
                            </div>
                            <div className="col-12 col-sm-6">
                                <Button variante="light" anchoCompleto onClick={() => navigate(RUTAS.panelAdminPromociones)}>Cancelar</Button>
                            </div>
                        </div>
                    </form>
                </PanelCard>
            </div>

            {/* La vista previa se queda a la vista al bajar por el formulario (solo en pantallas anchas) */}
            <div className="col-lg-5">
                <div className="sticky-lg-top" style={{ top: '1rem' }}>
                    <VistaPreviaPromocion libro={libroMuestra} tipo={valores.tipo} valor={valores.valor} nota={nota} />
                </div>
            </div>

            {aviso && <Toast key={aviso.id} tipo="error" mensaje={aviso.mensaje} onCerrar={() => setAviso(null)} />}
        </div>
    )
}
