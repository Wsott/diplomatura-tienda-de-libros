// abreviatura para el eje del grafico y nombre completo para el tooltip (miercoles es X, martes es M)
const DIAS = [
    { dia: 'L', nombre: 'Lunes' },
    { dia: 'M', nombre: 'Martes' },
    { dia: 'X', nombre: 'Miércoles' },
    { dia: 'J', nombre: 'Jueves' },
    { dia: 'V', nombre: 'Viernes' },
    { dia: 'S', nombre: 'Sábado' },
    { dia: 'D', nombre: 'Domingo' },
];
const UN_DIA = 86400000;

// Ventas de la semana (lunes a domingo) para el grafico del inicio del panel.
// Hoy lee las ventas diarias de un JSON de /public y arma la semana mas reciente que tenga datos;
// con backend esta funcion pasaria a pedir directamente esa semana al servidor.
// Devuelve siempre 7 elementos: [{ dia: 'L', nombre: 'Lunes', fecha: '2026-11-16', total }, ...] (total 0 si no hubo ventas).
export async function obtenerVentasSemana () {
    const respuesta = await fetch('/json/ventas.json');
    if (!respuesta.ok) throw new Error('No se pudieron cargar las ventas');
    const ventas = await respuesta.json();

    if (ventas.length === 0) return [];

    // La semana es la del ultimo dia con datos; se retrocede hasta el lunes
    const ultimaFecha = ventas.reduce((max, v) => (v.fecha > max ? v.fecha : max), '');
    const ultimo = new Date(`${ultimaFecha}T00:00:00Z`);
    const lunes = ultimo.getTime() - ((ultimo.getUTCDay() + 6) % 7) * UN_DIA;

    return DIAS.map(({ dia, nombre }, i) => {
        const fecha = new Date(lunes + i * UN_DIA).toISOString().slice(0, 10);
        const venta = ventas.find(v => v.fecha === fecha);
        return { dia, nombre, fecha, total: venta ? venta.total : 0 };
    });
}
