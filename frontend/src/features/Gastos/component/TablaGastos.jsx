import Text from "../../../shared/components/atoms/text/Text"
import Paginacion from "../../../shared/components/molecules/paginacion/Paginacion"
import Tabla from "../../../shared/components/molecules/tabla/Tabla"
import { eliminarGasto } from "../api/gastosApi"
import { useGastos } from "../hooks/useGastos"
import { textoDeCategoria } from "../utils/categorias"
import { formatoFecha, formatoPesos } from "../utils/formato"

// Tabla de gastos con su paginado. No guarda nada: el estado de la consulta lo maneja quien la usa.
// - filtros: { desde, hasta, categoria } ya aplicados.
// - pagina / onCambiarPagina(pagina): pagina actual y como cambiarla.
// - onEditar(gasto): se llama al apretar Editar.
// - onAviso(tipo, mensaje): para avisar el resultado de eliminar ('success' | 'error').
// Eliminar pide confirmacion y se guarda en el navegador (ver gastosLocal.js).
export default function TablaGastos ({ filtros, pagina, onCambiarPagina, onEditar, onAviso }) {
    const { datos, cargando, error } = useGastos(filtros, pagina);

    // Pide confirmacion y, si se acepta, elimina el gasto; avisa el resultado
    const eliminar = async (gasto) => {
        if (!window.confirm(`¿Eliminar el gasto «${gasto.descripcion}» de ${formatoPesos(gasto.monto)}? No se puede deshacer.`)) return;
        try {
            await eliminarGasto(gasto.id);
            onAviso('success', 'Gasto eliminado');
        } catch (e) {
            onAviso('error', e.message);
        }
    };

    const columnas = [
        { titulo: 'Fecha',       render: g => formatoFecha(g.fecha) },
        { titulo: 'Categoría',   render: g => textoDeCategoria(g.categoria) },
        { titulo: 'Descripción', clave: 'descripcion' },
        { titulo: 'Monto',       render: g => <span className="fw-bold text-nowrap">{formatoPesos(g.monto)}</span> },
    ];

    const acciones = [
        { texto: 'Editar',   onClick: onEditar },
        { texto: 'Eliminar', onClick: eliminar },
    ];

    // Solo la primera carga reemplaza a la tabla; despues se conserva la pagina anterior hasta que llega la nueva
    if (error) return <Text clase="mb-3">Ocurrió un error al cargar los gastos</Text>;
    if (!datos) return cargando ? <Text clase="mb-3">Cargando...</Text> : null;

    return (
        <>
            <Tabla columnas={columnas} filas={datos.filas} acciones={acciones} vacio="No hay gastos que coincidan con la búsqueda" />
            <div className="mt-3">
                <Paginacion pagina={datos.pagina} totalPaginas={datos.totalPaginas} onCambiar={onCambiarPagina} />
            </div>
        </>
    )
}
