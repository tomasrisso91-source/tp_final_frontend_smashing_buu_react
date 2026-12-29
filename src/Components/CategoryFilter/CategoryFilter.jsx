import { Link, useLocation, useSearchParams } from 'react-router'
import { categorias } from '../../data/productos'
import './CategoryFilter.css'

// Pestañas con las categorías, siempre a la vista. No guarda cuál está elegida: la lee de la dirección.
function CategoryFilter() {
  const [searchParams] = useSearchParams()
  const { pathname } = useLocation()
  const estaEnElMenu = pathname === '/'
  const elegida = searchParams.get('categoria') ?? ''

  // 'Todo' no es una categoría real: su id vacío significa "sin filtro".
  const opciones = [{ id: '', nombre: 'Todo' }, ...categorias]
  const enlaces = []

  for (const { id, nombre, tamano } of opciones) {
    // Copia los parámetros para cambiar la categoría sin perder la búsqueda.
    const parametros = new URLSearchParams(searchParams)

    if (id === '') {
      parametros.delete('categoria')
    } else {
      parametros.set('categoria', id)
    }

    enlaces.push(
      <Link
        className="category-filter-enlace"
        key={id}
        to={`/?${parametros}`}
        // Dentro del menú reemplaza la dirección: Atrás vuelve a la página
        // anterior y no al filtro anterior.
        replace={estaEnElMenu}
        // Aviso para useScrollToMenu: hay que bajar hasta el menú.
        state={{ irAlMenu: true }}
        aria-current={estaEnElMenu && id === elegida ? 'page' : undefined}
      >
        {/* Nombres cortos, para que entren todas: "Simple" en lugar de "Fase 1". */}
        {tamano ?? nombre}
      </Link>,
    )
  }

  return (
    <nav className="category-filter" aria-label="Categorías">
      {enlaces}
    </nav>
  )
}

export default CategoryFilter
