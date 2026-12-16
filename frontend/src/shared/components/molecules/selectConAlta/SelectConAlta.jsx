import styles from "../../atoms/button/Button.module.css";
import Label from '../../atoms/label/Label';
import Select from '../../atoms/select/Select';

// Desplegable con un boton «+» al lado para dar de alta una opcion nueva (en una ventana aparte que maneja quien lo usa).
// No sabe de que son las opciones.
// - id, name, label: como en FormField.
// - opciones: [{ valor, etiqueta }] (la opcion vacia del principio se agrega sola con `placeholder`).
// - valor / onChange(evento): campo controlado.
// - onAgregar(): se llama al apretar «+». Quien lo usa abre su ventana de alta.
// - textoAgregar: texto accesible del boton (ej. 'Agregar autor').
// - placeholder: texto de la opcion vacia (ej. 'Seleccionar autor...').
// - error: texto rojo bajo el campo. clase: clases del contenedor.
export default function SelectConAlta ({ id, name, label, opciones = [], valor, onChange, onAgregar, textoAgregar = 'Agregar', placeholder = 'Seleccionar...', error, clase = 'mb-3' }) {
    return (
        <div className={clase}>
            <Label htmlFor={id}>{label}</Label>
            {/* input-group pega el select y el boton; el boton usa el mismo borde y fondo del select para que parezcan un solo campo */}
            <div className="input-group">
                <Select id={id} name={name} options={[{ valor: '', etiqueta: placeholder }, ...opciones]}
                    value={valor ?? ''} onChange={onChange} />
                <button type="button" className={`btn ${styles.light} fw-bold px-3`} aria-label={textoAgregar} title={textoAgregar} onClick={onAgregar}>+</button>
            </div>
            {error && <div className="invalid-feedback d-block">{error}</div>}
        </div>
    )
}
