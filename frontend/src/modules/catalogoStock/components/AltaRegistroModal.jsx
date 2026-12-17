import { useState } from "react"
import Button from "../../../shared/components/atoms/button/Button"
import FormField from "../../../shared/components/molecules/formField/FormField"
import Modal from "../../../shared/components/molecules/modal/Modal"
import { crearRegistroCatalogo } from "../services/librosService"
import { REGISTROS } from "../utils/catalogos"

// Ventana para dar de alta un autor, una editorial o una categoria sin salir del formulario del libro.
// - tipo: 'autores' | 'editoriales' | 'categorias'.
// - onCreado(registro): se llama al guardar bien, con el registro nuevo ({ id, nombre }). Quien lo usa lo elige en el select y cierra.
// - onCerrar(): se llama al cancelar o cerrar la ventana.
// Quien lo usa lo dibuja solo cuando hace falta, asi siempre arranca con el campo vacio.
// Tiene su propio <form>: hay que dibujarlo FUERA del formulario del libro (no puede haber formularios anidados).
export default function AltaRegistroModal ({ tipo, onCreado, onCerrar }) {
    const { singular } = REGISTROS[tipo];
    const [nombre, setNombre] = useState('');
    const [error, setError] = useState('');
    const [enviando, setEnviando] = useState(false);

    const guardar = async (evento) => {
        evento.preventDefault();
        setEnviando(true);
        try {
            onCreado(await crearRegistroCatalogo(tipo, nombre));
        } catch (e) {
            setError(e.errores?.nombre ?? e.message);
            setEnviando(false);
        }
    };

    return (
        <Modal titulo={`Nuevo ${singular}`} onCerrar={onCerrar}>
            <form onSubmit={guardar} noValidate>
                <FormField id="alta-registro-nombre" name="nombre" label="Nombre" tipo="text" maxLength={80} autoFocus
                    valor={nombre} onChange={(e) => { setNombre(e.target.value); setError(''); }} error={error} />
                <div className="d-flex flex-wrap gap-2">
                    <Button type="submit" disabled={enviando}>Guardar {singular}</Button>
                    <Button variante="light" onClick={onCerrar}>Cancelar</Button>
                </div>
            </form>
        </Modal>
    )
}
