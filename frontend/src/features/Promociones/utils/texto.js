// Pasa a minusculas y saca los acentos, para que buscar "comics" encuentre "cómics".
export const normalizar = (texto) => texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
