import { RUTAS } from "../../../app/router/rutas";
import { useState } from "react";
import { useLocation } from "react-router";
import { CATEGORIAS } from "../../../shared/components/public/datosPublicos";
import { Link } from "react-router";
import { Button, Books, Field, Empty } from "../../../shared/components/public/PublicWidgets";
import { Placeholder } from "../../../shared/components/public/PublicVisual";
function Filter() {
  return (
    <form className="pv-filter" onSubmit={(e) => e.preventDefault()}>
      <strong>Categorías</strong>
      {CATEGORIAS.slice(0, 6).map((c) => (
        <label key={c}>
          <input type="checkbox" /> {c}
        </label>
      ))}
      <Link to={RUTAS.catalogo}>Ver más categorías</Link>
      <strong>Rango de precios</strong>
      <div className="pv-row">
        <Field label="Mínimo" placeholder="$ —" />
        <Field label="Máximo" placeholder="$ —" />
      </div>
      <label>
        Autor
        <select>
          <option>Todos los autores</option>
        </select>
      </label>
      <label>
        Editorial
        <select>
          <option>Todas las editoriales</option>
        </select>
      </label>
      <label>
        <input type="checkbox" /> Solo libros en oferta
      </label>
      <label>
        <input type="checkbox" /> Solo con stock disponible
      </label>
      <Button disabled>Aplicar filtros</Button>
      <small>Filtros disponibles al conectar el catálogo.</small>
      <button type="reset" className="public-button public-button-outline">
        Limpiar filtros
      </button>
    </form>
  );
}
export default function Catalogo({ tipo }) {
  const [filtros, setFiltros] = useState(false);
  const q = new URLSearchParams(useLocation().search).get("q");
  return (
    <div className="public-container pv-page">
      <p className="pv-crumb">Inicio / {tipo}</p>
      <h1>
        {q ? `Resultados para «${q}»` : tipo}{" "}
        <small>[N] libros encontrados</small>
      </h1>
      {tipo !== "Catálogo" && tipo !== "Preventa" && (
        <Placeholder
          className="pv-banner"
          label={`Banner: ${tipo.toLowerCase()} de la semana`}
        />
      )}{" "}
      {tipo === "Preventa" && (
        <div className="pv-presale">
          ① Reservá tu ejemplar ② Te avisamos cuando llegue ③ Retirá o recibí en
          casa
        </div>
      )}
      <button
        className="public-button public-button-outline pv-filter-toggle"
        onClick={() => setFiltros(!filtros)}
        aria-expanded={filtros}
      >
        Filtros
      </button>
      <div className="pv-catalog">
        <aside className={filtros ? "pv-filter-open" : ""}>
          <Filter />
        </aside>
        <div>
          <div className="pv-sort">
            <span>{tipo === "Catálogo" ? "Todos los libros" : tipo}</span>
            <label>
              Ordenar por{" "}
              <select>
                <option>Más vendidos</option>
                <option>Más recientes</option>
                <option>Menor precio</option>
              </select>
            </label>
          </div>
          {q ? (
            <Empty
              title="No encontramos libros que coincidan"
              text="Revisá que el título, autor o ISBN estén bien escritos."
              action="Ver todo el catálogo"
              href={RUTAS.catalogo}
            />
          ) : (
            <>
              <Books count={12} tipo={tipo} />
              <div className="pv-pagination">
                ‹ <b>1</b> 2 3 … 8 ›
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
