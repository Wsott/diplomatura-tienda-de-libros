import { useState } from "react"
import Button from "../../../shared/components/atoms/button/Button"
import FormField from "../../../shared/components/molecules/formField/FormField"
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import { actualizarGasto, crearGasto } from "../services/gastosService"
import { CATEGORIAS_GASTO } from "../utils/categorias"
import { hoyISO } from "../../../shared/utils/formato"

// Opciones del select de categoria: { valor, etiqueta } para cada una
const OPCIONES_CATEGORIA = Object.entries(CATEGORIAS_GASTO).map(([valor, { texto }]) => ({ valor, etiqueta: texto }));

// Formulario "Registrar gasto" / "Editar gasto".
// - gasto: el gasto a editar ({ id, fecha, categoria, monto, descripcion, comprobanteNombre }). Si no se pasa, es uno nuevo.
// - onGuardado(mensaje): se llama despues de guardar bien, con el texto para avisar al usuario.
// - onCancelar(): se llama al apretar Cancelar (solo se ve al editar).
// - onError(mensaje): se llama cuando falla el guardado, con el texto del problema (los campos con error tambien se marcan).
// Quien lo usa debe cambiarle la `key` cuando cambia de gasto o termina de guardar, para que arranque limpio.
// El comprobante todavia no se sube a ningun lado: solo se guarda el nombre del archivo elegido.
export default function FormGasto ({ gasto, onGuardado, onCancelar, onError }) {
    const editando = Boolean(gasto);
    const [valores, setValores] = useState({
        fecha: gasto?.fecha ?? hoyISO(),
        categoria: gasto?.categoria ?? 'alquiler',
        monto: gasto ? String(gasto.monto) : '',
        descripcion: gasto?.descripcion ?? '',
        comprobanteNombre: gasto?.comprobanteNombre ?? null,
    });
    const [errores, setErrores] = useState({}); // un mensaje por campo con problema
    const [enviando, setEnviando] = useState(false);

    // Guarda el valor de un campo y borra su error
    const poner = (campo, valor) => {
        setValores(anteriores => ({ ...anteriores, [campo]: valor }));
        setErrores(anteriores => ({ ...anteriores, [campo]: undefined }));
    };
    // Devuelve un manejador de onChange que guarda lo escrito en `campo`
    const cambiar = (campo) => (evento) => poner(campo, evento.target.value);

    const enviar = async (evento) => {
        evento.preventDefault();
        setEnviando(true);
        try {
            if (editando) await actualizarGasto(gasto.id, valores);
            else await crearGasto(valores);
            onGuardado?.(editando ? 'Gasto actualizado' : 'Gasto registrado');
        } catch (error) {
            setErrores(error.errores ?? {}); // si el error no es de validacion no hay campo que marcar
            onError?.(error.message);
            setEnviando(false);
        }
    };

    return (
        <PanelCard titulo={editando ? 'Editar gasto' : 'Registrar gasto'}>
            <form onSubmit={enviar} noValidate>
                <FormField id="gasto-fecha" name="fecha" label="Fecha" tipo="date"
                    valor={valores.fecha} onChange={cambiar('fecha')} error={errores.fecha} />
                <FormField id="gasto-categoria" name="categoria" label="Categoría" tipo="select" opciones={OPCIONES_CATEGORIA}
                    valor={valores.categoria} onChange={cambiar('categoria')} error={errores.categoria} />
                <FormField id="gasto-monto" name="monto" label="Monto ($)" tipo="number" placeholder="0" minimo="0" step="0.01"
                    valor={valores.monto} onChange={cambiar('monto')} error={errores.monto} />
                <FormField id="gasto-descripcion" name="descripcion" label="Descripción" tipo="textarea" maxLength={200}
                    valor={valores.descripcion} onChange={cambiar('descripcion')} error={errores.descripcion} />
                <FormField id="gasto-comprobante" name="comprobante" label="Comprobante (opcional)" tipo="file"
                    onChange={(evento) => poner('comprobanteNombre', evento.target.files[0]?.name ?? gasto?.comprobanteNombre ?? null)}
                    ayuda={valores.comprobanteNombre ? `Archivo: ${valores.comprobanteNombre}` : undefined} />

                <Button type="submit" anchoCompleto disabled={enviando}>{editando ? 'Guardar cambios' : 'Guardar gasto'}</Button>
                {editando && <Button variante="light" anchoCompleto clase="mt-2" onClick={onCancelar}>Cancelar</Button>}
            </form>
        </PanelCard>
    )
}
