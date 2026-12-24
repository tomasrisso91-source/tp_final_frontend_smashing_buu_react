import { useContext } from 'react'
import { CartContext } from '../../Context/CartContext'
import './AddToCartButton.css'

// Botón para sumar un producto al carrito. Si está agotado, queda apagado.
function AddToCartButton({ producto }) {
  const { agregarProducto } = useContext(CartContext)

  return (
    <button
      className="add-to-cart-button"
      type="button"
      disabled={!producto.disponible}
      onClick={() => agregarProducto(producto.id)}
      aria-label={
        producto.disponible
          ? `Agregar ${producto.nombre}`
          : `Agotado: ${producto.nombre}`
      }
    >
      {producto.disponible ? 'Agregar' : 'Agotado'}
    </button>
  )
}

export default AddToCartButton
