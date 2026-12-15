import Button from '../../atoms/button/Button'
import styles from './Tabla.module.css'

// Tabla generica. No sabe de que son los datos:
// - columnas: [{ titulo, clave? , render?(fila) }]. Si hay render se usa para armar la celda, si no se muestra fila[clave].
// - filas: lista de datos.
// - acciones: [{ texto, onClick(fila), visible?(fila) }]. Cada una es un boton en la ultima columna.
//   Si hay `visible`, el boton solo aparece en las filas para las que devuelve true (ej. solo las activas).
// - claveFila: campo que identifica cada fila (para el key de React).
// - claseFila: funcion opcional claseFila(fila) que devuelve clases extra para esa fila (ej. pintar de rojo las inactivas).
// - onClickFila: funcion opcional onClickFila(fila) que se llama al hacer click en cualquier parte de la fila (ej. seleccionarla).
export default function Tabla({ columnas, filas, acciones = [], claveFila = 'id', claseFila, onClickFila, vacio = 'No hay datos' }) {
    return (
        // El borde redondeado va en el contenedor externo; el scroll horizontal en el interno
        <div className="border border-dark rounded overflow-hidden">
            <div className="table-responsive">
                <table className={`table table-hover align-middle mb-0 ${styles.tabla}`}>
                    <thead className="table-light">
                        <tr>
                            {columnas.map(c => <th key={c.titulo} className="py-3 px-3">{c.titulo}</th>)}
                            {acciones.length > 0 && <th></th>}
                        </tr>
                    </thead>
                    <tbody>
                        {filas.length === 0 && (
                            <tr><td colSpan={columnas.length + 1} className="text-center py-3">{vacio}</td></tr>
                        )}
                        {filas.map(fila => (
                            <tr key={fila[claveFila]} className={claseFila?.(fila)} onClick={onClickFila && (() => onClickFila(fila))}
                                style={onClickFila ? { cursor: 'pointer' } : undefined}>
                                {columnas.map(c => (
                                    <td key={c.titulo} className="py-3 px-3">{c.render ? c.render(fila) : fila[c.clave]}</td>
                                ))}
                                {acciones.length > 0 && (
                                    <td className="text-end py-3 px-3">
                                        <div className="d-flex justify-content-end gap-2">
                                            {acciones.filter(a => !a.visible || a.visible(fila)).map(a => (
                                                <Button key={a.texto} variante="light" clase={styles.accion} onClick={() => a.onClick(fila)}>
                                                    {a.texto}
                                                </Button>
                                            ))}
                                        </div>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
