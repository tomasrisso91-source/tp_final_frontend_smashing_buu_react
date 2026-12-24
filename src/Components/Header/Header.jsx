import './Header.css'

// Encabezado de la tienda: se ve en todas las páginas.
function Header() {
  return (
    <header className="header">
      {/* El alt va vacío porque el nombre ya está escrito al lado. */}
      <img className="header-logo" src="/img/logo.webp" alt="" />
      <p className="header-nombre">Smashing Buu</p>
    </header>
  )
}

export default Header
