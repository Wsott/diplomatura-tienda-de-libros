// Categorias de gasto. La clave es la que usa public/json/gastos.json; `texto` es lo que se ve.
export const CATEGORIAS_GASTO = {
    alquiler:    { texto: 'Alquiler' },
    servicios:   { texto: 'Servicios' },
    proveedores: { texto: 'Proveedores' },
    sueldos:     { texto: 'Sueldos' },
    otros:       { texto: 'Otros' },
};

// Devuelve la clave de una categoria a partir de su texto visible (ej. 'Sueldos' -> 'sueldos').
// Si el texto no corresponde a ninguna (ej. 'Todas') devuelve undefined.
export function claveDeCategoria (texto) {
    return Object.keys(CATEGORIAS_GASTO).find(clave => CATEGORIAS_GASTO[clave].texto === texto);
}

// Texto visible de una categoria; si la clave es desconocida devuelve la misma clave.
export const textoDeCategoria = (clave) => CATEGORIAS_GASTO[clave]?.texto ?? clave;
