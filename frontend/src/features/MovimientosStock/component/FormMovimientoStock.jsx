import { useState } from "react"
import Button from "../../../shared/components/atoms/button/Button"
import Radio from "../../../shared/components/atoms/radio/Radio"
import FormField from "../../../shared/components/molecules/formField/FormField"
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import Toast from "../../../shared/components/molecules/toast/Toast"
import { registrarMovimiento } from "../api/movimientosStockApi"
import { useLibrosConStock } from "../hooks/useMovimientosStock"
import { TIPOS, motivosPara } from "../utils/motivos"

// Valores con los que arranca (y vuelve a quedar) el formulario
const VALORES_INICIALES = { libroId: '', tipo: 'ingreso', cantidad: '', motivo: 'compra_proveedor', observaciones: '' };

// Formulario "Movimiento de stock": registra un ingreso o un egreso de un libro.
// Al registrar, el stock de la tabla y la lista de ultimos movimientos se actualizan solos (ver movimientosLocal.js).
// El resultado (bien o mal) se avisa con un Toast.
export default function FormMovimientoStock () {
    const [valores, setValores] = useState(VALORES_INICIALES);
    const [errores, setErrores] = useState({}); // un mensaje por campo con problema: { libroId?, cantidad? }
    const [enviando, setEnviando] = useState(false);
    const [aviso, setAviso] = useState(null); // { id, tipo, mensaje } del Toast que se esta mostrando, o null
    const { datos: libros } = useLibrosConStock();

    // Opciones del select de libros: la primera es el "no elegido"
    const opcionesLibros = [
        { valor: '', etiqueta: 'Seleccionar libro...' },
        ...(libros ?? []).map(l => ({ valor: String(l.id), etiqueta: l.titulo })),
    ];
    const libroElegido = (libros ?? []).find(l => String(l.id) === valores.libroId);

    // Devuelve un manejador que guarda lo escrito en el campo `campo` y borra su error
    const cambiar = (campo) => (evento) => {
        setValores(anteriores => ({ ...anteriores, [campo]: evento.target.value }));
        setErrores(anteriores => ({ ...anteriores, [campo]: undefined }));
    };

    // Al cambiar de ingreso a egreso (o al reves) los motivos posibles cambian: se vuelve al primero de la lista
    const cambiarTipo = (tipo) => {
        setValores(anteriores => ({ ...anteriores, tipo, motivo: motivosPara(tipo)[0].valor }));
    };

    const mostrarAviso = (tipo, mensaje) => setAviso({ id: Date.now(), tipo, mensaje }); // el id nuevo reinicia el Toast

    const enviar = async (evento) => {
        evento.preventDefault();
        setEnviando(true);
        try {
            const movimiento = await registrarMovimiento({ ...valores, cantidad: Number(valores.cantidad) });
            setValores(VALORES_INICIALES);
            setErrores({});
            mostrarAviso('success', `${TIPOS[movimiento.tipo]} registrado: ${movimiento.cantidad} u. de «${movimiento.titulo}»`);
        } catch (error) {
            setErrores(error.errores ?? {}); // si el error no es de validacion no hay campo que marcar
            mostrarAviso('error', error.message);
        } finally {
            setEnviando(false);
        }
    };

    return (
        <PanelCard titulo="Movimiento de stock">
            <form onSubmit={enviar} noValidate>
                <FormField
                    id="mov-libro" name="libroId" label="Libro" control="select"
                    opcionesSelect={opcionesLibros} value={valores.libroId} onChange={cambiar('libroId')}
                    error={errores.libroId} ayuda={libroElegido && `Stock actual: ${libroElegido.stock.actual}`}
                />

                <div className="d-flex gap-4 mb-3" role="radiogroup" aria-label="Tipo de movimiento">
                    {Object.entries(TIPOS).map(([clave, texto]) => (
                        <Radio key={clave} id={`mov-tipo-${clave}`} name="tipo" valor={clave} texto={texto} marcado={valores.tipo === clave} onChange={() => cambiarTipo(clave)} />
                    ))}
                </div>

                <FormField
                    id="mov-cantidad" name="cantidad" label="Cantidad" tipo="number" placeholder="0" min="1" step="1"
                    value={valores.cantidad} onChange={cambiar('cantidad')} error={errores.cantidad}
                />
                <FormField
                    id="mov-motivo" name="motivo" label="Motivo" control="select"
                    opcionesSelect={motivosPara(valores.tipo)} value={valores.motivo} onChange={cambiar('motivo')}
                />
                <FormField
                    id="mov-observaciones" name="observaciones" label="Observaciones" control="textarea" placeholder="Opcional"
                    value={valores.observaciones} onChange={cambiar('observaciones')}
                />

                <Button type="submit" anchoCompleto disabled={enviando}>Registrar movimiento</Button>
            </form>

            {aviso && <Toast key={aviso.id} tipo={aviso.tipo} mensaje={aviso.mensaje} onCerrar={() => setAviso(null)} />}
        </PanelCard>
    )
}
