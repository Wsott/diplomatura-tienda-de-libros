// Tipos de mensaje que se pueden dejar al cliente cuando falta stock: clave (la que se guarda) -> texto
export const TIPOS_MENSAJE_STOCK = {
    reemplazo: 'Pedir un reemplazo',
    descuento: 'Ofrecer descuento en la próxima compra',
};

// Texto de cada tipo de mensaje guardado, para mostrarlo en el historial de mensajes
export const TEXTO_TIPO_MENSAJE = {
    ...TIPOS_MENSAJE_STOCK,
    retiro: 'Aviso de retiro',
};

// Arma el mensaje "tu pedido esta listo para retirar" con la direccion y los horarios de la sucursal.
// Recibe el pedido ({ id, cliente: { nombre } }) y la sucursal ({ direccion, horarios: [{ dia, horario }] }).
// Devuelve un texto que el usuario puede editar antes de guardar.
export function generarMensajeRetiro (pedido, sucursal) {
    const horarios = (sucursal?.horarios ?? []).map(h => `${h.dia}: ${h.horario}`).join('; ');
    const donde = sucursal?.direccion ? ` en ${sucursal.direccion}` : '';
    return `Hola ${pedido.cliente.nombre}, tu pedido N° ${pedido.id} está listo para retirar${donde}. `
        + `Horarios de atención: ${horarios}. Te esperamos.`;
}

// Mensaje de ejemplo cuando falta stock de algun libro.
// Recibe el pedido, la lista de libros que faltan ([{ titulo }]) y el tipo ('reemplazo' o 'descuento').
// Devuelve un texto que el usuario puede editar antes de guardar.
export function generarMensajeSinStock (pedido, faltantes, tipo) {
    const titulos = faltantes.map(f => `«${f.titulo}»`).join(', ');
    const saludo = `Hola ${pedido.cliente.nombre}, lamentamos avisarte que por el momento no tenemos stock de ${titulos} de tu pedido N° ${pedido.id}.`;
    if (tipo === 'descuento') {
        return `${saludo} Si preferís esperar a que lo repongamos, te ofrecemos un descuento en tu próxima compra. ¿Querés que lo dejemos así?`;
    }
    return `${saludo} ¿Te gustaría que lo reemplacemos por otro título similar? Quedamos atentos a tu respuesta.`;
}
