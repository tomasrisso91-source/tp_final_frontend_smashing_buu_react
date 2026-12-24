import ProductList from '../../Components/ProductList/ProductList'
import { productos } from '../../data/productos'
import './MenuScreen.css'

// Página principal: trae los productos y se los pasa a la lista.
function MenuScreen() {
  return (
    <main className="menu-screen">
      <h1 className="menu-screen-titulo">Menú</h1>
      <ProductList productos={productos} />
    </main>
  )
}

export default MenuScreen
