import { useCallback } from 'react'
import { useAsync } from '../../../shared/hooks/useAsync'
import { useVersionLibros, useVersionMovimientos, useVersionPromociones } from '../../../shared/api/repositorios'
import { obtenerCatalogo } from '../api/catalogoApi'

export function useCatalogo() {
  const libros = useVersionLibros()
  const movimientos = useVersionMovimientos()
  const promociones = useVersionPromociones()
  const cargar = useCallback(() => { void libros; void movimientos; void promociones; return obtenerCatalogo() }, [libros, movimientos, promociones])
  return useAsync(cargar)
}
