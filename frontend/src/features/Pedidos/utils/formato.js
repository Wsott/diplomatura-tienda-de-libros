// Formatos propios de pedidos (los de fechas y pesos estan en shared/utils/formato.js).

// Direccion de un pedido a domicilio en una sola linea: 'Av. Sarmiento 1234, Resistencia (CP 3500)'
export const formatoDireccion = (direccion) => {
    if (!direccion) return '';
    return `${direccion.calle}, ${direccion.ciudad} (CP ${direccion.codigoPostal})`;
};
