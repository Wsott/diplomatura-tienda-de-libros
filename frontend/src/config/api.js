/**
 * Configuracion de acceso a los datos.
 *
 * BASE_URL es la direccion base a la que cada servicio de cada modulo le agrega el recurso:
 * `${BASE_URL}/libros`, `${BASE_URL}/gastos`, etc. Cada modulo hace su propio fetch (ver modules/<modulo>/services).
 *
 * Hoy apunta a los json de `public/json` (en desarrollo, el servidor de Vite resuelve `/json/libros` como
 * `/json/libros.json`; ver vite.config.js). Para consumir una API real alcanza con definir la variable de entorno
 * VITE_BASE_URL (por ejemplo `VITE_BASE_URL=https://api.mitienda.com`) o cambiar el valor por defecto de esta linea.
 */
export const BASE_URL = import.meta.env.VITE_BASE_URL ?? '/json';
