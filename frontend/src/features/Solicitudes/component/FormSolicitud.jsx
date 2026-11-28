import { useState } from "react"
import { useNavigate } from "react-router"
import Button from "../../../shared/components/atoms/button/Button"
import Text from "../../../shared/components/atoms/text/Text"
import FormField from "../../../shared/components/molecules/formField/FormField"
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import Toast from "../../../shared/components/molecules/toast/Toast"
import { RUTAS } from "../../../app/router/rutas"
import { actualizarSolicitud, crearSolicitud } from "../api/solicitudesApi"
import { usePedidoParaSolicitud, useSolicitud } from "../hooks/useSolicitudes"
import { ESTADOS, ESTADOS_FINALES, MOTIVOS, opcionesDe, RESOLUCIONES, TIPOS } from "../utils/catalogos"
import ProductosAfectados from "./ProductosAfectados"
import SelectorPedido from "./SelectorPedido"
import SeguimientoSolicitud from "./SeguimientoSolicitud"

// Opciones fijas de los selects y del radio
const OPCIONES_TIPO = opcionesDe(TIPOS);
const OPCIONES_MOTIVO = opcionesDe(MOTIVOS);
const OPCIONES_ESTADO = opcionesDe(ESTADOS);
const OPCIONES_RESOLUCION = opcionesDe(RESOLUCIONES, 'Sin definir');

// Vuelve al listado de pedidos, en la pestania del tipo indicado, con un aviso para mostrar
const volverA = (navigate, tipo, aviso) => navigate(RUTAS.panelPedidos, { state: { aviso, pestania: tipo === 'devolucion' ? 'devoluciones' : 'reclamos' } });

// Formulario con todos los campos. Arranca con los valores que recibe, asi que quien lo usa tiene que
// crearlo cuando ya tiene los datos (y cambiarle la `key` si cambia la solicitud).
// - solicitud: la solicitud a gestionar, o undefined si es una nueva.
// - pedidoInicial: el pedido ya elegido (al editar o al venir del panel de un pedido), o null.
// - tipoInicial: 'reclamo' o 'devolucion' con el que arranca una solicitud nueva.
function Formulario ({ solicitud, pedidoInicial, tipoInicial }) {
    const navigate = useNavigate();
    const editando = Boolean(solicitud);
    const [pedido, setPedido] = useState(pedidoInicial);
    const [valores, setValores] = useState({
        tipo: solicitud?.tipo ?? tipoInicial,
        seleccion: Object.fromEntries((solicitud?.items ?? []).map(i => [i.libroId, String(i.cantidad)])),
        motivo: solicitud?.motivo ?? 'producto_danado',
        mensaje: solicitud?.mensaje ?? '',
        adjuntos: solicitud?.adjuntos ?? [],
        estado: solicitud?.estado ?? 'abierto',
        resolucion: solicitud?.resolucion ?? '',
        reingresarAStock: solicitud?.reingresarAStock ?? false,
    });
    const [errores, setErrores] = useState({}); // un mensaje por campo con problema
    const [enviando, setEnviando] = useState(false);
    const [aviso, setAviso] = useState(null); // { id, tipo, mensaje } del Toast que se esta mostrando, o null

    const mostrarAviso = (tipo, mensaje) => setAviso({ id: Date.now(), tipo, mensaje }); // el id nuevo reinicia el Toast

    // Guarda el valor de un campo y borra su error
    const poner = (campo, valor) => {
        setValores(anteriores => ({ ...anteriores, [campo]: valor }));
        setErrores(anteriores => ({ ...anteriores, [campo]: undefined }));
    };
    // Devuelve un manejador de onChange que guarda lo escrito en `campo`
    const cambiar = (campo) => (evento) => poner(campo, evento.target.value);

    // Al elegir otro pedido se borran los productos tildados (eran del pedido anterior)
    const elegirPedido = (nuevo) => {
        setPedido(nuevo);
        poner('seleccion', {});
        setErrores(anteriores => ({ ...anteriores, pedidoId: undefined }));
    };

    const guardar = async (evento) => {
        evento.preventDefault();
        setEnviando(true);
        const datos = {
            pedidoId: pedido?.id,
            tipo: valores.tipo,
            items: Object.entries(valores.seleccion).map(([libroId, cantidad]) => ({ libroId: Number(libroId), cantidad: Number(cantidad) })),
            motivo: valores.motivo,
            mensaje: valores.mensaje,
            adjuntos: valores.adjuntos,
            estado: valores.estado,
            resolucion: valores.resolucion,
            reingresarAStock: valores.reingresarAStock,
        };
        try {
            const guardada = editando ? await actualizarSolicitud(solicitud.id, datos) : await crearSolicitud(datos);
            volverA(navigate, guardada.tipo, editando ? `Solicitud ${guardada.numero} actualizada` : `Solicitud ${guardada.numero} registrada`);
        } catch (error) {
            setErrores(error.errores ?? {}); // si el error no es de validacion no hay campo que marcar
            mostrarAviso('error', error.message);
            setEnviando(false);
        }
    };

    const esFinal = ESTADOS_FINALES.includes(valores.estado);

    return (
        <form onSubmit={guardar} noValidate>
            <div className="row g-4">
                <div className="col-lg-8">
                    <SelectorPedido pedido={pedido} onElegir={elegirPedido} bloqueado={editando} error={errores.pedidoId} />

                    <PanelCard titulo="Detalle de la solicitud">
                        <FormField id="sol-tipo" name="tipo" label="Tipo" tipo="radio" opciones={OPCIONES_TIPO} disabled={editando}
                            valor={valores.tipo} onChange={cambiar('tipo')} error={errores.tipo} />

                        <ProductosAfectados items={pedido?.items} seleccion={valores.seleccion}
                            onChange={(seleccion) => poner('seleccion', seleccion)} error={errores.items} />

                        <FormField id="sol-motivo" name="motivo" label="Motivo" tipo="select" opciones={OPCIONES_MOTIVO}
                            valor={valores.motivo} onChange={cambiar('motivo')} error={errores.motivo} />
                        <FormField id="sol-mensaje" name="mensaje" label="Descripción" tipo="textarea" rowsTextArea={4} maxLength={500}
                            valor={valores.mensaje} onChange={cambiar('mensaje')} error={errores.mensaje} />
                        <FormField id="sol-adjuntos" name="adjuntos" label="Adjuntos" tipo="file" multiple clase="mb-0"
                            onChange={(e) => poner('adjuntos', [...e.target.files].map(a => a.name))}
                            ayuda={valores.adjuntos.length ? `Archivos: ${valores.adjuntos.map(a => a.split('/').pop()).join(', ')}` : undefined} />
                    </PanelCard>

                    <PanelCard titulo="Resolución">
                        <FormField id="sol-resolucion" name="resolucion" label="Resolución" tipo="select" opciones={OPCIONES_RESOLUCION}
                            valor={valores.resolucion} onChange={cambiar('resolucion')} error={errores.resolucion}
                            ayuda={esFinal ? undefined : 'Es obligatoria para pasar a Resuelto o Cerrado.'} />
                        <FormField id="sol-estado" name="estado" label="Estado" tipo="select" opciones={OPCIONES_ESTADO}
                            valor={valores.estado} onChange={cambiar('estado')} error={errores.estado} />
                        <FormField id="sol-reingreso" name="reingresarAStock" label="Reingresar los productos al stock" tipo="checkbox" clase="mb-0"
                            marcado={valores.reingresarAStock} disabled={solicitud?.stockReingresado}
                            onChange={(e) => poner('reingresarAStock', e.target.checked)}
                            ayuda={solicitud?.stockReingresado ? 'Los productos ya fueron reingresados al stock.' : 'Se registra un ingreso de stock al pasar a Resuelto o Cerrado (una sola vez).'} />
                    </PanelCard>

                    <div className="d-flex flex-wrap gap-2 mb-3">
                        <Button type="submit" disabled={enviando}>Guardar</Button>
                        <Button variante="light" onClick={() => navigate(RUTAS.panelPedidos)}>Cancelar</Button>
                    </div>
                </div>

                <div className="col-lg-4">
                    <SeguimientoSolicitud solicitud={solicitud ?? null} onAviso={mostrarAviso} />
                </div>
            </div>

            {aviso && <Toast key={aviso.id} tipo={aviso.tipo} mensaje={aviso.mensaje} onCerrar={() => setAviso(null)} />}
        </form>
    )
}

// Pantalla de registrar o gestionar un reclamo o devolucion. Pide lo que hace falta (la solicitud, el pedido)
// y, cuando llega, dibuja el formulario.
// - id: id de la solicitud a gestionar. Sin id es una nueva.
// - pedidoId: pedido con el que arranca una solicitud nueva (opcional).
// - tipoInicial: 'reclamo' o 'devolucion' con el que arranca una solicitud nueva.
export default function FormSolicitud ({ id, pedidoId, tipoInicial = 'reclamo' }) {
    const { datos: solicitud, cargando: cargandoSolicitud, error: errorSolicitud } = useSolicitud(id);
    // Al editar, el pedido es el de la solicitud; al crear, el que venga en la url (si vino)
    const { datos: pedido, cargando: cargandoPedido, error: errorPedido } = usePedidoParaSolicitud(id ? solicitud?.pedidoId : pedidoId);

    if (errorSolicitud || errorPedido) return <Text>Ocurrió un error al cargar los datos</Text>;
    if (cargandoSolicitud) return <Text>Cargando...</Text>;
    if (id && !solicitud) return <Text>La solicitud no existe.</Text>;
    // Al editar, el pedido se pide recien cuando llega la solicitud: hay que esperar a que llegue el correcto.
    // Al crear, el id del pedido se conoce desde el principio: alcanza con esperar la primera respuesta.
    if (id ? pedido?.id !== solicitud.pedidoId : cargandoPedido) return <Text>Cargando...</Text>;

    return <Formulario key={`${id ?? 'nueva'}-${pedido?.id ?? 'sin-pedido'}`} solicitud={solicitud} pedidoInicial={pedido ?? null}
        tipoInicial={tipoInicial === 'devolucion' ? 'devolucion' : 'reclamo'} />
}
