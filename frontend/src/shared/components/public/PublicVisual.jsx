import { RUTAS } from "../../../app/router/rutas";
import { Link } from "react-router";
import { useCarrito } from "../../../features/carrito/hooks/useCarrito";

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

export function BookCard({ preventa, oferta }) {
  const { agregar } = useCarrito();
  return (
    <article className="public-book">
      <div className="public-book-cover">
        <Placeholder />
        {(preventa || oferta) && (
          <span className="public-badge">
            {preventa ? "Preventa" : "Oferta"}
          </span>
        )}
      </div>
      <Link to={RUTAS.libroEjemplo}>
        <strong>Título del libro</strong>
      </Link>
      <span className="public-muted">Autor/a</span>
      <div className="public-price">$ ── {oferta && <del>$ ──</del>}</div>
      <button
        className={
          preventa ? "public-button public-button-outline" : "public-button"
        }
        onClick={() => agregar()}
      >
        {preventa ? "Reservar" : "Agregar al carrito"}
      </button>
    </article>
  );
}

