import { useState } from 'react'
import { Link } from 'react-router'
import { formatearPrecio } from '../../utils/formatearPrecio'
import AddToCartButton from '../AddToCartButton/AddToCartButton'
import CategoryTag from '../CategoryTag/CategoryTag'
import PattyInfo from '../PattyInfo/PattyInfo'
import ProductModal from '../ProductModal/ProductModal'
import './ProductCard.css'

// Muestra un solo producto. Lo recibe por props: el padre decide cuál es.
function ProductCard({ producto }) {
  // La ventana para elegir la fase. Cada tarjeta maneja la suya.
  const [mostrarModal, setMostrarModal] = useState(false)

  // detail cuenta los clics seguidos. Con doble clic en "Agregar" de la ventana,
  // el segundo cae acá, en la tarjeta de atrás: se ignora para no abrir el detalle.
  function ignorarDobleClic(evento) {
    if (evento.detail > 1) {
      evento.preventDefault()
    }
  }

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
        <CategoryTag categoriaId={producto.categoriaId} />
        <h3 className="product-card-nombre">
          {/* El CSS estira este enlace: se puede tocar toda la tarjeta. */}
          <Link
            className="product-card-enlace"
            to={`/producto/${producto.id}`}
            onClick={ignorarDobleClic}
          >
            {producto.nombre}
          </Link>
        </h3>
        {/* Papas y bebidas no tienen medallones: no se dibuja nada. */}
        {producto.medallones && <PattyInfo medallones={producto.medallones} />}
        {/* ?? usa lo de la derecha cuando lo de la izquierda no existe. */}
        <p className="product-card-descripcion">
          {producto.ingredientes ?? producto.descripcion}
        </p>
        <div className="product-card-compra">
          <p className="product-card-precio">{formatearPrecio(producto.precio)}</p>
          {/* Las hamburguesas abren la ventana. Papas y bebidas, sin nada
              para elegir, se agregan directo. */}
          <AddToCartButton
            producto={producto}
            variante="borde"
            onElegir={producto.medallones ? () => setMostrarModal(true) : undefined}
          />
        </div>
      </div>
      {mostrarModal && (
        <ProductModal producto={producto} onCerrar={() => setMostrarModal(false)} />
      )}
    </article>
  )
}

export default ProductCard
