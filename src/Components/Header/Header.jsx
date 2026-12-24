import { Link } from 'react-router'
import './Header.css'

// Encabezado de la tienda: se ve en todas las páginas.
function Header() {
  return (
    <header className="header">
      <Link className="header-enlace" to="/">
        {/* El alt va vacío porque el nombre ya está escrito al lado. */}
        <img className="header-logo" src="/img/logo.webp" alt="" />
        <span className="header-nombre">Smashing Buu</span>
      </Link>
    </header>
  )
}

export default Header
