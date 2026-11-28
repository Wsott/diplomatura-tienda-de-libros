// Pestanias (tabs) para cambiar de seccion dentro de una pagina. No sabe que muestra cada una:
// quien lo usa guarda cual esta activa y dibuja el contenido que corresponde.
// - pestanias: [{ clave, texto }]. La clave identifica a cada pestania.
// - activa: clave de la pestania seleccionada.
// - onCambiar(clave): se llama al hacer click en otra pestania.
export default function Pestanias ({ pestanias = [], activa, onCambiar, clase = 'mb-3' }) {
    return (
        <ul className={`nav nav-underline flex-nowrap overflow-x-auto border-bottom ${clase}`} role="tablist">
            {pestanias.map(({ clave, texto }) => (
                <li key={clave} className="nav-item" role="presentation">
                    <button type="button" role="tab" aria-selected={clave === activa}
                        className={`nav-link px-3 text-nowrap ${clave === activa ? 'active fw-bold text-dark' : 'text-body-secondary'}`}
                        onClick={() => onCambiar(clave)}>
                        {texto}
                    </button>
                </li>
            ))}
        </ul>
    )
}
