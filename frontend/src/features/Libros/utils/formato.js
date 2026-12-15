// Formatos propios de libros (los de fechas y pesos estan en shared/utils/formato.js).

// La ubicacion se guarda como { zona: 'Pasillo A', estante: '3' }. El formulario pide solo la letra o numero del pasillo.
// 'Pasillo A' -> 'A'. Si no hay zona devuelve ''.
export const pasilloDeZona = (zona) => (zona ?? '').replace(/^Pasillo\s*/i, '');

// 'A' -> 'Pasillo A'. Si esta vacio devuelve null.
export const zonaDePasillo = (pasillo) => (pasillo?.trim() ? `Pasillo ${pasillo.trim()}` : null);
