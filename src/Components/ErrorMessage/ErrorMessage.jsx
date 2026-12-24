import Boton from '../Boton/Boton'
import './ErrorMessage.css'

// Aviso para cuando no se encuentra algo, con un botón para volver.
function ErrorMessage({ titulo, texto }) {
  return (
    <section className="error-message">
      <h1 className="error-message-titulo">{titulo}</h1>
      <p className="error-message-texto">{texto}</p>
      <Boton to="/">Volver al menú</Boton>
    </section>
  )
}

export default ErrorMessage
