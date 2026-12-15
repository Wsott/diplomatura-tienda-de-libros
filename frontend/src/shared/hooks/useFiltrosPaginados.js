import { useState } from "react"

// Guarda el estado de una consulta con filtros y paginado. Recibe los filtros con los que arranca la pantalla
// (un objeto, por ejemplo { busqueda: '', estado: 'Todos' }). Devuelve:
// - filtros: los filtros ya aplicados (los que se mandan a la api).
// - pagina: la pagina actual (empieza en 1).
// - buscar(valores): aplica filtros nuevos y vuelve a la primera pagina. Sirve directo como `onBuscar` de FilterBar.
// - setPagina(n): cambia de pagina (sirve como `onCambiarPagina` / `onCambiar` de Paginacion).
// - setFiltros(f): cambia los filtros sin tocar la pagina (para quien necesite un caso especial; lo normal es `buscar`).
export function useFiltrosPaginados (filtrosIniciales) {
    const [filtros, setFiltros] = useState(filtrosIniciales);
    const [pagina, setPagina] = useState(1);

    const buscar = (valores) => {
        setFiltros(valores);
        setPagina(1);
    };

    return { filtros, pagina, buscar, setPagina, setFiltros };
}
