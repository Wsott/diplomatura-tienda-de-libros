import Text from '../../atoms/text/Text'

// Muestra el estado de una consulta (el { datos, cargando, error } de useAsync) y, cuando ya hay datos, dibuja el contenido.
// - datos: lo que devolvio la consulta (null mientras no llegue nada).
// - cargando / error: los de useAsync.
// - textoError: mensaje si falla la consulta (ej. 'Ocurrió un error al cargar los gastos').
// - clase: clases extra para los textos de carga y de error (por defecto deja un margen abajo).
// - children: lo que se dibuja con los datos. Puede ser una funcion `(datos) => contenido`, asi adentro `datos` nunca es null.
// Solo la primera carga reemplaza al contenido: despues, useAsync conserva los datos anteriores hasta que llegan los nuevos,
// por eso el contenido no parpadea al cambiar de pagina o de filtros.
export default function EstadoCarga ({ datos, cargando, error, textoError = 'Ocurrió un error al cargar los datos', clase = 'mb-3', children }) {
    if (error) return <Text clase={clase}>{textoError}</Text>;
    if (!datos) return cargando ? <Text clase={clase}>Cargando...</Text> : null;
    return typeof children === 'function' ? children(datos) : children;
}
