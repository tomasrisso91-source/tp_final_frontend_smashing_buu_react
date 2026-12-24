import { useSearchParams } from 'react-router'
import CategoryFilter from '../../Components/CategoryFilter/CategoryFilter'
import EmptyMessage from '../../Components/EmptyMessage/EmptyMessage'
import Hero from '../../Components/Hero/Hero'
import MenuSection from '../../Components/MenuSection/MenuSection'
import SearchBar from '../../Components/SearchBar/SearchBar'
import { categorias, productos } from '../../data/productos'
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
      <div className="menu-screen-encabezado">
        <h2 className="menu-screen-titulo">Menú</h2>
        <SearchBar valor={buscar} onCambiar={(texto) => cambiarFiltro('buscar', texto)} />
      </div>
      <CategoryFilter
        categorias={categorias}
        seleccionada={categoria}
        onCambiar={(id) => cambiarFiltro('categoria', id)}
      />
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
