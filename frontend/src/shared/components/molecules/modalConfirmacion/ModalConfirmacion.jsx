import { useState } from 'react';
import Button from '../../atoms/button/Button';
import Modal from '../modal/Modal';

// Ventana de confirmacion para acciones que no se pueden tomar a la ligera (dar de baja, eliminar, desactivar...).
// No sabe de que es la accion: quien la usa pone los textos y que pasa al confirmar. Se dibuja solo cuando hace falta:
//   {pendiente && <ModalConfirmacion titulo="..." texto="..." onConfirmar={...} onCancelar={() => setPendiente(null)} />}
// Props:
// - titulo: la pregunta (ej. '¿Eliminar este gasto?').
// - texto: explicacion de lo que va a pasar (texto o elementos).
// - textoConfirmar / textoCancelar: lo que dicen los botones (ej. 'Sí, eliminar' / 'Cancelar').
// - porDefecto: cual boton queda marcado (con el foco) al abrir: 'cancelar' (por defecto, lo mas seguro: apretar
//   Enter por error no hace nada) o 'confirmar'.
// - onConfirmar(): se llama al apretar el boton de confirmar. Puede ser async: mientras espera los botones quedan
//   bloqueados. Quien lo usa cierra la ventana (deja de dibujarla) cuando termina.
// - onCancelar(): se llama al apretar Cancelar, la X, Escape o hacer click afuera.
export default function ModalConfirmacion ({
    titulo, texto, textoConfirmar = 'Sí, continuar', textoCancelar = 'Cancelar', porDefecto = 'cancelar', onConfirmar, onCancelar,
}) {
    const [enviando, setEnviando] = useState(false);

    const confirmar = async () => {
        setEnviando(true);
        try {
            await onConfirmar();
        } finally {
            setEnviando(false); // si la ventana ya se cerro, no pasa nada
        }
    };

    return (
        <Modal titulo={titulo} onCerrar={enviando ? undefined : onCancelar}>
            {texto && <div className="text-secondary mb-3">{texto}</div>}
            <div className="border-top pt-3 d-flex flex-wrap justify-content-end gap-2">
                <Button variante="light" disabled={enviando} autoFocus={porDefecto === 'cancelar'} onClick={onCancelar}>{textoCancelar}</Button>
                <Button disabled={enviando} autoFocus={porDefecto === 'confirmar'} onClick={confirmar}>{textoConfirmar}</Button>
            </div>
        </Modal>
    )
}
