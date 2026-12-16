import { obtenerAutores, obtenerCategorias, obtenerEditoriales } from '../../../shared/api/catalogoLibros'
import { repoPromociones } from '../../../shared/api/repositorios'
import { calcularPrecioFinal } from '../../Promociones/utils/precioPromocion'
import { obtenerLibrosConStock } from '../../../shared/api/librosConStock'

export async function obtenerCatalogo() {
  const [libros, autores, categorias, editoriales, promociones] = await Promise.all([obtenerLibrosConStock(), obtenerAutores(), obtenerCategorias(), obtenerEditoriales(), repoPromociones.listar()])
  const fecha = new Date()
  const hoy = [fecha.getFullYear(), String(fecha.getMonth() + 1).padStart(2, '0'), String(fecha.getDate()).padStart(2, '0')].join('-')
  return libros.filter(l => l.estado === 'publicado').map(l => {
    const aplicables = promociones.filter(p => p.estado === 'activa' && p.fechaInicio <= hoy && p.fechaFin >= hoy && !p.codigoCupon && (p.alcance === 'todo_el_catalogo' || (p.alcance === 'categoria' && p.categoriaId === l.categoriaId) || (p.alcance === 'libros_seleccionados' && p.libroIds.includes(l.id))))
    const precioActual = Math.min(l.precio, ...aplicables.map(p => calcularPrecioFinal(l.precio, p.tipo, p.valor)))
    return { ...l, precioActual,
    autor: autores.find(a => a.id === l.autorId)?.nombre || 'Autor desconocido',
    categoria: categorias.find(c => c.id === l.categoriaId)?.nombre || '',
    editorial: editoriales.find(e => e.id === l.editorialId)?.nombre || '',
  } })
}
