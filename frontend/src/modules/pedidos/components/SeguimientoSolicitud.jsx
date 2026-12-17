import { useState } from "react"
import Button from "../../../shared/components/atoms/button/Button"
import FormField from "../../../shared/components/molecules/formField/FormField"
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import { formatoFechaHora } from "../../../shared/utils/formato"
import { agregarNotaSolicitud } from "../services/solicitudesService"

// Tarjeta "Seguimiento": historial de acciones de la solicitud (la mas reciente arriba) y un campo para agregar notas.
// - solicitud: la solicitud guardada ({ id, seguimiento }), o null si todavia se esta creando.
// - onAviso(tipo, mensaje): para avisar el resultado de agregar una nota ('success' | 'error').
// Las notas solo se pueden agregar a solicitudes ya guardadas.
export default function SeguimientoSolicitud ({ solicitud, onAviso }) {
    const [nota, setNota] = useState('');
    const [error, setError] = useState('');

    // Guarda la nota en el seguimiento y limpia el campo
    const agregar = async () => {
        try {
            await agregarNotaSolicitud(solicitud.id, nota);
            setNota('');
            setError('');
            onAviso('success', 'Nota agregada');
        } catch (e) {
            setError(e.errores?.nota ?? e.message);
        }
    };

    const pasos = solicitud ? [...solicitud.seguimiento].reverse() : [];

    return (
        <PanelCard titulo="Seguimiento">
            {!solicitud && <p className="text-secondary">El seguimiento empieza cuando se guarda la solicitud.</p>}
            {solicitud && (
                <>
                    <ul className="list-unstyled mb-3">
                        {pasos.map((p, i) => (
                            <li key={`${p.fecha}-${i}`} className="mb-3">
                                <div className="small text-secondary">{formatoFechaHora(p.fecha)} · {p.usuario}</div>
                                <div>{p.accion}</div>
                                {p.nota && <div className="small fst-italic">«{p.nota}»</div>}
                            </li>
                        ))}
                    </ul>
                    <div className="border-top pt-3">
                        <FormField id="sol-nota" name="nota" label="Agregar nota" tipo="textarea" maxLength={300}
                            valor={nota} onChange={(e) => { setNota(e.target.value); setError(''); }} error={error} />
                        <Button variante="outline" onClick={agregar}>Agregar nota</Button>
                    </div>
                </>
            )}
        </PanelCard>
    )
}
