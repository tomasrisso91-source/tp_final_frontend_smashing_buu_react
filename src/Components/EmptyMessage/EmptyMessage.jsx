import './EmptyMessage.css'

// Aviso para cuando una lista no tiene nada que mostrar.
function EmptyMessage({ texto }) {
  return <p className="empty-message">{texto}</p>
}

export default EmptyMessage
