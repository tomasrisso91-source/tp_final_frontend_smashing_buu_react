import { Link, useLocation, useSearchParams } from 'react-router'
import { categorias } from '../../data/productos'
import KiAura from '../KiAura/KiAura'
import './CategoryFilter.css'

// Enlaces a cada categoría. No guarda cuál está elegida: la lee de la dirección.
function CategoryFilter() {
  const [searchParams] = useSearchParams()
  const { pathname } = useLocation()
  const estaEnElMenu = pathname === '/'
  const elegida = searchParams.get('categoria') ?? ''

  // 'Menú' no es una categoría real: su id vacío significa "sin filtro".
  const opciones = [{ id: '', nombre: 'Menú' }, ...categorias]
  const enlaces = []

  for (const { id, nombre, fase, tamano } of opciones) {
    // Copia los parámetros para cambiar la categoría sin perder la búsqueda.
    const parametros = new URLSearchParams(searchParams)

    if (id === '') {
      parametros.delete('categoria')
    } else {
      parametros.set('categoria', id)
    }

    enlaces.push(
      <Link
        className={
          fase ? 'category-filter-enlace category-filter-fase' : 'category-filter-enlace'
        }
        key={id}
        to={`/?${parametros}`}
        // Dentro del menú reemplaza la dirección: Atrás vuelve a la página
        // anterior y no al filtro anterior.
        replace={estaEnElMenu}
        // Aviso para useScrollToMenu: hay que bajar hasta el menú.
        state={{ irAlMenu: true }}
        aria-current={estaEnElMenu && id === elegida ? 'page' : undefined}
      >
        {/* Papas y bebidas no tienen fase: no llevan aura. */}
        {fase && <KiAura fase={fase} />}
        {/* El espacio evita que el lector de pantalla lea "SimpleFase 1". */}
        {tamano && <span className="category-filter-tamano">{tamano} </span>}
        {nombre}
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
