import { CATEGORIAS_GASTO } from './categorias';

// Revisa los datos del formulario de gasto. Recibe { fecha, categoria, monto, descripcion }.
// Devuelve un objeto con un mensaje por cada campo con problema (la clave es el nombre del campo);
// si esta vacio, los datos son validos.
export function validarGasto ({ fecha, categoria, monto, descripcion }) {
    const errores = {};

    if (!fecha) errores.fecha = 'Elegí la fecha';
    if (!(categoria in CATEGORIAS_GASTO)) errores.categoria = 'Elegí una categoría';

    const numero = Number(monto);
    if (monto === '' || !Number.isFinite(numero) || numero <= 0) {
        errores.monto = 'Ingresá un monto mayor a 0';
    } else if (Math.round(numero * 100) !== numero * 100) {
        errores.monto = 'Usá hasta 2 decimales';
    }

    if (!descripcion.trim()) {
        errores.descripcion = 'Ingresá una descripción';
    } else if (descripcion.trim().length > 200) {
        errores.descripcion = 'La descripción no puede superar los 200 caracteres';
    }

    return errores;
}
