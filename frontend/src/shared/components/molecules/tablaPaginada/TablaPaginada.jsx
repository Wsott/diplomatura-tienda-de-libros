import EstadoCarga from '../estadoCarga/EstadoCarga'
import Paginacion from '../paginacion/Paginacion'
import Tabla from '../tabla/Tabla'

// Tabla con su paginado y los avisos de "Cargando..." y de error. No sabe de que son los datos.
// - datos: la respuesta de la consulta, con la forma { filas, pagina, totalPaginas } (la de `paginar`).
// - cargando / error: los de useConsulta (hook de cada modulo). textoError: mensaje si falla (ver EstadoCarga).
// - onCambiarPagina(numero): se llama al elegir otra pagina.
// - El resto de las props son las de Tabla: columnas, acciones, claveFila, claseFila, onClickFila y vacio.
export default function TablaPaginada ({ datos, cargando, error, textoError, onCambiarPagina, ...propsTabla }) {
    return (
        <EstadoCarga datos={datos} cargando={cargando} error={error} textoError={textoError}>
            {datos && (
                <>
                    <Tabla {...propsTabla} filas={datos.filas} />
                    <div className="mt-3">
                        <Paginacion pagina={datos.pagina} totalPaginas={datos.totalPaginas} onCambiar={onCambiarPagina} />
                    </div>
                </>
            )}
        </EstadoCarga>
    )
}
