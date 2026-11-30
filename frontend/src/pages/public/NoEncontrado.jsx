import { RUTAS } from "../../app/router/rutas";
import { useNavigate } from "react-router";
import { Button } from "../../shared/components/public/PublicWidgets";

export default function NoEncontrado() {
  const navigate = useNavigate();

  return (
    <div className="public-container pv-page">
      <div className="pv-404">
        <div className="pv-empty-icon">?</div>
        <h1>No encontramos la página que buscabas</h1>
        <p>
          Puede que el enlace haya cambiado o que el libro ya no esté
          disponible.
        </p>
        <form
          className="public-search"
          onSubmit={(event) => {
            event.preventDefault();
            const q = new FormData(event.currentTarget).get("q").trim();
            navigate(
              q
                ? `${RUTAS.catalogo}?${new URLSearchParams({ q })}`
                : RUTAS.catalogo
            );
          }}
        >
          <input
            name="q"
            aria-label="Buscar libros"
            placeholder="Título, autor o ISBN"
          />
          <Button type="submit">Buscar</Button>
        </form>
        <Button href={RUTAS.catalogo} secondary>
          Ver el catálogo
        </Button>
      </div>
    </div>
  );
}
