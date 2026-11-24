import { useCallback } from 'react';
import { useAsync } from '../../../shared/hooks/useAsync';
import { obtenerLibrosConStock } from '../../../shared/api/librosConStock';
import { useVersionMovimientos } from '../../../shared/api/movimientosLocal';
import { obtenerUltimosMovimientos } from '../api/movimientosStockApi';

// Hooks de la feature: le dicen a useAsync que funcion usar para pedir los datos.
// Los dos dependen de la "version" de los movimientos: cuando se registra uno nuevo, la version cambia,
// se arma una funcion nueva y useAsync vuelve a pedir los datos (la lista y el stock se actualizan solos).

// Ultimos movimientos. Devuelve { datos, cargando, error }, con datos = [{ id, tipo, cantidad, motivo, fecha, titulo }].
export function useUltimosMovimientos (max = 5) {
    const version = useVersionMovimientos();
    // `version` no se usa adentro: esta para que la funcion cambie cuando hay un movimiento nuevo.
    // Por eso el aviso de dependencia innecesaria se apaga en la linea siguiente (es a proposito).
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const pedir = useCallback(() => obtenerUltimosMovimientos(max), [max, version]);
    return useAsync(pedir);
}

// Libros con su stock actual, para el select del formulario. Devuelve { datos, cargando, error }.
export function useLibrosConStock () {
    const version = useVersionMovimientos();
    // igual que arriba: `version` solo sirve para que se vuelva a pedir al registrar un movimiento
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const pedir = useCallback(() => obtenerLibrosConStock(), [version]);
    return useAsync(pedir);
}
