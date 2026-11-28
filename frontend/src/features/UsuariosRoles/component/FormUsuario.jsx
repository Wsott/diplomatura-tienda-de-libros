import { useState } from "react"
import { useNavigate } from "react-router"
import Button from "../../../shared/components/atoms/button/Button"
import Checkbox from "../../../shared/components/atoms/checkbox/Checkbox"
import Label from "../../../shared/components/atoms/label/Label"
import Text from "../../../shared/components/atoms/text/Text"
import FormField from "../../../shared/components/molecules/formField/FormField"
import PanelCard from "../../../shared/components/molecules/panelCard/PanelCard"
import Toast from "../../../shared/components/molecules/toast/Toast"
import { RUTAS } from "../../../app/router/rutas"
import { actualizarUsuario, crearUsuario } from "../api/usuariosApi"
import { useUsuario } from "../hooks/useUsuarios"
import { ROLES } from "../utils/roles"

// Valores con los que arranca el formulario de un usuario nuevo (arranca activo)
const VALORES_INICIALES = {
    nombre: '', apellido: '', dni: '', telefono: '', email: '', username: '',
    roles: [], password: '', passwordRepetir: '', activo: true,
};

// Pasa un usuario guardado a los valores del formulario (todo el formulario trabaja con texto).
// La contrasena nunca se carga: queda vacia, y vacia significa "no cambiar".
const valoresDe = (u) => ({
    nombre: u.nombre, apellido: u.apellido, dni: u.dni, telefono: u.telefono, email: u.email, username: u.username,
    roles: u.roles.filter(r => r in ROLES), password: '', passwordRepetir: '', activo: u.activo,
});

// Formulario de usuario interno. Tiene tres modos:
// - sin `id`: usuario nuevo.
// - con `id`: edita ese usuario (carga sus datos primero).
// - con `id` y `soloLectura`: muestra los datos sin poder cambiarlos (ni contrasena).
// Si el usuario no existe lo avisa en vez de mostrar el formulario.
export default function FormUsuario ({ id, soloLectura = false }) {
    const { datos: usuario, cargando, error } = useUsuario(id);
    if (id === undefined) return <Formulario valoresIniciales={VALORES_INICIALES} />;
    if (error) return <Text>Ocurrió un error al cargar el usuario</Text>;
    if (cargando) return <Text>Cargando...</Text>;
    if (!usuario) return <Text>El usuario no existe</Text>;
    return <Formulario id={id} soloLectura={soloLectura} valoresIniciales={valoresDe(usuario)} />;
}

// Campos del formulario. Guarda lo escrito (`valores`, que arranca con `valoresIniciales`).
// Al guardar vuelve al listado y le avisa con un Toast (por el state de la ruta).
function Formulario ({ id, soloLectura = false, valoresIniciales }) {
    const editando = id !== undefined && !soloLectura;
    const [valores, setValores] = useState(valoresIniciales);
    const [errores, setErrores] = useState({}); // un mensaje por campo con problema
    const [enviando, setEnviando] = useState(false);
    const [aviso, setAviso] = useState(null); // { id, mensaje } del Toast de error que se muestra, o null
    const navigate = useNavigate();

    // Guarda el valor de un campo y borra su error
    const poner = (campo, valor) => {
        setValores(anteriores => ({ ...anteriores, [campo]: valor }));
        setErrores(anteriores => ({ ...anteriores, [campo]: undefined }));
    };
    // Devuelve un manejador de onChange que guarda lo escrito en `campo`
    const cambiar = (campo) => (evento) => poner(campo, evento.target.value);

    // Agrega el rol si no estaba elegido, o lo quita si estaba
    const alternarRol = (rol) => poner('roles', valores.roles.includes(rol) ? valores.roles.filter(r => r !== rol) : [...valores.roles, rol]);

    const enviar = async (evento) => {
        evento.preventDefault();
        setEnviando(true);
        try {
            const usuario = id === undefined ? await crearUsuario(valores) : await actualizarUsuario(id, valores);
            const mensaje = `Usuario ${usuario.nombre} ${usuario.apellido} ${id === undefined ? 'creado' : 'actualizado'}`;
            navigate(RUTAS.panelAdminRoles, { state: { aviso: mensaje } });
        } catch (error) {
            setErrores(error.errores ?? {}); // si el error no es de validacion no hay campo que marcar
            setAviso({ id: Date.now(), mensaje: error.message });
            setEnviando(false);
        }
    };

    // Props que comparten casi todos los campos
    const campo = (nombre) => ({ name: nombre, valor: valores[nombre], onChange: cambiar(nombre), error: errores[nombre], disabled: soloLectura, clase: 'mb-0' });

    return (
        <PanelCard titulo={soloLectura ? 'Datos del usuario' : editando ? 'Editar datos del usuario' : 'Datos del nuevo usuario'}>
            <form onSubmit={enviar} noValidate>
                <div className="row g-3">
                    <div className="col-12 col-md-6"><FormField id="usr-nombre" label="Nombre" {...campo('nombre')} /></div>
                    <div className="col-12 col-md-6"><FormField id="usr-apellido" label="Apellido" {...campo('apellido')} /></div>

                    <div className="col-12 col-md-6">
                        <FormField id="usr-dni" label="DNI" placeholder="Sin puntos" inputMode="numeric" {...campo('dni')} />
                    </div>
                    <div className="col-12 col-md-6">
                        <FormField id="usr-telefono" label="Teléfono (opcional)" tipo="tel" {...campo('telefono')} />
                    </div>

                    <div className="col-12 col-md-6"><FormField id="usr-email" label="Email" tipo="email" {...campo('email')} /></div>
                    <div className="col-12 col-md-6">
                        <FormField id="usr-username" label="Nombre de usuario" autoComplete="off" {...campo('username')} />
                    </div>

                    {/* Un usuario puede tener mas de un rol: una casilla por rol */}
                    <div className="col-12">
                        <fieldset>
                            <Label>Roles</Label>
                            <div className="d-flex flex-wrap column-gap-4">
                                {Object.entries(ROLES).map(([clave, rol]) => (
                                    <Checkbox key={clave} id={`usr-rol-${clave}`} texto={rol.texto}
                                        marcado={valores.roles.includes(clave)} onChange={() => alternarRol(clave)} disabled={soloLectura} />
                                ))}
                            </div>
                            {errores.roles && <div className="invalid-feedback d-block">{errores.roles}</div>}
                        </fieldset>
                    </div>

                    {/* La contrasena no se muestra ni se pide en modo solo lectura */}
                    {!soloLectura && (
                        <>
                            <div className="col-12 col-md-6">
                                <FormField id="usr-password" label={editando ? 'Contraseña nueva (opcional)' : 'Contraseña'} tipo="password" autoComplete="new-password"
                                    ayuda={editando ? 'Dejala vacía para mantener la actual.' : 'Mínimo 6 caracteres.'} {...campo('password')} />
                            </div>
                            <div className="col-12 col-md-6">
                                <FormField id="usr-password-repetir" label="Repetir contraseña" tipo="password" autoComplete="new-password" {...campo('passwordRepetir')} />
                            </div>
                        </>
                    )}

                    <div className="col-12">
                        <FormField id="usr-activo" name="activo" label="Usuario activo" tipo="checkbox" clase="mb-0" disabled={soloLectura}
                            marcado={valores.activo} onChange={(evento) => poner('activo', evento.target.checked)}
                            ayuda="Un usuario inactivo no puede ingresar al panel." />
                    </div>

                    <div className="col-12 col-sm-6 col-lg-3">
                        {soloLectura
                            ? <Button url={`${RUTAS.panelAdminRolesEditar}/${id}`} anchoCompleto>Editar</Button>
                            : <Button type="submit" anchoCompleto disabled={enviando}>{id === undefined ? 'Guardar usuario' : 'Guardar cambios'}</Button>}
                    </div>
                    <div className="col-12 col-sm-6 col-lg-3">
                        <Button variante="light" anchoCompleto onClick={() => navigate(RUTAS.panelAdminRoles)}>{soloLectura ? 'Volver' : 'Cancelar'}</Button>
                    </div>
                </div>
            </form>

            {aviso && <Toast key={aviso.id} tipo="error" mensaje={aviso.mensaje} onCerrar={() => setAviso(null)} />}
        </PanelCard>
    )
}
