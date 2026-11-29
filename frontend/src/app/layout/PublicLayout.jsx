import { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router";
import { useCarrito } from "../../features/Carrito/useCarrito";
import { Brand, Lines } from "../../shared/components/public/PublicVisual";
import { MENU_PUBLICO as menu, RUTAS } from "../router/rutas";
import "../../pages/public/PublicInicio.css";
import "../../pages/public/PublicVistas.css";

export default function PublicLayout() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { cantidad: carrito } = useCarrito();
  const navigate = useNavigate();
  return <div className="public-home">
      <div className="public-announcement">
        Retirá en el local o recibí tu pedido en casa
      </div>
      <header className="public-header">
        <div className="public-container">
          <div className="public-header-main">
            <Brand />
            <form className="public-search" onSubmit={(event) => { event.preventDefault(); const q = new FormData(event.currentTarget).get("q").trim(); navigate(q ? `${RUTAS.catalogo}?${new URLSearchParams({ q })}` : RUTAS.catalogo); }}>
              <input
                name="q"
                aria-label="Buscar libros"
                placeholder="Buscar por título, autor o ISBN"
              />
              <button className="public-button">Buscar</button>
            </form>
            <Link className="public-cart" to={RUTAS.carrito}>
              Carrito ({carrito})
            </Link>
            <Link
              className="public-button public-button-outline public-login"
              to={RUTAS.ingresar}
            >
              Ingresar
            </Link>
            <button
              className="public-menu-toggle"
              aria-label="Abrir menú"
              aria-expanded={menuAbierto}
              onClick={() => setMenuAbierto(!menuAbierto)}
            >
              ☰
            </button>
          </div>
          <nav
            className={`public-nav ${menuAbierto ? "is-open" : ""}`}
            aria-label="Navegación principal"
          >
            {menu.map(([texto, url]) => (
              <Link key={url} to={url}>
                {texto}
              </Link>
            ))}
            <Link className="public-mobile-login" to={RUTAS.ingresar}>
              Ingresar
            </Link>
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="public-footer">
        <div className="public-container public-footer-grid">
          <div>
            <Brand />
            <Lines />
          </div>
          <div>
            <strong>Tienda</strong>
            {menu.map(([texto, url]) => (
              <Link key={url} to={url}>
                {texto}
              </Link>
            ))}
          </div>
          <div>
            <strong>Ayuda</strong>
            <Link to={RUTAS.ayuda}>Envíos y retiro</Link>
            <Link to={RUTAS.ayuda}>Cambios y devoluciones</Link>
            <Link to={RUTAS.contacto}>Preguntas frecuentes</Link>
          </div>
          <div>
            <strong>Contacto</strong>
            <span>[DIRECCIÓN DEL LOCAL]</span>
            <span>[TELÉFONO]</span>
            <span>[HORARIO DE ATENCIÓN]</span>
          </div>
        </div>
      </footer>
    </div>;
}
