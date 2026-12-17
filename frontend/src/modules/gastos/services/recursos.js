import { BASE_URL } from '../../../config/api';
import { construirGasto } from '../models/gasto';

// Pedidos de datos (GET) que necesita el modulo de gastos. Cada modulo hace su propio fetch.
// La URL se arma como BASE_URL + recurso (ver src/config/api.js): con una API real solo cambia BASE_URL.

// Todos los gastos vigentes (los eliminados no estan). Devuelve [Gasto] (ver models/gasto.js).
// Cuando exista el backend, los filtros pasarian a ser parametros de la url.
export async function pedirGastos () {
    const respuesta = await fetch(`${BASE_URL}/gastos`);
    if (!respuesta.ok) throw new Error('No se pudieron cargar los gastos');
    const crudos = await respuesta.json();
    return crudos.map(construirGasto).filter(g => !g.eliminado);
}
