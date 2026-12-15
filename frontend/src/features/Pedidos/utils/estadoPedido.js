// Estados de un pedido, en el orden en que avanzan. Un pedido solo puede ir hacia adelante.
export const ESTADOS = ['pendiente', 'recibido', 'en_preparacion', 'listo_enviado', 'entregado'];

// Color de la etiqueta (Badge) de cada estado
const TIPO_BADGE = {
    pendiente: 'no-important',
    recibido: 'info',
    en_preparacion: 'warning',
    listo_enviado: 'info',
    entregado: 'okay',
};

// Texto de un estado. "listo_enviado" depende de como se entrega el pedido:
// retiro en sucursal -> "Listo para retirar", domicilio -> "Enviado".
// Recibe el estado y el tipo de entrega ('retiro' o 'domicilio'); devuelve el texto para mostrar.
export function textoEstado (estado, tipoEntrega) {
    switch (estado) {
        case 'pendiente': return 'Pendiente';
        case 'recibido': return 'Recibido';
        case 'en_preparacion': return 'En preparación';
        case 'listo_enviado': return tipoEntrega === 'domicilio' ? 'Enviado' : 'Listo para retirar';
        case 'entregado': return 'Entregado';
        default: return estado ?? '';
    }
}

// Tipo de Badge (variante de color) para un estado
export function tipoBadgeEstado (estado) {
    return TIPO_BADGE[estado] ?? 'no-important';
}

// Estado que viene despues del dado, o null si ya es el ultimo
export function siguienteEstado (estado) {
    const i = ESTADOS.indexOf(estado);
    return i >= 0 && i < ESTADOS.length - 1 ? ESTADOS[i + 1] : null;
}

// Nombre del boton para completar la etapa actual, segun el estado en que esta el pedido.
// Devuelve texto corto que explica a que estado se pasa (ej. "Pasar a En preparación").
export function textoAvance (estado, tipoEntrega) {
    const sig = siguienteEstado(estado);
    return sig ? `Pasar a ${textoEstado(sig, tipoEntrega)}` : null;
}

// Opciones del filtro "Estado". Para el filtro se usa un texto neutro en "listo_enviado".
export const OPCIONES_ESTADO = [
    { valor: '', etiqueta: 'Todos' },
    { valor: 'pendiente', etiqueta: 'Pendiente' },
    { valor: 'recibido', etiqueta: 'Recibido' },
    { valor: 'en_preparacion', etiqueta: 'En preparación' },
    { valor: 'listo_enviado', etiqueta: 'Listo / Enviado' },
    { valor: 'entregado', etiqueta: 'Entregado' },
];
