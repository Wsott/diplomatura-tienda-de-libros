import { useState } from 'react'
import './PublicInicio.css'

const categorias = ['Novela', 'Ciencia ficción', 'Infantil y juvenil', 'Historia', 'Técnicos y universitarios', 'Poesía', 'Cómics y manga', 'Autoayuda']
const menu = [['Catálogo', '/catalogo'], ['Novedades', '/novedades'], ['Preventa', '/preventa'], ['Ofertas', '/ofertas']]

export function Placeholder({ label, className = '' }) {
  return <div className={`public-placeholder ${className}`} aria-hidden="true">{label && <span>{label}</span>}</div>
}

export function Lines() {
  return <div className="public-lines" aria-hidden="true"><span /><span /></div>
}

function Brand() {
  return <a className="public-brand" href="/"><Placeholder className="public-brand-icon" /><strong>Librería [NOMBRE]</strong></a>
}

export function BookCard({ preventa, oferta, onAdd }) {
  return <article className="public-book">
    <div className="public-book-cover"><Placeholder />{(preventa || oferta) && <span className="public-badge">{preventa ? 'Preventa' : 'Oferta'}</span>}</div>
    <a href="/libro/1"><strong>Título del libro</strong></a><span className="public-muted">Autor/a</span>
    <div className="public-price">$ ── {oferta && <del>$ ──</del>}</div>
    <button className={preventa ? 'public-button public-button-outline' : 'public-button'} onClick={onAdd}>{preventa ? 'Reservar' : 'Agregar al carrito'}</button>
  </article>
}

export default function PublicInicio({ children }) {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [carrito, setCarrito] = useState(() => Number(localStorage.getItem('carrito') || 0))
  const agregar = () => setCarrito(actual => { localStorage.setItem('carrito', actual + 1); return actual + 1 })
  return <div className="public-home">
    <div className="public-announcement">Retirá en el local o recibí tu pedido en casa</div>
    <header className="public-header"><div className="public-container">
      <div className="public-header-main"><Brand />
        <form className="public-search" action="/catalogo"><input name="q" aria-label="Buscar libros" placeholder="Buscar por título, autor o ISBN" /><button className="public-button">Buscar</button></form>
        <a className="public-cart" href="/carrito">Carrito ({carrito})</a>
        <a className="public-button public-button-outline public-login" href="/ingresar">Ingresar</a>
        <button className="public-menu-toggle" aria-label="Abrir menú" aria-expanded={menuAbierto} onClick={() => setMenuAbierto(!menuAbierto)}>☰</button>
      </div>
      <nav className={`public-nav ${menuAbierto ? 'is-open' : ''}`} aria-label="Navegación principal">{menu.map(([texto, url]) => <a key={url} href={url}>{texto}</a>)}<a className="public-mobile-login" href="/ingresar">Ingresar</a></nav>
    </div></header>
    <main>
      {children || <>
      <section className="public-container public-hero"><div><h1>Encontrá tu próximo libro</h1><Lines /><div className="public-actions"><a className="public-button" href="/catalogo">Ver catálogo</a><a className="public-button public-button-outline" href="/novedades">Ver novedades</a></div><div className="public-dots" aria-hidden="true"><i /><i /><i /></div></div><Placeholder label="Banner / carrusel destacado" className="public-hero-image" /></section>
      <section className="public-section public-shaded"><div className="public-container"><h2>Comprá online o retirá en el local</h2><div className="public-steps">{['Elegí tus libros', 'Pagá online o reservá', 'Retirá o recibí en casa'].map((paso, i) => <article className="public-step" key={paso}><span className="public-step-number">{i + 1}</span><h3>{paso}</h3><Lines /></article>)}</div></div></section>
      <section className="public-section"><div className="public-container"><div className="public-section-heading"><h2>Explorá por categoría</h2><a href="/catalogo">Ver todas</a></div><div className="public-categories">{categorias.map(categoria => <a className="public-category" href={`/catalogo?categoria=${encodeURIComponent(categoria)}`} key={categoria}><Placeholder label="Imagen" /><div><strong>{categoria}</strong><span className="public-muted">[N] libros</span></div></a>)}</div><div className="public-center"><a className="public-all-categories" href="/catalogo">Ver todas las categorías →</a></div></div></section>
      <section className="public-section public-shaded"><div className="public-container"><div className="public-section-heading"><h2>Más vendidos</h2><a href="/catalogo">Ver todos</a></div><div className="public-books">{Array.from({length: 4}, (_, i) => <BookCard key={i} oferta={i === 1} onAdd={agregar} />)}</div></div></section>
      <section className="public-section"><div className="public-container public-promos">{[['Ofertas', 'ofertas', 'ofertas de la semana'], ['Preventas', 'preventa', 'preventas']].map(([titulo, url, label]) => <article className="public-promo" key={titulo}><Placeholder label={`Banner: ${label}`} /><h2>{titulo}</h2><Lines /><a className="public-button" href={`/${url}`}>Ver {titulo.toLowerCase()}</a></article>)}</div></section>
      <section className="public-section public-shaded"><div className="public-container"><div className="public-section-heading"><h2>Preventa: reservá tu ejemplar</h2><a href="/preventa">Ver todas</a></div><div className="public-books">{Array.from({length: 4}, (_, i) => <BookCard key={i} preventa onAdd={agregar} />)}</div></div></section>
      </>}
    </main>
    <footer className="public-footer"><div className="public-container public-footer-grid"><div><Brand /><Lines /></div><div><strong>Tienda</strong>{menu.map(([texto, url]) => <a key={url} href={url}>{texto}</a>)}</div><div><strong>Ayuda</strong><a href="/ayuda">Envíos y retiro</a><a href="/ayuda">Cambios y devoluciones</a><a href="/contacto">Preguntas frecuentes</a></div><div><strong>Contacto</strong><span>[DIRECCIÓN DEL LOCAL]</span><span>[TELÉFONO]</span><span>[HORARIO DE ATENCIÓN]</span></div></div></footer>
  </div>
}
