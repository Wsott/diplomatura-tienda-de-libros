import { useState } from "react"
import ModalConfirmacion from "../../../shared/components/molecules/modalConfirmacion/ModalConfirmacion"
import TablaPaginada from "../../../shared/components/molecules/tablaPaginada/TablaPaginada"
import { eliminarGasto } from "../services/gastosService"
import { useGastos } from "../hooks/useGastos"
import { textoDeCategoria } from "../utils/categorias"
import { formatoFecha, formatoPesos } from "../../../shared/utils/formato"

// Tabla de gastos con su paginado. No guarda nada: el estado de la consulta lo maneja quien la usa.
// - filtros: { desde, hasta, categoria } ya aplicados.
// - pagina / onCambiarPagina(pagina): pagina actual y como cambiarla.
// - onEditar(gasto): se llama al apretar Editar.
// - onAviso(tipo, mensaje): para avisar el resultado de eliminar ('success' | 'error').
// Eliminar pide confirmacion en una ventana (ModalConfirmacion) y se guarda en el navegador (hoy la app es de solo lectura: el servicio del modulo avisa con un Error).
export default function TablaGastos ({ filtros, pagina, onCambiarPagina, onEditar, onAviso }) {
    const { datos, cargando, error } = useGastos(filtros, pagina);

    const [gastoAEliminar, setGastoAEliminar] = useState(null); // el gasto de la ventana de confirmacion abierta, o null

    // Elimina el gasto confirmado, cierra la ventana y avisa el resultado
    const eliminar = async () => {
        try {
            await eliminarGasto(gastoAEliminar.id);
            onAviso('success', 'Gasto eliminado');
        } catch (e) {
            onAviso('error', e.message);
        }
        setGastoAEliminar(null);
    };

    const columnas = [
        { titulo: 'Fecha',       render: g => formatoFecha(g.fecha) },
        { titulo: 'Categoría',   render: g => textoDeCategoria(g.categoria) },
        { titulo: 'Descripción', clave: 'descripcion' },
        { titulo: 'Monto',       render: g => <span className="fw-bold text-nowrap">{formatoPesos(g.monto)}</span> },
    ];

    const acciones = [
        { texto: 'Editar',   onClick: onEditar },
        { texto: 'Eliminar', onClick: setGastoAEliminar },
    ];

    return (
        <>
            <TablaPaginada datos={datos} cargando={cargando} error={error} textoError="Ocurrió un error al cargar los gastos"
                columnas={columnas} acciones={acciones} onCambiarPagina={onCambiarPagina}
                vacio="No hay gastos que coincidan con la búsqueda" />

            {gastoAEliminar && (
                <ModalConfirmacion titulo="¿Eliminar este gasto?" textoConfirmar="Sí, eliminar" onConfirmar={eliminar} onCancelar={() => setGastoAEliminar(null)}
                    texto={`Se quitará el gasto «${gastoAEliminar.descripcion}» del ${formatoFecha(gastoAEliminar.fecha)} por ${formatoPesos(gastoAEliminar.monto)} de los reportes. Esta acción no se puede deshacer.`} />
            )}
        </>
    )
}
