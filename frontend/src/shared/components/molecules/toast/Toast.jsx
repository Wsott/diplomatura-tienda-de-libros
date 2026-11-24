import { useEffect, useRef } from 'react';
import Heading from '../../atoms/heading/Heading';

// Aviso flotante (abajo a la derecha) que se cierra solo. No bloquea la pantalla.
// - mensaje: texto del aviso.
// - tipo: 'success' (verde) | 'error' (rojo).
// - onCerrar: se llama al apretar la X o cuando pasa `duracion`. Quien lo usa debe dejar de mostrar el Toast.
// - duracion: milisegundos hasta que se cierra solo.
// Para mostrar un aviso nuevo aunque el mensaje sea igual al anterior, usar una `key` distinta en cada aviso:
// asi el Toast se crea de nuevo y el tiempo vuelve a empezar.
export default function Toast ({ mensaje, tipo = 'success', onCerrar, duracion = 4000 }) {
    // Se guarda la ultima onCerrar recibida: si cambia en cada render, el tiempo no se reinicia
    const cerrar = useRef(onCerrar);
    useEffect(() => {
        cerrar.current = onCerrar;
    });

    useEffect(() => {
        const temporizador = setTimeout(() => cerrar.current?.(), duracion);
        return () => clearTimeout(temporizador);
    }, [duracion]);

    const esError = tipo === 'error';

    return (
        <div className="toast-container position-fixed top-0 end-0 p-3">
            <div
                className="toast show align-items-center text-white border-0"
                style={{ backgroundColor: esError ? 'var(--error)' : 'var(--okay)' }}
                role={esError ? 'alert' : 'status'}
            >
                <Heading clase='px-2 pt-1 mb-0' tamanho={5}>{tipo = 'error'? 'Error' : 'Ok'}</Heading>
                <div className="d-flex">
                    <div className="toast-body">{mensaje}</div>
                    <button type="button" className="btn-close btn-close-white me-2 m-auto" aria-label="Cerrar aviso" onClick={onCerrar} />
                </div>
            </div>
        </div>
    )
}
