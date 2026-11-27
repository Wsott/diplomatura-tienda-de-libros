// Boton de opcion (radio).
// - texto: lo que se lee al lado.
// - name: nombre del grupo. Los radios con el mismo name son excluyentes.
// - valor: valor de esta opcion.
// - marcado: true si esta opcion es la elegida.
// - onChange: se llama cuando el usuario elige esta opcion.
// Si se pasa onChange es controlado (quien lo usa dice cual esta marcado). Si no, el navegador lo guarda
// y `marcado` solo dice como arranca.
export default function Radio ({ texto, name, valor, marcado = false, onChange, id, clase = '', ...rest }) {
    const estado = onChange ? { checked: marcado, onChange } : { defaultChecked: marcado };
    return (
        <div className={`form-check ${clase}`}>
            <input {...rest} {...estado} type="radio" className="form-check-input border-dark" id={id} name={name} value={valor} />
            <label htmlFor={id} className="form-check-label">{texto}</label>
        </div>
    )
}
