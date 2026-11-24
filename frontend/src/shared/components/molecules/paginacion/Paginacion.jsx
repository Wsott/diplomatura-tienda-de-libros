import styles from './Paginacion.module.css';

// Arma la lista de botones: numeros de pagina y '…' donde se saltean.
// Siempre se ven la primera, la ultima y una ventana de (2 * vecinos + 1) paginas alrededor de la actual.
// Ej. (actual 1, total 9): 1 2 3 … 9      (actual 5, total 9): 1 … 4 5 6 … 9
function armarPaginas (actual, total, vecinos) {
    let inicio = actual - vecinos;
    let fin = actual + vecinos;

    // Cerca de un borde la ventana se corre, para que no quede mas chica
    if (inicio < 1) { fin += 1 - inicio; inicio = 1; }
    if (fin > total) { inicio -= fin - total; fin = total; }
    inicio = Math.max(1, inicio);

    const paginas = [];
    if (inicio > 1) paginas.push(1);
    if (inicio > 2) paginas.push('…');
    for (let n = inicio; n <= fin; n++) paginas.push(n);
    if (fin < total - 1) paginas.push('…');
    if (fin < total) paginas.push(total);
    return paginas;
}

// Paginado generico. No sabe de que son los datos, solo de numeros de pagina.
// - pagina: pagina actual (empieza en 1).
// - totalPaginas: cantidad de paginas. Si hay una sola (o ninguna) no se muestra nada.
// - onCambiar(numero): se llama con la pagina elegida (numero, o anterior/siguiente).
// - vecinos: cuantas paginas se ven a cada lado de la actual (por defecto 1).
export default function Paginacion ({ pagina, totalPaginas, onCambiar, vecinos = 1 }) {
    if (totalPaginas <= 1) return null;

    const paginas = armarPaginas(pagina, totalPaginas, vecinos);
    const esPrimera = pagina === 1;
    const esUltima = pagina === totalPaginas;

    return (
        <nav aria-label="Paginación">
            <ul className={`pagination justify-content-center mb-0 ${styles.paginacion}`}>
                <li className={`page-item ${esPrimera ? 'disabled' : ''}`}>
                    <button type="button" className="page-link" aria-label="Página anterior" disabled={esPrimera} onClick={() => onCambiar(pagina - 1)}>‹</button>
                </li>

                {paginas.map((p, i) => p === '…' ? (
                    // los puntos no se pueden clickear; la key lleva la posicion porque puede haber dos
                    <li key={`puntos-${i}`} className="page-item disabled" aria-hidden="true">
                        <span className="page-link">…</span>
                    </li>
                ) : (
                    <li key={p} className={`page-item ${p === pagina ? 'active' : ''}`}>
                        <button type="button" className="page-link" aria-current={p === pagina ? 'page' : undefined} onClick={() => onCambiar(p)}>{p}</button>
                    </li>
                ))}

                <li className={`page-item ${esUltima ? 'disabled' : ''}`}>
                    <button type="button" className="page-link" aria-label="Página siguiente" disabled={esUltima} onClick={() => onCambiar(pagina + 1)}>›</button>
                </li>
            </ul>
        </nav>
    )
}
