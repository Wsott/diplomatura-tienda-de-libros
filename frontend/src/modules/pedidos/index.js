/**
 * Contrato del modulo 'pedidos' (pedidos, continuacion de pedido, reclamos y devoluciones).
 * Reune pedidos y solicitudes en un solo modulo porque se usan entre si (la pestania de solicitudes vive dentro del panel de pedidos).
 * Es lo unico que debe importarse desde afuera del modulo.
 */
export { default as PrivatePedidos } from './PrivatePedidos';
export { default as PrivateContinuarPedido } from './PrivateContinuarPedido';
export { default as PrivateFormSolicitud } from './PrivateFormSolicitud';
