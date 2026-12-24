import { useContext, useEffect } from 'react'
import { Link } from 'react-router'
import ErrorMessage from '../../Components/ErrorMessage/ErrorMessage'
import { ProductDetailContext } from '../../Context/ProductDetailContext'
import { formatearPrecio } from '../../utils/formatearPrecio'
import './ProductDetailScreen.css'

// Página de un producto. No recibe props: lee el producto del contexto.
function ProductDetailScreen() {
  // Los hooks van siempre arriba, antes de cualquier return.
  const { producto } = useContext(ProductDetailContext)

  // Al entrar sube al principio: si no, se conserva el scroll del menú.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  if (!producto) {
    return (
      <main className="product-detail">
        <ErrorMessage
          titulo="Producto no encontrado"
          texto="Ese producto no está en nuestro menú."
        />
      </main>
    )
  }

  return (
    <main className="product-detail">
      <Link to="/">Volver al menú</Link>
      <article className="product-detail-contenido">
        <img
          className="product-detail-foto"
          src={producto.imagen}
          alt={producto.nombre}
        />
        <div className="product-detail-datos">
          <h1 className="product-detail-nombre">{producto.nombre}</h1>
          <p className="product-detail-descripcion">{producto.descripcion}</p>
          <p className="product-detail-precio">{formatearPrecio(producto.precio)}</p>
          {!producto.disponible && <p className="product-detail-agotado">Agotado</p>}
        </div>
      </article>
    </main>
  )
}

export default ProductDetailScreen
