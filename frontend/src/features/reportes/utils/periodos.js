// Formas de agrupar las ventas en el grafico "Ventas por periodo". La clave es la que se guarda en el estado.
export const AGRUPACIONES = {
    dia:    { texto: 'Día' },
    semana: { texto: 'Semana' },
    mes:    { texto: 'Mes' },
    anio:   { texto: 'Año' },
};

const UN_DIA = 86400000;
const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

// Las fechas se manejan como 'AAAA-MM-DD' y se calculan en UTC, para que la zona horaria no mueva el dia.
const aMs = (iso) => Date.parse(`${iso}T00:00:00Z`);
const aFecha = (ms) => new Date(ms).toISOString().slice(0, 10);
const ddmm = (iso) => iso.slice(8, 10) + '/' + iso.slice(5, 7);
const ddmmaaaa = (iso) => `${ddmm(iso)}/${iso.slice(0, 4)}`;

// Lunes de la semana de una fecha
function lunesDe (iso) {
    const ms = aMs(iso);
    return aFecha(ms - ((new Date(ms).getUTCDay() + 6) % 7) * UN_DIA);
}

// Clave del periodo al que pertenece una fecha: la misma fecha (dia), el lunes de su semana (semana),
// 'AAAA-MM' (mes) o 'AAAA' (anio).
function claveDe (iso, agrupacion) {
    if (agrupacion === 'semana') return lunesDe(iso);
    if (agrupacion === 'mes') return iso.slice(0, 7);
    if (agrupacion === 'anio') return iso.slice(0, 4);
    return iso;
}

// Clave del periodo que sigue a `clave`.
function siguiente (clave, agrupacion) {
    if (agrupacion === 'anio') return String(Number(clave) + 1);
    if (agrupacion === 'mes') {
        const [anio, mes] = clave.split('-').map(Number);
        return mes === 12 ? `${anio + 1}-01` : `${anio}-${String(mes + 1).padStart(2, '0')}`;
    }
    return aFecha(aMs(clave) + (agrupacion === 'semana' ? 7 : 1) * UN_DIA);
}

// Texto corto (eje del grafico) y largo (tooltip) de un periodo.
function textosDe (clave, agrupacion) {
    if (agrupacion === 'anio') return { etiqueta: clave, nombre: `Año ${clave}` };
    if (agrupacion === 'mes') {
        const [anio, mes] = clave.split('-');
        const nombre = MESES[Number(mes) - 1];
        return { etiqueta: `${nombre.slice(0, 3)} ${anio.slice(2)}`, nombre: `${nombre} ${anio}` };
    }
    if (agrupacion === 'semana') return { etiqueta: ddmm(clave), nombre: `Semana del ${ddmmaaaa(clave)}` };
    return { etiqueta: ddmm(clave), nombre: ddmmaaaa(clave) };
}

// Agrupa las ventas diarias en dias, semanas, meses o anios.
// Recibe `dias` ([{ fecha: 'AAAA-MM-DD', total }], de mas viejo a mas nuevo) y la agrupacion ('dia' | 'semana' | 'mes' | 'anio').
// Devuelve [{ clave, etiqueta, nombre, total }] sin saltearse periodos: los que no tuvieron ventas aparecen con total 0.
export function agruparPorPeriodo (dias, agrupacion) {
    if (dias.length === 0) return [];

    const sumas = {};
    for (const { fecha, total } of dias) {
        const clave = claveDe(fecha, agrupacion);
        sumas[clave] = (sumas[clave] ?? 0) + total;
    }

    const ultima = claveDe(dias[dias.length - 1].fecha, agrupacion);
    const periodos = [];
    for (let clave = claveDe(dias[0].fecha, agrupacion); clave <= ultima; clave = siguiente(clave, agrupacion)) {
        periodos.push({ clave, ...textosDe(clave, agrupacion), total: Math.round((sumas[clave] ?? 0) * 100) / 100 });
    }
    return periodos;
}
