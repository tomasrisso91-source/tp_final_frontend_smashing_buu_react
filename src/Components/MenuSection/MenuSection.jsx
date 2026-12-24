import ProductList from '../ProductList/ProductList'
import './MenuSection.css'

// Una parte del menú: el nombre de la categoría y sus productos.
function MenuSection({ nombre, productos }) {
  return (
    <section className="menu-section">
      <h3 className="menu-section-titulo">{nombre}</h3>
      <ProductList productos={productos} />
    </section>
  )
}

export default MenuSection
