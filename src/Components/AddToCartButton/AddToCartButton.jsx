import { useContext, useState } from 'react'
import { CartContext } from '../../Context/CartContext'
import QuantitySelector from '../QuantitySelector/QuantitySelector'
import './AddToCartButton.css'

// Suma un producto al carrito. Si ya está, muestra los botones − y +
// con su cantidad. Si está agotado, queda apagado.
function AddToCartButton({ producto }) {
  const { items, agregarProducto, cambiarCantidad, quitarProducto } =
    useContext(CartContext)

  // Al cambiar "Agregar" por − y +, el botón que se tocó desaparece.
  // Esto avisa que hay que pasarle el foco del teclado al que lo reemplaza.
  const [seUso, setSeUso] = useState(false)

  // Busca este producto en el carrito: undefined significa que no está.
  const item = items.find((item) => item.producto.id === producto.id)

  function agregar() {
    setSeUso(true)
    agregarProducto(producto.id)
  }

  function restar() {
    setSeUso(true)

    // Con una sola unidad, restar es sacarlo del carrito.
    if (item.cantidad === 1) {
      quitarProducto(producto.id)
    } else {
      cambiarCantidad(producto.id, item.cantidad - 1)
    }
  }

  return (
    <div className="add-to-cart">
      {item ? (
        <QuantitySelector
          nombre={producto.nombre}
          cantidad={item.cantidad}
          minimo={0}
          enfocarSumar={seUso}
          onRestar={restar}
          onSumar={agregar}
        />
      ) : (
        <button
          className="add-to-cart-button"
          type="button"
          disabled={!producto.disponible}
          onClick={agregar}
          autoFocus={seUso}
          aria-label={
            producto.disponible
              ? `Agregar ${producto.nombre}`
              : `Agotado: ${producto.nombre}`
          }
        >
          {producto.disponible ? 'Agregar' : 'Agotado'}
        </button>
      )}
    </div>
  )
}

export default AddToCartButton
