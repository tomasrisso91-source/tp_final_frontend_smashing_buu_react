import { useContext } from 'react'
import { FaTrashAlt } from 'react-icons/fa'
import { CartContext } from '../../Context/CartContext'
import { formatearPrecio } from '../../utils/formatearPrecio'
import QuantitySelector from '../QuantitySelector/QuantitySelector'
import './CartItem.css'

// Un renglón del carrito: el producto, su cantidad y su subtotal.
function CartItem({ item }) {
  const { cambiarCantidad, quitarProducto } = useContext(CartContext)
  const { producto, cantidad, subtotal } = item

  return (
    <li className="cart-item">
      <img
        className="cart-item-foto"
        src={producto.imagen}
        alt={`Foto de ${producto.nombre}`}
      />
      <h2 className="cart-item-nombre">{producto.nombre}</h2>
      <p className="cart-item-subtotal">{formatearPrecio(subtotal)}</p>
      <QuantitySelector
        nombre={producto.nombre}
        cantidad={cantidad}
        onRestar={() => cambiarCantidad(producto.id, cantidad - 1)}
        onSumar={() => cambiarCantidad(producto.id, cantidad + 1)}
      />
      <button
        className="cart-item-quitar"
        type="button"
        onClick={() => quitarProducto(producto.id)}
        aria-label={`Quitar ${producto.nombre}`}
      >
        <FaTrashAlt aria-hidden="true" />
      </button>
      {/* Con una sola unidad sería repetir el subtotal. */}
      {cantidad > 1 && (
        <p className="cart-item-precio">{formatearPrecio(producto.precio)} cada uno</p>
      )}
    </li>
  )
}

export default CartItem
