import { FaArrowLeft } from 'react-icons/fa'
import { Link } from 'react-router'
import './BackLink.css'

// Enlace para volver al menú. Va arriba de las páginas internas.
function BackLink() {
  return (
    <Link className="back-link" to="/">
      <FaArrowLeft aria-hidden="true" />
      Volver al menú
    </Link>
  )
}

export default BackLink
