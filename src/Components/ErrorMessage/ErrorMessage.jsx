import { Link } from 'react-router'
import './ErrorMessage.css'

// Aviso para cuando no se encuentra algo, con un enlace para volver.
function ErrorMessage({ titulo, texto }) {
  return (
    <section className="error-message">
      <h1 className="error-message-titulo">{titulo}</h1>
      <p className="error-message-texto">{texto}</p>
      <Link to="/">Volver al menú</Link>
    </section>
  )
}

export default ErrorMessage
