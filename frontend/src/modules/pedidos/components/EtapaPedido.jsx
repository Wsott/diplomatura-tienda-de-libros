import { useState } from "react"
import Badge from "../../../shared/components/atoms/badge/Badge"
import Button from "../../../shared/components/atoms/button/Button"
import FormField from "../../../shared/components/molecules/formField/FormField"
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import { completarEtapa, enviarMensajeCliente } from "../services/pedidosService"
import { useSucursal } from "../hooks/usePedidos"
import { siguienteEstado, textoEstado, tipoBadgeEstado } from "../utils/estadoPedido"
import { generarMensajeRetiro, generarMensajeSinStock, TIPOS_MENSAJE_STOCK } from "../utils/mensajes"

// Opciones del select del tipo de mensaje por falta de stock: { valor, etiqueta }
const OPCIONES_MENSAJE = Object.entries(TIPOS_MENSAJE_STOCK).map(([valor, etiqueta]) => ({ valor, etiqueta }));

// Texto corto que explica que hace falta para pasar de un estado al siguiente
function requisito (pedido) {
    const esRetiro = pedido.entrega.tipo === 'retiro';
    switch (pedido.estado) {
        case 'pendiente': return 'Para continuar tiene que estar confirmado el pago.';
        case 'recibido': return 'Al completar la etapa el pedido pasa a preparación. No hace falta cargar nada.';
        case 'en_preparacion': return esRetiro
            ? 'Hay que garantizar y reservar el stock de todos los libros y escribir (o generar) el aviso de retiro para el cliente.'
            : 'Hay que garantizar y reservar el stock de todos los libros y cargar los datos del envío.';
        case 'listo_enviado': return esRetiro
            ? 'Completá la etapa cuando el cliente haya retirado el pedido.'
            : 'Completá la etapa cuando el pedido haya llegado al cliente.';
        default: return '';
    }
}

// Formulario para completar la etapa actual del pedido. Solo se puede avanzar (nunca volver atras).
// - pedido: el pedido completo (ver obtenerPedido), con `stock`.
// - onAviso(tipo, mensaje): para avisar el resultado ('success' | 'error') al hacer algo.
// Segun el estado pide cosas distintas: confirmar pago, el aviso de retiro o los datos de envio (y reserva el stock).
// Si falta stock no deja avanzar y permite dejar un mensaje al cliente (reemplazo o descuento).
// Quien lo usa debe cambiarle la `key` cuando cambia el estado del pedido, para que arranque limpio.
export default function EtapaPedido ({ pedido, onAviso }) {
    const { datos: sucursal } = useSucursal();
    const [valores, setValores] = useState({
        confirmarPago: false, mensajeRetiro: '', empresa: '', codigoSeguimiento: '', fechaEstimada: '',
        tipoMensaje: 'reemplazo', textoMensaje: '',
    });
    const [errores, setErrores] = useState({}); // un mensaje por campo con problema
    const [enviando, setEnviando] = useState(false);

    const siguiente = siguienteEstado(pedido.estado);
    const esRetiro = pedido.entrega.tipo === 'retiro';
    const faltantes = pedido.estado === 'en_preparacion' ? pedido.stock.filter(s => !s.alcanza) : [];

    // Guarda el valor de un campo y borra su error
    const poner = (campo, valor) => {
        setValores(anteriores => ({ ...anteriores, [campo]: valor }));
        setErrores(anteriores => ({ ...anteriores, [campo]: undefined }));
    };
    // Devuelve un manejador de onChange que guarda lo escrito en `campo`
    const cambiar = (campo) => (evento) => poner(campo, evento.target.value);

    // Pasa el pedido a la etapa siguiente con los datos que corresponden al estado actual
    const completar = async (evento) => {
        evento.preventDefault();
        setEnviando(true);
        try {
            await completarEtapa(pedido.id, {
                confirmarPago: valores.confirmarPago,
                mensajeRetiro: valores.mensajeRetiro,
                envio: { empresa: valores.empresa, codigoSeguimiento: valores.codigoSeguimiento, fechaEstimada: valores.fechaEstimada },
            });
            onAviso('success', `Etapa completada: el pedido pasó a «${textoEstado(siguiente, pedido.entrega.tipo)}»`);
        } catch (error) {
            setErrores(error.errores ?? {});
            onAviso('error', error.message);
            setEnviando(false);
        }
    };

    // Guarda el mensaje por falta de stock (el pedido sigue en la misma etapa)
    const enviarMensaje = async (evento) => {
        evento.preventDefault();
        setEnviando(true);
        try {
            await enviarMensajeCliente(pedido.id, { tipo: valores.tipoMensaje, texto: valores.textoMensaje });
            setValores(anteriores => ({ ...anteriores, textoMensaje: '' }));
            onAviso('success', 'Mensaje guardado para el cliente');
        } catch (error) {
            setErrores({ textoMensaje: error.errores?.texto ?? error.message });
            onAviso('error', error.message);
        }
        setEnviando(false);
    };

    const estadoActual = (
        <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
            <Badge tipo={tipoBadgeEstado(pedido.estado)}>{textoEstado(pedido.estado, pedido.entrega.tipo)}</Badge>
            {siguiente && <><span aria-hidden="true">→</span>
                <Badge tipo={tipoBadgeEstado(siguiente)}>{textoEstado(siguiente, pedido.entrega.tipo)}</Badge></>}
        </div>
    );

    if (!siguiente) {
        return (
            <PanelCard titulo="Etapa del pedido">
                {estadoActual}
                <p className="mb-0">El pedido ya fue entregado: no quedan etapas por completar.</p>
            </PanelCard>
        )
    }

    return (
        <PanelCard titulo="Completar etapa">
            {estadoActual}
            <p className="text-secondary">{requisito(pedido)}</p>

            {pedido.estado === 'en_preparacion' && (
                <div className="mb-3">
                    <div className="fw-bold mb-2">Stock de los libros</div>
                    <ul className="list-unstyled mb-0">
                        {pedido.stock.map(s => (
                            <li key={s.libroId} className="d-flex flex-wrap justify-content-between gap-2 mb-1">
                                <span>{s.cantidad} × {s.titulo}</span>
                                {pedido.stockReservado
                                    ? <Badge tipo="okay">Reservado</Badge>
                                    : <Badge tipo={s.alcanza ? 'okay' : 'error'}>{s.alcanza ? `Hay stock (${s.disponible})` : `Faltan (hay ${s.disponible})`}</Badge>}
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {faltantes.length > 0 ? (
                // Sin stock: no se puede avanzar. Se deja un mensaje al cliente para pedir reemplazo u ofrecer descuento
                <form onSubmit={enviarMensaje} noValidate>
                    <div className="alert alert-light border border-dark" role="alert">
                        No hay stock suficiente para completar el pedido. No se puede avanzar hasta que se reponga, pero podés avisarle al cliente.
                    </div>
                    <FormField id="pedido-tipo-mensaje" name="tipoMensaje" label="Qué le querés proponer" tipo="select" opciones={OPCIONES_MENSAJE}
                        valor={valores.tipoMensaje} onChange={cambiar('tipoMensaje')} />
                    <FormField id="pedido-texto-mensaje" name="textoMensaje" label="Mensaje para el cliente" tipo="textarea" rowsTextArea={4} maxLength={500}
                        valor={valores.textoMensaje} onChange={cambiar('textoMensaje')} error={errores.textoMensaje} />
                    <div className="d-flex flex-wrap gap-2">
                        <Button variante="light" onClick={() => poner('textoMensaje', generarMensajeSinStock(pedido, faltantes, valores.tipoMensaje))}>
                            Generar mensaje
                        </Button>
                        <Button type="submit" disabled={enviando}>Guardar mensaje</Button>
                    </div>
                </form>
            ) : (
                <form onSubmit={completar} noValidate>
                    {pedido.estado === 'pendiente' && (pedido.pago.estado === 'pagado'
                        ? <p>El pago ya está confirmado.</p>
                        : <FormField id="pedido-pago" name="confirmarPago" label="Confirmo que recibí el pago de este pedido" tipo="checkbox"
                            marcado={valores.confirmarPago} onChange={(e) => poner('confirmarPago', e.target.checked)} error={errores.pago} />)}

                    {pedido.estado === 'en_preparacion' && esRetiro && (
                        <>
                            <FormField id="pedido-mensaje-retiro" name="mensajeRetiro" label="Aviso de retiro para el cliente" tipo="textarea" rowsTextArea={4} maxLength={500}
                                valor={valores.mensajeRetiro} onChange={cambiar('mensajeRetiro')} error={errores.mensajeRetiro}
                                ayuda="Podés escribirlo o generarlo con los horarios de la sucursal." clase="mb-2" />
                            <Button variante="light" clase="mb-3" disabled={!sucursal}
                                onClick={() => poner('mensajeRetiro', generarMensajeRetiro(pedido, sucursal))}>
                                Generar mensaje
                            </Button>
                        </>
                    )}

                    {pedido.estado === 'en_preparacion' && !esRetiro && (
                        <div className="row g-3 mb-3">
                            <div className="col-12 col-md-6">
                                <FormField id="pedido-empresa" name="empresa" label="Empresa repartidora" tipo="text" placeholder="Ej. Correo Argentino" clase="mb-0"
                                    valor={valores.empresa} onChange={cambiar('empresa')} error={errores.envio_empresa} />
                            </div>
                            <div className="col-12 col-md-6">
                                <FormField id="pedido-seguimiento" name="codigoSeguimiento" label="Código de seguimiento" tipo="text" clase="mb-0"
                                    valor={valores.codigoSeguimiento} onChange={cambiar('codigoSeguimiento')} error={errores.envio_codigoSeguimiento} />
                            </div>
                            <div className="col-12 col-md-6">
                                <FormField id="pedido-fecha-estimada" name="fechaEstimada" label="Entrega estimada (opcional)" tipo="date" clase="mb-0"
                                    valor={valores.fechaEstimada} onChange={cambiar('fechaEstimada')} error={errores.envio_fechaEstimada} />
                            </div>
                        </div>
                    )}

                    <Button type="submit" disabled={enviando}>Completar etapa</Button>
                </form>
            )}
        </PanelCard>
    )
}
