import { useContext } from 'react'
import { FaShoppingBag } from 'react-icons/fa'
import { Link } from 'react-router'
import { CartContext } from '../../Context/CartContext'
import CategoryFilter from '../CategoryFilter/CategoryFilter'
import './Header.css'

// Encabezado de la tienda: se ve en todas las páginas.
function Header() {
  const { cantidadTotal } = useContext(CartContext)

  return (
    <header className="header">
      <div className="header-contenido">
        {/* El logo siempre lleva al principio del menú. */}
        <Link className="header-marca" to="/" onClick={() => window.scrollTo(0, 0)}>
          {/* El alt va vacío porque el nombre ya está escrito al lado. */}
          <img className="header-logo" src="/img/logo.webp" alt="" />
          <span className="header-nombre">
            Smashing<span className="header-nombre-rosa">Buu</span>
          </span>
        </Link>
        <CategoryFilter />
        <Link className="header-pedido" to="/pedido">
          <FaShoppingBag aria-hidden="true" />
          <span className="header-pedido-texto">Mi pedido</span>
          <span className="header-cantidad">{cantidadTotal}</span>
        </Link>
      </div>
    </header>
  )
}

export default Header
