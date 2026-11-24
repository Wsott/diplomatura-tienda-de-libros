// Desplegable de opciones. Cada opcion puede ser:
// - un texto ('Todas'): se ve y se envia ese mismo texto.
// - un objeto { valor, etiqueta }: se ve la etiqueta y se envia el valor (ej. { valor: '12', etiqueta: 'Dune' }).
export default function Select ({ id, options = [], clase = '', ...rest}) {
    return (
        // {...rest} va primero: si llegara un className suelto, no puede pisar la clase form-select
        <select {...rest} id={id} className={`form-select ${clase}`}>
            {options.map((opcion) => {
                const valor = typeof opcion === 'object' ? opcion.valor : opcion;
                const etiqueta = typeof opcion === 'object' ? opcion.etiqueta : opcion;
                return <option key={valor} value={valor}>{etiqueta}</option>
            })}
        </select>
    );
}
