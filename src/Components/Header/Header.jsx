import { useContext } from 'react'
import { FaShoppingCart } from 'react-icons/fa'
import { Link } from 'react-router'
import { CartContext } from '../../Context/CartContext'
import './Header.css'

// Encabezado de la tienda: se ve en todas las páginas.
function Header() {
  const { cantidadTotal } = useContext(CartContext)

  return (
    <header className="header">
      <nav className="header-contenido">
        {/* El logo siempre lleva al principio del menú. */}
        <Link
          className="header-enlace"
          to="/"
          onClick={() => window.scrollTo(0, 0)}
        >
          {/* El alt va vacío porque el nombre ya está escrito al lado. */}
          <img className="header-logo" src="/img/logo.webp" alt="" />
          <span className="header-nombre">Smashing Buu</span>
        </Link>
        <Link className="header-enlace header-pedido" to="/pedido">
          <FaShoppingCart aria-hidden="true" />
          Pedido
          <span className="header-cantidad">{cantidadTotal}</span>
        </Link>
      </nav>
    </header>
  )
}

export default Header
