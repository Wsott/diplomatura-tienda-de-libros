export default function Checkbox ({texto, marcado = false, onChange = null, id, clase = ''}) {
    return (
        <div className = {`form-check ${clase}`}>
            <input defaultChecked={marcado} onChange={onChange} type="checkbox" className="form-check-input border-dark" id={id} />
            <label htmlFor={id}>{texto}</label>
        </div>
    )
}