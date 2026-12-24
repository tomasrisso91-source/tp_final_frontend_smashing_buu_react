import { useSearchParams } from 'react-router'
import EmptyMessage from '../../Components/EmptyMessage/EmptyMessage'
import Hero from '../../Components/Hero/Hero'
import MenuSection from '../../Components/MenuSection/MenuSection'
import SearchBar from '../../Components/SearchBar/SearchBar'
import { categorias, productos } from '../../data/productos'
import useScrollToMenu from '../../hooks/useScrollToMenu'
import useScrollToTop from '../../hooks/useScrollToTop'
import { filtrarProductos } from '../../utils/filtrarProductos'
import './MenuScreen.css'

// Página principal: filtra los productos según la dirección y los muestra.
function MenuScreen() {
  // Los filtros viven en la dirección: /?categoria=bebidas&buscar=coca
  const [searchParams, setSearchParams] = useSearchParams()
  useScrollToTop()

  // get devuelve null si el parámetro no está: en ese caso se usa ''.
  const categoria = searchParams.get('categoria') ?? ''
  const buscar = searchParams.get('buscar') ?? ''
  const menuRef = useScrollToMenu()
  const productosFiltrados = filtrarProductos(productos, categoria, buscar)

  function cambiarBusqueda(texto) {
    // Copia los parámetros para cambiar la búsqueda sin perder la categoría.
    const nuevosParametros = new URLSearchParams(searchParams)

    if (texto === '') {
      nuevosParametros.delete('buscar')
    } else {
      nuevosParametros.set('buscar', texto)
    }

    // replace evita que cada letra sume un paso al botón Atrás.
    setSearchParams(nuevosParametros, { replace: true })
  }

  // Una sección por categoría. Las que quedaron sin productos no se muestran.
  const secciones = []

  for (const { id, nombre } of categorias) {
    const productosDeCategoria = productosFiltrados.filter(
      (producto) => producto.categoriaId === id,
    )

    if (productosDeCategoria.length > 0) {
      secciones.push(
        <MenuSection key={id} nombre={nombre} productos={productosDeCategoria} />,
      )
    }
  }

  return (
    <main>
      <Hero />
      {/* id="menu" es el destino del botón "Elegí tu burger" de la portada. */}
      <div className="menu-screen-encabezado" id="menu" ref={menuRef}>
        <h2 className="menu-screen-titulo">Nuestro menú</h2>
        <SearchBar valor={buscar} onCambiar={cambiarBusqueda} />
      </div>
      {secciones.length === 0 ? (
        <EmptyMessage
          texto="No encontramos productos con ese filtro."
          textoEnlace="Ver todo el menú"
        />
      ) : (
        secciones
      )}
    </main>
  )
}

export default MenuScreen
