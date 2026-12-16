// Trae los KPIs del inicio del panel.
// Hoy lee un JSON de /public; cuando exista el backend solo hay que cambiar la URL de esta funcion.
// Devuelve una lista de { id, titulo, valor }.
export async function obtenerKpisPanel() {
    const respuesta = await fetch('/json/kpisInicio.json')
    if (!respuesta.ok) throw new Error('No se pudieron cargar los KPIs')
    return respuesta.json()
}
