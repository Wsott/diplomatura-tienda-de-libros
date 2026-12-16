import { RUTAS } from "../../../app/router/rutas";
import { Link } from "react-router";

export function Placeholder({ label, className = "" }) {
  return (
    <div className={`public-placeholder ${className}`} aria-hidden="true">
      {label && <span>{label}</span>}
    </div>
  );
}

export function Lines() {
  return (
    <div className="public-lines" aria-hidden="true">
      <span />
      <span />
    </div>
  );
}

export function Brand() {
  return (
    <Link className="public-brand" to={RUTAS.home}>
      <Placeholder className="public-brand-icon" />
      <strong>Librería [NOMBRE]</strong>
    </Link>
  );
}

