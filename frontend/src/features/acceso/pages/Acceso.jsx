import { RUTAS } from "../../../app/router/rutas";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { Button, Field } from "../../../shared/components/public/PublicWidgets";
export function Auth() {
  const [error, setError] = useState("");
  const { ingresar } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <div className="pv-auth">
      <form
        className="pv-box"
        onSubmit={async (e) => {
          e.preventDefault();
          const datos = new FormData(e.currentTarget);
          try { await ingresar(datos.get("email"), datos.get("password")); navigate(location.state?.desde || RUTAS.cuenta, { replace: true }); } catch (err) { setError(err.message); }
        }}
      >
        <h2>Iniciar sesión</h2>
        {error && (
          <div className="pv-error" role="alert">
            {error}
          </div>
        )}
        {/* Mismas clases que <Field> (pv-field) para que se vea igual que "Crear cuenta";
            no se usa <Field> porque no admite `name`, necesario para leer el FormData. */}
        <label className="pv-field">Email <input name="email" type="email" autoComplete="email" required /></label>
        <label className="pv-field">Contraseña <input name="password" type="password" autoComplete="current-password" required /></label>
        <p className="pv-hint">Acceso de prueba: demo@libreria.test / demo1234</p>
        <p className="pv-auth-link">
          <Link to={RUTAS.recuperar}>¿Olvidaste tu contraseña?</Link>
        </p>
        <Button>Ingresar</Button>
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
