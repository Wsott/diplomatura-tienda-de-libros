import { useState } from "react"
import { useLocation, useNavigate } from "react-router"
import Toast from "../../../shared/components/molecules/toast/Toast"
import Badge from "../../../shared/components/atoms/badge/Badge"
import Text from "../../../shared/components/atoms/text/Text"
import FilterBar from "../../../shared/components/organisms/filterBar/FilterBar"
import MiniLibro from "../../../shared/components/molecules/miniLibro/MiniLibro"
import Paginacion from "../../../shared/components/molecules/paginacion/Paginacion"
import Tabla from "../../../shared/components/molecules/tabla/Tabla"
import { RUTAS } from "../../../app/router/rutas"
import { TODAS_CATEGORIAS, TODOS_ESTADOS } from "../api/catalogoStockApi"
import { useCatalogoStock, useCategoriasStock } from "../hooks/useCatalogoStock"
import { ESTADOS_STOCK } from "../utils/estadoStock"

// Filtros con los que arranca la pantalla: sin filtrar nada
const FILTROS_INICIALES = { busqueda: '', categoria: TODAS_CATEGORIAS, estado: TODOS_ESTADOS };

// Opciones del filtro Estado: 'Todos' y despues el texto de cada estado
const OPCIONES_ESTADO = [TODOS_ESTADOS, ...Object.values(ESTADOS_STOCK).map(e => e.texto)];

// Texto de la ubicacion de un libro: 'Pasillo A · Estante 1'. La ubicacion es opcional: puede ser null
// o tener solo uno de los dos datos. Sin nada devuelve un guion.
const textoUbicacion = (ubicacion) => {
    const partes = [ubicacion?.zona, ubicacion?.estante ? `Estante ${ubicacion.estante}` : null].filter(Boolean);
    return partes.length ? partes.join(' · ') : '—';
};

// Consulta del stock actual: barra de filtros + tabla de libros + paginado.
// Este componente guarda el estado de la consulta (filtros aplicados y pagina) y se lo pasa a useCatalogoStock;
// la tabla y el paginado son genericos y solo muestran lo que reciben.
export default function CatalogoStock () {
    const [filtros, setFiltros] = useState(FILTROS_INICIALES);
    const [pagina, setPagina] = useState(1);
    const { datos: categorias } = useCategoriasStock();
    const { datos, cargando, error } = useCatalogoStock(filtros, pagina);
    const { state } = useLocation(); // al volver de guardar un libro, la ruta trae el aviso a mostrar
    const [aviso, setAviso] = useState(state?.aviso ? { id: 'desde-formulario', mensaje: state.aviso } : null);
    const navigate = useNavigate(); // va antes de los return: los hooks no pueden llamarse despues de uno condicional

    // Mientras llegan las categorias el select solo tiene 'Todas'
    const campos = [
        { id: 'fil-busqueda',  nombre: 'busqueda',  label: 'Buscar',    placeholder: 'Título o ISBN' },
        { id: 'fil-categoria', nombre: 'categoria', label: 'Categoría', tipo: 'select', opciones: categorias ?? [TODAS_CATEGORIAS] },
        { id: 'fil-estado',    nombre: 'estado',    label: 'Estado',    tipo: 'select', opciones: OPCIONES_ESTADO },
    ];

    // Al buscar se aplican los filtros nuevos y se vuelve a la primera pagina
    const buscar = (valores) => {
        setFiltros(valores);
        setPagina(1);
    };

    const columnas = [
        { titulo: 'Libro',     render: l => <MiniLibro titulo={l.titulo} autor={l.autor} portada={l.portadaUrl} /> },
        { titulo: 'ISBN',      clave: 'isbn' },
        { titulo: 'Stock',     render: l => <span className="fw-bold">{l.stock}</span> },
        { titulo: 'Ubicación', render: l => textoUbicacion(l.ubicacion) },
        { titulo: 'Estado',    render: l => <Badge tipo={ESTADOS_STOCK[l.estado].tipoBadge} clase="rounded-pill">{ESTADOS_STOCK[l.estado].texto}</Badge> },
    ]

    const acciones = [
        // todavia no existe la pantalla de edicion: lleva a una pagina de relleno
        { texto: 'Editar', onClick: libro => navigate(`${RUTAS.panelStockEditar}/${libro.id}`) },
    ]

    return (
        <>
            <FilterBar campos={campos} etiquetaEnvio="Buscar" onBuscar={buscar} />

            {/* Solo la primera carga reemplaza a la tabla; despues se conserva la pagina anterior hasta que llega la nueva */}
            {error && <Text clase="mb-3">Ocurrió un error al cargar el stock</Text>}
            {!error && !datos && cargando && <Text clase="mb-3">Cargando...</Text>}
            {!error && datos && (
                <>
                    <Tabla columnas={columnas} filas={datos.filas} acciones={acciones} vacio="No hay libros que coincidan con la búsqueda" />
                    <div className="mt-3">
                        <Paginacion pagina={datos.pagina} totalPaginas={datos.totalPaginas} onCambiar={setPagina} />
                    </div>
                </>
            )}

            {aviso && <Toast key={aviso.id} tipo="success" mensaje={aviso.mensaje} onCerrar={() => setAviso(null)} />}
        </>
    )
}
