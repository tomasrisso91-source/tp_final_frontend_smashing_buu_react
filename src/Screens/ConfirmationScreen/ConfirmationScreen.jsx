import { useLocation } from 'react-router'
import Boton from '../../Components/Boton/Boton'
import ErrorMessage from '../../Components/ErrorMessage/ErrorMessage'
import OrderTicket from '../../Components/OrderTicket/OrderTicket'
import useScrollToTop from '../../hooks/useScrollToTop'
import './ConfirmationScreen.css'

// Resumen del pedido confirmado. Lo recibe junto con la navegación.
function ConfirmationScreen() {
  // state es lo que mandó navigate. Si se entra escribiendo la dirección, es null.
  const { state: pedido } = useLocation()
  useScrollToTop()

  if (!pedido) {
    return (
      <main>
        <ErrorMessage
          titulo="No hay un pedido confirmado"
          texto="Elegí tus productos y completá el formulario."
        />
      </main>
    )
  }

  return (
    <main className="confirmation">
      {/* El alt va vacío porque es un adorno: el nombre está en el encabezado. */}
      <img className="confirmation-logo" src="/img/logo.webp" alt="" />
      <h1 className="confirmation-titulo">¡Pedido confirmado!</h1>
      <p>Gracias, {pedido.nombre}.</p>
      <OrderTicket pedido={pedido} />
      <Boton to="/">Volver al menú</Boton>
    </main>
  )
}

export default ConfirmationScreen
