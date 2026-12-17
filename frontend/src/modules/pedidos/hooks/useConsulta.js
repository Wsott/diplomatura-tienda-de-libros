import { useState, useEffect } from 'react';

/**
 * Hook propio del modulo para pedir datos: ejecuta `funcion` (que devuelve una promesa) y entrega
 * { datos, cargando, error }. Cada modulo trae sus datos por su cuenta, por eso no depende de ningun hook compartido.
 * - Vuelve a ejecutar `funcion` cuando esta cambia (los hooks la arman con useCallback y los filtros como dependencias).
 * - Si `funcion` cambia antes de que responda la anterior, la respuesta vieja se descarta para no pisar a la nueva.
 * - `cargando` es true solo hasta la primera respuesta: en las siguientes, `datos` conserva el valor anterior hasta
 *   que llega el nuevo.
 * @param {() => Promise<any>} funcion Consulta de los servicios del modulo.
 * @returns {{ datos: any, cargando: boolean, error: Error|null }}
 */
export function useConsulta (funcion) {
    const [datos, setDatos] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let vigente = true;
        funcion()
            .then(resultado => { if (vigente) { setDatos(resultado); setError(null); } })
            .catch(e => { if (vigente) setError(e); })
            .finally(() => { if (vigente) setCargando(false); });
        return () => { vigente = false; };
    }, [funcion]);

    return { datos, cargando, error };
}
