import { useContext } from 'react'
import { useLocation } from 'react-router'
import { CartContext } from '../../Context/CartContext'
import { formatearPrecio } from '../../utils/formatearPrecio'
import Boton from '../Boton/Boton'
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
      <Boton to="/pedido">
        <span>Ver pedido ({cantidadTotal})</span>
        <span>{formatearPrecio(total)}</span>
      </Boton>
    </aside>
  )
}

export default CartBar
