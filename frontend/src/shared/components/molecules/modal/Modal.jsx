import { useEffect } from 'react';
import Heading from '../../atoms/heading/Heading';

// Ventana emergente (modal) generica. No sabe que contiene: quien lo usa decide cuando mostrarlo
// (lo dibuja o no) y le pasa el contenido.
// - titulo: texto de la cabecera.
// - onCerrar: se llama al apretar la X, hacer click afuera o apretar Escape. Quien lo usa deja de dibujarlo.
// - children: contenido (por ejemplo un formulario con sus botones).
// Usa las clases de Bootstrap pero sin su JavaScript, asi funciona igual si el script no esta cargado.
export default function Modal ({ titulo, onCerrar, children }) {
    // Escape cierra la ventana
    useEffect(() => {
        const alTeclear = (evento) => { if (evento.key === 'Escape') onCerrar?.(); };
        document.addEventListener('keydown', alTeclear);
        return () => document.removeEventListener('keydown', alTeclear);
    }, [onCerrar]);

    return (
        <>
            <div className="modal d-block" tabIndex="-1" role="dialog" aria-modal="true" aria-label={titulo}
                onMouseDown={(evento) => { if (evento.target === evento.currentTarget) onCerrar?.(); }}>
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content border border-dark">
                        <div className="modal-header">
                            <Heading grado={2} tamanho={5} clase="mb-0">{titulo}</Heading>
                            <button type="button" className="btn-close" aria-label="Cerrar" onClick={onCerrar} />
                        </div>
                        <div className="modal-body">{children}</div>
                    </div>
                </div>
            </div>
            <div className="modal-backdrop show" />
        </>
    )
}
