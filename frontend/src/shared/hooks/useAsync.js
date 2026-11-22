import { useState, useEffect } from "react";

export function useAsync(funcion) {
    const [datos, setDatos] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        funcion()
            .then(setDatos)
            .catch(setError)
            .finally(() => setCargando(false))
    }, [funcion]);

    return { datos, cargando, error }
}