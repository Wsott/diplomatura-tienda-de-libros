// Listas fijas de reclamos y devoluciones: clave (la que se guarda) -> texto que se ve.

// Tipos de solicitud
export const TIPOS = { reclamo: 'Reclamo', devolucion: 'Devolución' };

// Estados de una solicitud
export const ESTADOS = {
    abierto: 'Abierto',
    en_revision: 'En revisión',
    resuelto: 'Resuelto',
    cerrado: 'Cerrado',
};

// Estados que cuentan como terminados: piden una resolucion y habilitan el reingreso al stock
export const ESTADOS_FINALES = ['resuelto', 'cerrado'];

// Color de la etiqueta (Badge) de cada estado
const TIPO_BADGE = { abierto: 'warning', en_revision: 'info', resuelto: 'okay', cerrado: 'no-important' };

// Tipo de Badge para un estado
export const tipoBadgeSolicitud = (estado) => TIPO_BADGE[estado] ?? 'no-important';

// Motivos del reclamo o la devolucion
export const MOTIVOS = {
    producto_danado: 'Producto dañado',
    producto_equivocado: 'Producto equivocado',
    producto_faltante: 'Producto faltante',
    demora_entrega: 'Demora en la entrega',
    no_cumple_expectativa: 'No cumple lo esperado',
};

// Resoluciones posibles
export const RESOLUCIONES = {
    reembolso: 'Reembolso',
    reemplazo: 'Reemplazo del producto',
    nota_credito: 'Nota de crédito',
    rechazada: 'Rechazada',
};

// Convierte una lista { clave: texto } en opciones para un select: [{ valor, etiqueta }].
// Si se pasa `sinValor`, se agrega al principio una opcion vacia con ese texto (ej. 'Sin definir').
export function opcionesDe (lista, sinValor) {
    const opciones = Object.entries(lista).map(([valor, etiqueta]) => ({ valor, etiqueta }));
    return sinValor ? [{ valor: '', etiqueta: sinValor }, ...opciones] : opciones;
}
