import Input from "../../atoms/input/Input";
import Label from "../../atoms/label/Label";
import Select from "../../atoms/select/Select";
import TextArea from "../../atoms/textarea/TextArea";

export default function FormField ({ label, id, control = 'input', tipo = 'text', placeholder, opcionesSelect = [], rowsTextArea = 3, error, ayuda, clase = 'mb-3', ...rest}) {
    return (
        <div className={clase}>
            <Label htmlFor={id}>{label}</Label>
            {control == 'select' && <Select id={id} options={opcionesSelect} {...rest} />}
            {control == 'textarea' && <TextArea id={id} rows={rowsTextArea} placeholder={placeholder} {...rest} />}
            {control == 'input' && <Input id={id} tipo={tipo} placeholder={placeholder} invalido={!!error} {...rest} />}
            {error && <div className='invalid-feedback d-block'>{error}</div>}
            {ayuda && <div className="form-text">{ayuda}</div>}
        </div>
    );
}