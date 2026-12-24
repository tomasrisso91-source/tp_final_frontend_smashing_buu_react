import { Link } from 'react-router'
import { formatearPrecio } from '../../utils/formatearPrecio'
import AddToCartButton from '../AddToCartButton/AddToCartButton'
import './ProductCard.css'

// Muestra un solo producto. Lo recibe por props: el padre decide cuál es.
function ProductCard({ producto }) {
  return (
    // La segunda clase cambia según la categoría, por ejemplo
    // product-card-fase-3. Con ella, el CSS elige el aura.
    <article className={`product-card product-card-${producto.categoriaId}`}>
      <img
        className="product-card-foto"
        src={producto.imagen}
        alt={`Foto de ${producto.nombre}`}
        loading="lazy"
      />
      <div className="product-card-datos">
        <h3 className="product-card-nombre">
          {/* El CSS estira este enlace: se puede tocar toda la tarjeta. */}
          <Link className="product-card-enlace" to={`/producto/${producto.id}`}>
            {producto.nombre}
          </Link>
        </h3>
        <p className="product-card-descripcion">{producto.descripcion}</p>
        <div className="product-card-compra">
          <p className="product-card-precio">{formatearPrecio(producto.precio)}</p>
          <AddToCartButton producto={producto} />
        </div>
      </div>
    </article>
  )
}

export default ProductCard
