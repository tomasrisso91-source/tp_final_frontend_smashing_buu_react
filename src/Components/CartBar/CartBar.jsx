import { useContext } from 'react'
import { Link, useLocation } from 'react-router'
import { CartContext } from '../../Context/CartContext'
import { formatearPrecio } from '../../utils/formatearPrecio'
import './CartBar.css'

// Barra para ir al pedido desde el celular. Muestra la cantidad y el total.
function CartBar() {
  const { cantidadTotal, total } = useContext(CartContext)
  // pathname es la dirección actual, por ejemplo '/producto/gohan'.
  const { pathname } = useLocation()

  // Un componente que devuelve null no dibuja nada.
  if (cantidadTotal === 0 || pathname.startsWith('/pedido')) {
    return null
  }

  return (
    <aside className="cart-bar" aria-label="Tu pedido">
      <Link className="cart-bar-enlace" to="/pedido">
        <span>Ver pedido ({cantidadTotal})</span>
        <span>{formatearPrecio(total)}</span>
      </Link>
    </aside>
  )
}

export default CartBar
