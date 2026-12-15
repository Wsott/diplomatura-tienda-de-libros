// Deja un texto en minusculas, sin tildes y sin espacios en los bordes, para buscar o comparar sin que
// importen mayusculas ni acentos: 'Ciencia Ficción ' -> 'ciencia ficcion'.
// Recibe cualquier valor (un numero tambien sirve); null o undefined dan ''.
export const normalizar = (texto) => String(texto ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
