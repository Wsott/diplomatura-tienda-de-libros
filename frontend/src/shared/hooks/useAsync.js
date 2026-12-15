import { useState, useEffect } from "react";

// Ejecuta `funcion` (que devuelve una promesa) y entrega { datos, cargando, error }.
// Vuelve a ejecutarla cuando cambia `funcion`. Si llega a cambiar antes de que responda la anterior,
// esa respuesta vieja se descarta, para que nunca pise a la mas nueva.
// `cargando` es true solo hasta la primera respuesta: en las siguientes, `datos` conserva el valor anterior hasta que llega el nuevo.
export function useAsync(funcion) {
    const [datos, setDatos] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let vigente = true;
        funcion()
            .then(resultado => { if (vigente) { setDatos(resultado); setError(null); } })
            .catch(e => { if (vigente) setError(e); })
            .finally(() => { if (vigente) setCargando(false); })
        return () => { vigente = false };
    }, [funcion]);

    return { datos, cargando, error }
}
