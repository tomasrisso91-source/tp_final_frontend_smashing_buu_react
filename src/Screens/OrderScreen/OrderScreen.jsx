import { useContext } from 'react'
import { Link } from 'react-router'
import CartItem from '../../Components/CartItem/CartItem'
import CartSummary from '../../Components/CartSummary/CartSummary'
import EmptyMessage from '../../Components/EmptyMessage/EmptyMessage'
import { CartContext } from '../../Context/CartContext'
import useScrollToTop from '../../hooks/useScrollToTop'
import './OrderScreen.css'

// Página del pedido: muestra lo que hay en el carrito.
function OrderScreen() {
  const { items, cantidadTotal, total } = useContext(CartContext)
  useScrollToTop()

  const renglones = []

  for (const item of items) {
    renglones.push(<CartItem key={item.producto.id} item={item} />)
  }

  return (
    <main className="order-screen">
      <Link to="/">Volver al menú</Link>
      <h1 className="order-screen-titulo">Tu pedido</h1>
      {items.length === 0 ? (
        <EmptyMessage texto="Todavía no agregaste productos." />
      ) : (
        <>
          <ul className="order-screen-lista">{renglones}</ul>
          <CartSummary cantidadTotal={cantidadTotal} total={total} />
        </>
      )}
    </main>
  )
}

export default OrderScreen
