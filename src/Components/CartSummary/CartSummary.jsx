import { formatearPrecio } from '../../utils/formatearPrecio'
import './CartSummary.css'

// Resumen del carrito: cantidad de productos y total a pagar.
function CartSummary({ cantidadTotal, total }) {
  return (
    <section className="cart-summary" aria-label="Resumen del pedido">
      <p className="cart-summary-cantidad">Productos: {cantidadTotal}</p>
      <p className="cart-summary-total">Total: {formatearPrecio(total)}</p>
    </section>
  )
}

export default CartSummary
