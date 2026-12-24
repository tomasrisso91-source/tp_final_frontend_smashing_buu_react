import { Link } from 'react-router'
import './Boton.css'

// Botón amarillo de toda la página. Lo que va adentro llega como children.
// Con to es un enlace a otra página; sin to, un botón que ejecuta onClick.
function Boton({
  to,
  type = 'button',
  disabled = false,
  autoFocus = false,
  etiqueta,
  onClick,
  children,
}) {
  if (to) {
    return (
      <Link className="boton" to={to}>
        {children}
      </Link>
    )
  }

  return (
    <button
      className="boton"
      type={type}
      disabled={disabled}
      autoFocus={autoFocus}
      onClick={onClick}
      // Texto para lectores de pantalla, cuando el visible no alcanza.
      aria-label={etiqueta}
    >
      {children}
    </button>
  )
}

export default Boton
