import { formatearPrecio } from '../../utils/formatearPrecio'
import './OrderTicket.css'

// Ticket del pedido confirmado: cómo se entrega, el teléfono, los productos y el total.
function OrderTicket({ pedido }) {
  const renglones = []

  for (const item of pedido.items) {
    renglones.push(
      <li className="order-ticket-item" key={item.producto.id}>
        <span>
          {item.cantidad} x {item.producto.nombre}
        </span>
        <span className="order-ticket-subtotal">{formatearPrecio(item.subtotal)}</span>
      </li>,
    )
  }

  return (
    <section className="order-ticket">
      {/* El CSS corta este papel en zigzag; la capa de afuera dibuja el contorno. */}
      <div className="order-ticket-papel">
        <h2 className="order-ticket-titulo">Tu pedido</h2>
        <p className="order-ticket-dato">
          {pedido.entrega === 'envio'
            ? `Envío a: ${pedido.direccion}`
            : 'Retirás en el local.'}
        </p>
        <p className="order-ticket-dato">Teléfono: {pedido.telefono}</p>
        {pedido.aclaraciones && (
          <p className="order-ticket-dato">Aclaraciones: {pedido.aclaraciones}</p>
        )}
        <ul className="order-ticket-lista">{renglones}</ul>
        <p className="order-ticket-total">
          <span>Total</span>
          <span className="order-ticket-subtotal">{formatearPrecio(pedido.total)}</span>
        </p>
      </div>
    </section>
  )
}

export default OrderTicket
