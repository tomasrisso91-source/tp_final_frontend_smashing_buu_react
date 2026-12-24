import { Link, useLocation } from 'react-router'
import ErrorMessage from '../../Components/ErrorMessage/ErrorMessage'
import useScrollToTop from '../../hooks/useScrollToTop'
import { formatearPrecio } from '../../utils/formatearPrecio'
import './ConfirmationScreen.css'

// Resumen del pedido confirmado. Lo recibe junto con la navegación.
function ConfirmationScreen() {
  // state es lo que mandó navigate. Si se entra escribiendo la dirección, es null.
  const { state: pedido } = useLocation()
  useScrollToTop()

  if (!pedido) {
    return (
      <main className="confirmation">
        <ErrorMessage
          titulo="No hay un pedido confirmado"
          texto="Elegí tus productos y completá el formulario."
        />
      </main>
    )
  }

  const renglones = []

  for (const item of pedido.items) {
    renglones.push(
      <li className="confirmation-item" key={item.producto.id}>
        <span>
          {item.cantidad} x {item.producto.nombre}
        </span>
        <span className="confirmation-subtotal">{formatearPrecio(item.subtotal)}</span>
      </li>,
    )
  }

  return (
    <main className="confirmation">
      <h1 className="confirmation-titulo">¡Pedido confirmado!</h1>
      <p>Gracias, {pedido.nombre}.</p>
      <p>
        {pedido.entrega === 'envio'
          ? `Envío a: ${pedido.direccion}`
          : 'Retirás en el local.'}
      </p>
      {pedido.aclaraciones && <p>Aclaraciones: {pedido.aclaraciones}</p>}

      <h2>Resumen</h2>
      <ul className="confirmation-lista">{renglones}</ul>
      <p className="confirmation-total">Total: {formatearPrecio(pedido.total)}</p>
      <Link to="/">Volver al menú</Link>
    </main>
  )
}

export default ConfirmationScreen
