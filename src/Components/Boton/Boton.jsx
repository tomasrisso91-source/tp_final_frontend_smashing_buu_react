import { Link } from 'react-router'
import './Boton.css'

// Botón de toda la página. Lo que va adentro llega como children.
// Con to es un enlace a otra página; sin to, un botón que ejecuta onClick.
// variante: 'lleno' para la acción principal, 'borde' para las que se repiten.
function Boton({
  to,
  type = 'button',
  disabled = false,
  autoFocus = false,
  variante = 'lleno',
  etiqueta,
  onClick,
  children,
}) {
  const clase = `boton boton-${variante}`

  if (to) {
    return (
      <Link className={clase} to={to}>
        {children}
      </Link>
    )
  }

  return (
    <button
      className={clase}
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
