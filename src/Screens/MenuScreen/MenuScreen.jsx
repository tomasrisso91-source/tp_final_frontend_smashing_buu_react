import { Link, useSearchParams } from 'react-router'
import CategoryFilter from '../../Components/CategoryFilter/CategoryFilter'
import EmptyMessage from '../../Components/EmptyMessage/EmptyMessage'
import Hero from '../../Components/Hero/Hero'
import ProductList from '../../Components/ProductList/ProductList'
import SearchBar from '../../Components/SearchBar/SearchBar'
import { categorias, productos } from '../../data/productos'
import { filtrarProductos } from '../../utils/filtrarProductos'
import './MenuScreen.css'

// Página principal: filtra los productos según la dirección y los muestra.
function MenuScreen() {
  // Los filtros viven en la dirección: /?categoria=bebidas&buscar=coca
  const [searchParams, setSearchParams] = useSearchParams()

  // get devuelve null si el parámetro no está: en ese caso se usa ''.
  const categoria = searchParams.get('categoria') ?? ''
  const buscar = searchParams.get('buscar') ?? ''
  const productosFiltrados = filtrarProductos(productos, categoria, buscar)

  function cambiarFiltro(nombre, valor) {
    // Copia los parámetros para cambiar uno sin perder el otro.
    const nuevosParametros = new URLSearchParams(searchParams)

    if (valor === '') {
      nuevosParametros.delete(nombre)
    } else {
      nuevosParametros.set(nombre, valor)
    }

    // replace evita que cada letra o categoría sume un paso al botón Atrás:
    // al tocarlo se vuelve a la página anterior, no al filtro anterior.
    setSearchParams(nuevosParametros, { replace: true })
  }

  return (
    <main className="menu-screen">
      <Hero />
      <h2 className="menu-screen-titulo">Menú</h2>
      <div className="menu-screen-filtros">
        <SearchBar valor={buscar} onCambiar={(texto) => cambiarFiltro('buscar', texto)} />
        <CategoryFilter
          categorias={categorias}
          seleccionada={categoria}
          onCambiar={(id) => cambiarFiltro('categoria', id)}
        />
      </div>
      {productosFiltrados.length === 0 ? (
        <div className="menu-screen-vacio">
          <EmptyMessage texto="No encontramos productos con ese filtro." />
          <Link to="/">Ver todo el menú</Link>
        </div>
      ) : (
        <ProductList productos={productosFiltrados} />
      )}
    </main>
  )
}

export default MenuScreen
