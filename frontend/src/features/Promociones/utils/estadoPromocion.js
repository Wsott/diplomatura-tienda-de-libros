// Estados posibles de una promocion.
// - texto: lo que se ve en la pantalla (badge y opcion del filtro "Estado").
// - tipoBadge: tipo de Badge con el que se pinta (ver Badge.module.css).
export const ESTADOS_PROMOCION = {
    activa:     { texto: 'Activa',     tipoBadge: 'okay' },
    programada: { texto: 'Programada', tipoBadge: 'info' },
    finalizada: { texto: 'Finalizada', tipoBadge: 'no-important' },
    cancelada:  { texto: 'Cancelada',  tipoBadge: 'error' },
};

// Devuelve la clave de un estado a partir de su texto visible (ej. 'Activa' -> 'activa').
// Si el texto no corresponde a ningun estado (ej. 'Todos') devuelve undefined.
export function claveDeEstadoPromocion (texto) {
    return Object.keys(ESTADOS_PROMOCION).find(clave => ESTADOS_PROMOCION[clave].texto === texto);
}

// Estado con el que nace una promocion nueva. Recibe las fechas ('AAAA-MM-DD'), si se activa al guardar y el dia de hoy:
// - si ya paso la fecha de fin: 'finalizada'.
// - si se activa al guardar y ya empezo: 'activa'.
// - en cualquier otro caso: 'programada'.
export function estadoInicial (fechaInicio, fechaFin, activarAlGuardar, hoy) {
    if (fechaFin < hoy) return 'finalizada';
    if (activarAlGuardar && fechaInicio <= hoy) return 'activa';
    return 'programada';
}

// Reglas de que se puede hacer segun el estado: recibe la promocion y devuelve true o false.
export const puedeEditar = (promocion) => promocion.estado === 'activa' || promocion.estado === 'programada';
export const puedeParar = (promocion) => promocion.estado === 'activa';
export const puedeCancelar = (promocion) => promocion.estado === 'programada';
