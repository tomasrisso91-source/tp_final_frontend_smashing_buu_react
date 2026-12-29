import { useContext } from 'react'
import { useNavigate } from 'react-router'
import BackLink from '../../Components/BackLink/BackLink'
import CartItem from '../../Components/CartItem/CartItem'
import CartSummary from '../../Components/CartSummary/CartSummary'
import EmptyMessage from '../../Components/EmptyMessage/EmptyMessage'
import OrderForm from '../../Components/OrderForm/OrderForm'
import { CartContext } from '../../Context/CartContext'
import useScrollToTop from '../../hooks/useScrollToTop'
import './OrderScreen.css'

// Página del pedido: el carrito y el formulario para confirmarlo.
function OrderScreen() {
  const { items, cantidadTotal, total, vaciarCarrito } = useContext(CartContext)
  const navigate = useNavigate()
  useScrollToTop()

  // La llama el formulario cuando los datos son válidos.
  function confirmarPedido(datos) {
    // El pedido viaja junto con la navegación, en state.
    navigate('/pedido/confirmado', {
      state: { ...datos, items: items, total: total },
    })
    vaciarCarrito()
  }

  const renglones = []

  for (const item of items) {
    renglones.push(<CartItem key={item.producto.id} item={item} />)
  }

  return (
    <main>
      {/* Si está vacío, el aviso de abajo ya trae su botón al menú. */}
      {items.length > 0 && <BackLink />}
      <h1 className="order-screen-titulo">Tu pedido</h1>
      {items.length === 0 ? (
        <EmptyMessage
          texto="Todavía no agregaste productos."
          textoEnlace="Ver el menú"
        />
      ) : (
        <div className="order-screen-columnas">
          <ul className="order-screen-lista">{renglones}</ul>
          {/* Agrupa el total y el formulario para que vayan juntos a la derecha. */}
          <div className="order-screen-cierre">
            <CartSummary cantidadTotal={cantidadTotal} total={total} />
            <OrderForm total={total} onConfirmar={confirmarPedido} />
          </div>
        </div>
      )}
    </main>
  )
}

export default OrderScreen
