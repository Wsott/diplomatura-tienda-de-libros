// Casilla de verificacion (checkbox).
// - texto: lo que se lee al lado.
// - marcado: true si esta tildada.
// - onChange: se llama cuando el usuario la tilda o destilda.
// Si se pasa onChange es controlado (quien lo usa guarda el estado). Si no, el navegador lo guarda
// y `marcado` solo dice como arranca (sirve para formularios que se leen recien al enviar).
export default function Checkbox ({ texto, marcado = false, onChange, id, clase = '', ...rest }) {
    // controlado o no, segun haya onChange (pasar `checked` sin onChange da un aviso de React)
    const estado = onChange ? { checked: marcado, onChange } : { defaultChecked: marcado };
    return (
        <div className={`form-check ${clase}`}>
            {/* {...rest} va primero: un className suelto no pisa las clases de Bootstrap */}
            <input {...rest} {...estado} type="checkbox" className="form-check-input border-dark" id={id} />
            <label htmlFor={id} className="form-check-label">{texto}</label>
        </div>
    )
}
