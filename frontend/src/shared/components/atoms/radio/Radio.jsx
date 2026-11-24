// Boton de opcion (radio). Es controlado: quien lo usa dice cual esta marcado.
// - texto: lo que se lee al lado.
// - name: nombre del grupo. Los radios con el mismo name son excluyentes.
// - valor: valor de esta opcion.
// - marcado: true si esta opcion es la elegida.
// - onChange: se llama cuando el usuario elige esta opcion.
export default function Radio ({ texto, name, valor, marcado = false, onChange, id, clase = '' }) {
    return (
        <div className={`form-check ${clase}`}>
            <input type="radio" className="form-check-input border-dark" id={id} name={name} value={valor} checked={marcado} onChange={onChange} />
            <label htmlFor={id} className="form-check-label">{texto}</label>
        </div>
    )
}
