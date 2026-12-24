import { Link } from 'react-router'
import { formatearPrecio } from '../../utils/formatearPrecio'
import './ProductCard.css'

// Muestra un solo producto. Lo recibe por props: el padre decide cuál es.
function ProductCard({ producto }) {
  return (
    <article className="product-card">
      {/* La foto y el nombre llevan a la página del producto. */}
      <Link className="product-card-enlace" to={`/producto/${producto.id}`}>
        <img
          className="product-card-foto"
          src={producto.imagen}
          alt={`Foto de ${producto.nombre}`}
          loading="lazy"
        />
        <h2 className="product-card-nombre">{producto.nombre}</h2>
      </Link>
      <div className="product-card-datos">
        <p className="product-card-descripcion">{producto.descripcion}</p>
        <p className="product-card-precio">{formatearPrecio(producto.precio)}</p>
        {/* Lo que sigue a && se muestra solo si la condición es verdadera. */}
        {!producto.disponible && <p className="product-card-agotado">Agotado</p>}
      </div>
    </article>
  )
}

export default ProductCard
