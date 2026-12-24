import ProductCard from '../ProductCard/ProductCard'
import './ProductList.css'

// Recibe una lista de productos y crea una tarjeta para cada uno.
function ProductList({ productos }) {
  const tarjetas = []

  for (const producto of productos) {
    tarjetas.push(<ProductCard key={producto.id} producto={producto} />)
  }

  return <div className="product-list">{tarjetas}</div>
}

export default ProductList
