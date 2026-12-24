import { Link } from 'react-router'
import { formatearPrecio } from '../../utils/formatearPrecio'
import AddToCartButton from '../AddToCartButton/AddToCartButton'
import CategoryTag from '../CategoryTag/CategoryTag'
import PattyInfo from '../PattyInfo/PattyInfo'
import './ProductCard.css'

// Muestra un solo producto. Lo recibe por props: el padre decide cuál es.
function ProductCard({ producto }) {
  return (
    // La segunda clase cambia según la categoría. Con product-card-bebidas,
    // el CSS muestra las botellas enteras.
    <article className={`product-card product-card-${producto.categoriaId}`}>
      <div className="product-card-marco">
        <img
          className={
            producto.disponible
              ? 'product-card-foto'
              : 'product-card-foto product-card-foto-agotada'
          }
          src={producto.imagen}
          alt={`Foto de ${producto.nombre}`}
          loading="lazy"
        />
        {!producto.disponible && <p className="product-card-aviso">Agotado</p>}
      </div>
      <div className="product-card-datos">
        <div className="product-card-cabeza">
          <h3 className="product-card-nombre">
            {/* El CSS estira este enlace: se puede tocar toda la tarjeta. */}
            <Link className="product-card-enlace" to={`/producto/${producto.id}`}>
              {producto.nombre}
            </Link>
          </h3>
          <CategoryTag categoriaId={producto.categoriaId} />
        </div>
        {/* Papas y bebidas no tienen medallones: no se dibuja nada. */}
        {producto.medallones && <PattyInfo medallones={producto.medallones} />}
        {/* ?? usa lo de la derecha cuando lo de la izquierda no existe. */}
        <p className="product-card-descripcion">
          {producto.ingredientes ?? producto.descripcion}
        </p>
        <div className="product-card-compra">
          <p className="product-card-precio">{formatearPrecio(producto.precio)}</p>
          <AddToCartButton producto={producto} />
        </div>
      </div>
    </article>
  )
}

export default ProductCard
