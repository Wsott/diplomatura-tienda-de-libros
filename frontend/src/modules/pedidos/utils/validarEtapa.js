// Validaciones de los datos que se piden para completar una etapa de un pedido.
// Cada funcion devuelve un objeto de errores { campo: 'mensaje' }; si esta vacio, todo esta bien.
// Las usa la api (para no aceptar datos malos) y el formulario (para mostrar los errores).

// Largo minimo de los mensajes escritos para el cliente
export const LARGO_MINIMO_MENSAJE = 15;

// Datos de envio a domicilio: { empresa, codigoSeguimiento, fechaEstimada }.
// Empresa y codigo son obligatorios; la fecha estimada es opcional pero, si se carga, debe ser 'AAAA-MM-DD'.
export function validarEnvio (envio = {}) {
    const errores = {};
    if (!envio.empresa?.trim()) errores.empresa = 'Indicá la empresa repartidora';
    if (!envio.codigoSeguimiento?.trim()) errores.codigoSeguimiento = 'Cargá el código de seguimiento';
    else if (envio.codigoSeguimiento.trim().length < 4) errores.codigoSeguimiento = 'El código es demasiado corto';
    if (envio.fechaEstimada && !/^\d{4}-\d{2}-\d{2}$/.test(envio.fechaEstimada)) errores.fechaEstimada = 'La fecha no es válida';
    return errores;
}

// Mensaje para el cliente (aviso de retiro, falta de stock...). Recibe el texto y devuelve { texto: 'error' } o {}.
export function validarMensaje (texto) {
    const errores = {};
    if (!texto?.trim()) errores.texto = 'Escribí el mensaje para el cliente';
    else if (texto.trim().length < LARGO_MINIMO_MENSAJE) errores.texto = `El mensaje debe tener al menos ${LARGO_MINIMO_MENSAJE} caracteres`;
    return errores;
}

// Devuelve el primer mensaje de un objeto de errores, o '' si no hay ninguno
export const primerError = (errores) => Object.values(errores)[0] ?? '';
