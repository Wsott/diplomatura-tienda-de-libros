// Revisa los datos del formulario de promocion.
// Recibe { nombre, tipo, valor, alcance, libroIds, categoriaId, fechaInicio, fechaFin, codigoCupon }
// y `codigosUsados` (lista de cupones que ya existen, para no repetirlos).
// Devuelve un objeto con un mensaje por cada campo con problema (la clave es el nombre del campo);
// si esta vacio, los datos son validos.
export function validarPromocion (datos, codigosUsados = []) {
    const errores = {};
    const { nombre, tipo, valor, alcance, libroIds, categoriaId, fechaInicio, fechaFin, codigoCupon } = datos;

    if (!nombre.trim()) errores.nombre = 'Ingresá un nombre para la promoción';

    const numero = Number(valor);
    if (valor === '' || !Number.isFinite(numero) || numero <= 0) {
        errores.valor = 'Ingresá un valor mayor a 0';
    } else if (tipo === 'porcentaje' && numero > 100) {
        errores.valor = 'El porcentaje no puede superar 100';
    }

    if (alcance === 'libros_seleccionados' && libroIds.length === 0) errores.libroIds = 'Elegí al menos un libro';
    if (alcance === 'categoria' && !categoriaId) errores.categoriaId = 'Elegí una categoría';

    if (!fechaInicio) errores.fechaInicio = 'Elegí la fecha de inicio';
    if (!fechaFin) {
        errores.fechaFin = 'Elegí la fecha de fin';
    } else if (fechaInicio && fechaFin < fechaInicio) { // las fechas ISO se comparan como texto
        errores.fechaFin = 'El fin no puede ser anterior al inicio';
    }

    const cupon = codigoCupon.trim();
    if (/\s/.test(cupon)) {
        errores.codigoCupon = 'El código no puede tener espacios';
    } else if (cupon && codigosUsados.some(c => c && c.toLowerCase() === cupon.toLowerCase())) {
        errores.codigoCupon = 'Ese código ya existe';
    }

    return errores;
}
