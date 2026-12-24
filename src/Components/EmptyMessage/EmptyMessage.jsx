import Boton from '../Boton/Boton'
import './EmptyMessage.css'

// Aviso para cuando una lista no tiene nada que mostrar,
// con un enlace al menú completo para poder seguir.
function EmptyMessage({ texto, textoEnlace }) {
  return (
    <div className="empty-message">
      <p className="empty-message-texto">{texto}</p>
      <Boton to="/">{textoEnlace}</Boton>
    </div>
  )
}

export default EmptyMessage
