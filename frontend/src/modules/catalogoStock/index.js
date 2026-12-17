/**
 * Contrato del modulo 'catalogoStock' (catalogo y stock, movimientos de stock y alta/edicion de libros).
 * Es lo unico que debe importarse desde afuera del modulo (por ejemplo, desde AppRouter).
 * Cada modulo trae sus propios datos (ver services/recursos.js): este modulo no exporta servicios a otros modulos.
 */
export { default as PrivateCatalogoStock } from './PrivateCatalogoStock';
export { default as PrivateFormLibro } from './PrivateFormLibro';
