import { pedirKpis } from './recursos'
// Trae los KPIs del inicio del panel.
// El pedido (fetch) vive en recursos.js; cuando exista el backend solo cambia BASE_URL (ver src/config/api.js).
// Devuelve una lista de { id, titulo, valor }.
export function obtenerKpisPanel() {
    return pedirKpis()
}
