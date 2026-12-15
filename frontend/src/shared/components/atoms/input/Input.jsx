export default function Input ({ id, tipo = 'text', placeholder, invalido = false, clase = '', ...rest }) {
    return (
        // {...rest} va primero: si llegara un className suelto, no puede pisar las clases de Bootstrap de abajo
        <input {...rest} id={id} type={tipo} placeholder={placeholder} className={`form-control ${invalido? 'is-invalid' : ''} ${clase}`} />
    );
}