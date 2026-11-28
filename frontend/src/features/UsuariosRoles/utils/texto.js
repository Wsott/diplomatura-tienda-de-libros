// Pasa a minusculas y saca los acentos, para que buscar "benitez" encuentre "Benítez".
export const normalizar = (texto) => texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
