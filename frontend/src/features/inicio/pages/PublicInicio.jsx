import { RUTAS } from "../../../app/router/rutas";
import { Link } from "react-router";
import { BookCard, Lines, Placeholder } from "../../../shared/components/public/PublicVisual";
import { CATEGORIAS } from "../../../shared/components/public/datosPublicos";

export default function PublicInicio() {
  const categorias = CATEGORIAS;
  return <>
            <section className="public-container public-hero">
              <div>
                <h1>Encontrá tu próximo libro</h1>
                <Lines />
                <div className="public-actions">
                  <Link className="public-button" to={RUTAS.catalogo}>
                    Ver catálogo
                  </Link>
                  <Link
                    className="public-button public-button-outline"
                    to={RUTAS.novedades}
                  >
                    Ver novedades
                  </Link>
                </div>
                <div className="public-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <Placeholder
                label="Banner / carrusel destacado"
                className="public-hero-image"
              />
            </section>
            <section className="public-section public-shaded">
              <div className="public-container">
                <h2>Comprá online o retirá en el local</h2>
                <div className="public-steps">
                  {[
                    "Elegí tus libros",
                    "Pagá online o reservá",
                    "Retirá o recibí en casa",
                  ].map((paso, i) => (
                    <article className="public-step" key={paso}>
                      <span className="public-step-number">{i + 1}</span>
                      <h3>{paso}</h3>
                      <Lines />
                    </article>
                  ))}
                </div>
              </div>
            </section>
            <section className="public-section">
              <div className="public-container">
                <div className="public-section-heading">
                  <h2>Explorá por categoría</h2>
                  <Link to={RUTAS.catalogo}>Ver todas</Link>
                </div>
                <div className="public-categories">
                  {categorias.map((categoria) => (
                    <Link
                      className="public-category"
                      to={`${RUTAS.catalogo}?categoria=${encodeURIComponent(categoria)}`}
                      key={categoria}
                    >
                      <Placeholder label="Imagen" />
                      <div>
                        <strong>{categoria}</strong>
                        <span className="public-muted">[N] libros</span>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="public-center">
                  <Link className="public-all-categories" to={RUTAS.catalogo}>
                    Ver todas las categorías →
                  </Link>
                </div>
              </div>
            </section>
            <section className="public-section public-shaded">
              <div className="public-container">
                <div className="public-section-heading">
                  <h2>Más vendidos</h2>
                  <Link to={RUTAS.catalogo}>Ver todos</Link>
                </div>
                <div className="public-books">
                  {Array.from({ length: 4 }, (_, i) => (
                    <BookCard key={i} oferta={i === 1} />
                  ))}
                </div>
              </div>
            </section>
            <section className="public-section">
              <div className="public-container public-promos">
                {[
                  ["Ofertas", RUTAS.ofertas, "ofertas de la semana"],
                  ["Preventas", RUTAS.preventa, "preventas"],
                ].map(([titulo, url, label]) => (
                  <article className="public-promo" key={titulo}>
                    <Placeholder label={`Banner: ${label}`} />
                    <h2>{titulo}</h2>
                    <Lines />
                    <Link className="public-button" to={url}>
                      Ver {titulo.toLowerCase()}
                    </Link>
                  </article>
                ))}
              </div>
            </section>
            <section className="public-section public-shaded">
              <div className="public-container">
                <div className="public-section-heading">
                  <h2>Preventa: reservá tu ejemplar</h2>
                  <Link to={RUTAS.preventa}>Ver todas</Link>
                </div>
                <div className="public-books">
                  {Array.from({ length: 4 }, (_, i) => (
                    <BookCard key={i} preventa />
                  ))}
                </div>
              </div>
            </section>
  </>;
}
