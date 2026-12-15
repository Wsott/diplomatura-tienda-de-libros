import Checkbox from "../../atoms/checkbox/Checkbox";
import Input from "../../atoms/input/Input";
import Label from "../../atoms/label/Label";
import Radio from "../../atoms/radio/Radio";
import Select from "../../atoms/select/Select";
import TextArea from "../../atoms/textarea/TextArea";

// Campo de formulario generico: etiqueta + control + error + ayuda. No sabe de libros ni pedidos.
// Segun `tipo` dibuja un control distinto:
//   'text' | 'number' | 'date' | 'email' | 'password' ... -> <input> de ese tipo
//   'file'      -> elegir un archivo; onChange recibe el evento (el archivo esta en evento.target.files[0])
//   'textarea'  -> area de texto (rowsTextArea = filas)
//   'select'    -> desplegable; usa `opciones`
//   'radio'     -> grupo de botones de opcion; usa `opciones` y `valor`
//   'checkbox'  -> casilla; usa `marcado` (la etiqueta se lee al lado de la casilla)
// Props:
//   label, id, name, placeholder, error (texto rojo), ayuda (texto gris), clase (clases del contenedor).
//   opciones: para select y radio. Cada una es un texto ('Todas') o un objeto { valor, etiqueta }.
//   valor / onChange: valor actual y manejador. Con onChange el campo es controlado; sin el, el
//     navegador guarda lo escrito (para formularios que se leen al enviar, como FilterBar).
//   valorInicial: opcion de radio marcada al arrancar cuando el campo NO es controlado.
//   marcado: para checkbox, si esta tildada.
//   minimo / maximo: limites para number y date (para date va en formato 'AAAA-MM-DD').
//   direccion: para radio, 'fila' (por defecto) o 'columna'.
//   Cualquier otra prop (step, disabled, required...) pasa directo al control.
export default function FormField ({
    label, id, tipo = 'text', placeholder, opciones = [], valor, valorInicial, marcado = false, onChange,
    minimo, maximo, rowsTextArea = 3, direccion = 'fila', error, ayuda, clase = 'mb-3', name, ...rest
}) {
    // Props de valor para select / textarea / input: controlado si hay onChange, si no solo valor inicial
    // El campo de archivo nunca lleva `value` (el navegador no lo permite): solo avisa con onChange cuando se elige uno
    const valorProps = tipo === 'file' ? { onChange }
        : onChange ? { value: valor ?? '', onChange } : { defaultValue: valor ?? valorInicial };
    const limites = { min: minimo, max: maximo };

    // El checkbox lleva su texto al lado, asi que no repite la etiqueta de arriba
    const etiquetaArriba = tipo !== 'checkbox' && label;

    return (
        <div className={clase}>
            {etiquetaArriba && <Label htmlFor={id}>{label}</Label>}

            {tipo === 'select' && <Select id={id} name={name} options={opciones} {...valorProps} {...rest} />}

            {tipo === 'textarea' && <TextArea id={id} name={name} rows={rowsTextArea} placeholder={placeholder} {...valorProps} {...rest} />}

            {tipo === 'checkbox' && <Checkbox id={id} name={name} texto={label} marcado={marcado} onChange={onChange} {...rest} />}

            {tipo === 'radio' && (
                <div className={`d-flex ${direccion === 'columna' ? 'flex-column' : 'flex-wrap column-gap-4'}`} role="radiogroup" aria-label={label}>
                    {opciones.map((opcion) => {
                        const v = typeof opcion === 'object' ? opcion.valor : opcion;
                        const texto = typeof opcion === 'object' ? opcion.etiqueta : opcion;
                        return <Radio key={v} id={`${id}-${v}`} name={name} valor={v} texto={texto}
                            marcado={onChange ? valor === v : (valorInicial ?? valor) === v}
                            onChange={onChange} {...rest} />;
                    })}
                </div>
            )}

            {!['select', 'textarea', 'checkbox', 'radio'].includes(tipo) && (
                <Input id={id} name={name} tipo={tipo} placeholder={placeholder} invalido={!!error} {...limites} {...valorProps} {...rest} />
            )}

            {error && <div className='invalid-feedback d-block'>{error}</div>}
            {ayuda && <div className="form-text">{ayuda}</div>}
        </div>
    );
}
