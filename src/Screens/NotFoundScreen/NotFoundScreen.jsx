import ErrorMessage from '../../Components/ErrorMessage/ErrorMessage'
import './NotFoundScreen.css'

// Se muestra cuando la dirección no coincide con ninguna ruta.
function NotFoundScreen() {
  return (
    <main className="not-found">
      <ErrorMessage
        titulo="Página no encontrada"
        texto="La dirección que escribiste no existe."
      />
    </main>
  )
}

export default NotFoundScreen
