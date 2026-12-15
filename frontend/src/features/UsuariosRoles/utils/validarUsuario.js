// Revisa los datos del formulario de usuario.
// Recibe { username, password, passwordRepetir, roles, email, telefono, nombre, apellido, dni }, y:
// - otros: los demas usuarios ({ username, email, dni }), para que no se repitan.
// - esNuevo: true al crear (la contrasena es obligatoria); false al editar (vacia = no se cambia).
// Devuelve un objeto con un mensaje por cada campo con problema (la clave es el nombre del campo);
// si esta vacio, los datos son validos.
export function validarUsuario (datos, otros = [], esNuevo = true) {
    const errores = {};
    const username = datos.username.trim();
    const email = datos.email.trim();
    const dni = datos.dni.trim();
    const telefono = datos.telefono.trim();
    const mismo = (a, b) => a && b && a.toLowerCase() === b.toLowerCase();

    if (!datos.nombre.trim()) errores.nombre = 'Ingresá el nombre';
    if (!datos.apellido.trim()) errores.apellido = 'Ingresá el apellido';

    if (!username) {
        errores.username = 'Ingresá un nombre de usuario';
    } else if (!/^[a-z0-9._-]{3,30}$/i.test(username)) {
        errores.username = 'Usá de 3 a 30 letras, números, punto, guion o guion bajo';
    } else if (otros.some(o => mismo(o.username, username))) {
        errores.username = 'Ese nombre de usuario ya existe';
    }

    if (!email) {
        errores.email = 'Ingresá el email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errores.email = 'El email no es válido';
    } else if (otros.some(o => mismo(o.email, email))) {
        errores.email = 'Ese email ya está en uso';
    }

    if (telefono && !/^[0-9+\-\s()]{6,20}$/.test(telefono)) errores.telefono = 'El teléfono no es válido';

    if (!dni) {
        errores.dni = 'Ingresá el DNI';
    } else if (!/^\d{7,8}$/.test(dni)) {
        errores.dni = 'El DNI debe tener 7 u 8 números, sin puntos';
    } else if (otros.some(o => o.dni && o.dni === dni)) {
        errores.dni = 'Ese DNI ya está registrado';
    }

    if (datos.roles.length === 0) errores.roles = 'Elegí al menos un rol';

    // La contrasena es obligatoria al crear; al editar solo se revisa si se escribio algo
    if (esNuevo || datos.password) {
        if (!datos.password) {
            errores.password = 'Ingresá una contraseña';
        } else if (datos.password.length < 6) {
            errores.password = 'La contraseña debe tener al menos 6 caracteres';
        } else if (datos.password !== datos.passwordRepetir) {
            errores.passwordRepetir = 'Las contraseñas no coinciden';
        }
    }

    return errores;
}
