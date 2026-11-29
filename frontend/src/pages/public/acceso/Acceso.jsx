import { RUTAS } from "../../../app/router/rutas";
import { useState } from "react";
import { Link } from "react-router";
import { Button, Field } from "../../../shared/components/public/PublicWidgets";
export function Auth() {
  const [error, setError] = useState(false);
  return (
    <div className="pv-auth">
      <form
        className="pv-box"
        onSubmit={(e) => {
          e.preventDefault();
          setError(true);
        }}
      >
        <h2>Iniciar sesión</h2>
        {error && (
          <div className="pv-error" role="alert">
            Demostración: el inicio de sesión todavía no está disponible.
          </div>
        )}
        <Field label="Email" type="email" placeholder="tu@email.com" required />
        <Field label="Contraseña" type="password" required />
        <label>
          <input type="checkbox" /> Recordarme
        </label>
        <p>
          <Link to={RUTAS.recuperar}>¿Olvidaste tu contraseña?</Link>
        </p>
        <Button>Ingresar</Button>
        {/* Acceso directo solo para desarrollo, hasta que exista el login real */}
        <p>
          <Link to={RUTAS.panelInicio}>Dev: Ir al panel de gestión interna</Link>
        </p>
      </form>
      <form className="pv-box" onSubmit={(e) => e.preventDefault()}>
        <h2>Crear cuenta</h2>
        <div className="pv-row">
          <Field label="Nombre" required />
          <Field label="Apellido" required />
        </div>
        <Field label="Email" type="email" required />
        <Field label="Contraseña" type="password" required />
        <Field label="Repetí contraseña" type="password" required />
        <label>
          <input type="checkbox" required /> Acepto los términos y condiciones
        </label>
        <Button secondary disabled>Registro no disponible</Button>
      </form>
    </div>
  );
}
export function Recuperar() {
  const [enviado, setEnviado] = useState(false);
  return (
    <div className="pv-auth pv-recovery">
      <form
        className="pv-box"
        onSubmit={(e) => {
          e.preventDefault();
          setEnviado(true);
        }}
      >
        <h2>{enviado ? "Revisá tu correo" : "Recuperar contraseña"}</h2>
        <p>
          {enviado
            ? "Demostración: no se envió ningún correo."
            : "Ingresá el email de tu cuenta y te enviaremos un enlace para crear una nueva contraseña."}
        </p>
        {!enviado && (
          <>
            <Field label="Email" type="email" required />
            <Button>Enviar enlace</Button>
          </>
        )}
        <p>
          <Link to={RUTAS.ingresar}>Volver a ingresar</Link>
        </p>
      </form>
    </div>
  );
}
