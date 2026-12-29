import { useContext } from 'react'
import AddToCartButton from '../../Components/AddToCartButton/AddToCartButton'
import BackLink from '../../Components/BackLink/BackLink'
import CategoryTag from '../../Components/CategoryTag/CategoryTag'
import ErrorMessage from '../../Components/ErrorMessage/ErrorMessage'
import PattyInfo from '../../Components/PattyInfo/PattyInfo'
import { ProductDetailContext } from '../../Context/ProductDetailContext'
import useScrollToTop from '../../hooks/useScrollToTop'
import { formatearPrecio } from '../../utils/formatearPrecio'
import './ProductDetailScreen.css'

// Página de un producto. No recibe props: lee el producto del contexto.
function ProductDetailScreen() {
  // Los hooks van siempre arriba, antes de cualquier return.
  const { producto } = useContext(ProductDetailContext)
  useScrollToTop()

  if (!producto) {
    return (
      <main>
        <ErrorMessage
          titulo="Producto no encontrado"
          texto="Ese producto no está en nuestro menú."
        />
      </main>
    )
  }

  return (
    <main>
      <BackLink />
      <article className="product-detail-contenido">
        <img
          className="product-detail-foto"
          src={producto.imagen}
          alt={producto.nombre}
        />
        <div className="product-detail-datos">
          <CategoryTag categoriaId={producto.categoriaId} />
          <h1 className="product-detail-nombre">{producto.nombre}</h1>
          {/* Papas y bebidas no tienen medallones: no se dibuja nada. */}
          {producto.medallones && <PattyInfo medallones={producto.medallones} conPapas />}
          <p className="product-detail-descripcion">{producto.descripcion}</p>
          <p className="product-detail-precio">{formatearPrecio(producto.precio)}</p>
          <AddToCartButton producto={producto} />
        </div>
      </article>
    </main>
  )
}

export default ProductDetailScreen
