import { useContext, useState } from 'react'
import { FaPlus } from 'react-icons/fa'
import { CartContext } from '../../Context/CartContext'
import Boton from '../Boton/Boton'
import QuantitySelector from '../QuantitySelector/QuantitySelector'
import './AddToCartButton.css'

// Suma un producto al carrito. Si ya está, muestra los botones − y +
// con su cantidad. Si está agotado, queda apagado.
// Con onElegir, "Agregar" no suma directo: avisa para que se elija antes.
// variante es el aspecto del botón: se la pasa tal cual a Boton.
function AddToCartButton({ producto, variante, onElegir }) {
  const { items, agregarProducto, cambiarCantidad, quitarProducto } =
    useContext(CartContext)

  // Al cambiar "Agregar" por − y +, el botón que se tocó desaparece.
  // Esto avisa que hay que pasarle el foco del teclado al que lo reemplaza.
  // Al irse el foco vuelve a false: si no, esta tarjeta podría robárselo a otra.
  const [tieneFoco, setTieneFoco] = useState(false)

  // Busca este producto en el carrito: undefined significa que no está.
  const item = items.find((item) => item.producto.id === producto.id)

  function agregar() {
    setTieneFoco(true)
    agregarProducto(producto.id)
  }

  function tocarAgregar(evento) {
    // El segundo clic de un doble clic en la ventana puede caer acá: se ignora.
    if (evento.detail > 1) {
      return
    }

    if (onElegir) {
      onElegir()
    } else {
      agregar()
    }
  }

  // Con − y + el número ya confirma el cambio: no hace falta el aviso.
  function sumar() {
    setTieneFoco(true)
    cambiarCantidad(producto.id, item.cantidad + 1)
  }

  function restar() {
    setTieneFoco(true)

    // Con una sola unidad, restar es sacarlo del carrito.
    if (item.cantidad === 1) {
      quitarProducto(producto.id)
    } else {
      cambiarCantidad(producto.id, item.cantidad - 1)
    }
  }

  return (
    <div
      className="add-to-cart"
      onFocus={() => setTieneFoco(true)}
      onBlur={() => setTieneFoco(false)}
    >
      {item ? (
        <QuantitySelector
          nombre={producto.nombre}
          cantidad={item.cantidad}
          minimo={0}
          enfocarSumar={tieneFoco}
          onRestar={restar}
          onSumar={sumar}
        />
      ) : (
        <Boton
          variante={variante}
          disabled={!producto.disponible}
          onClick={tocarAgregar}
          autoFocus={tieneFoco}
          etiqueta={
            producto.disponible
              ? `Agregar al pedido: ${producto.nombre}`
              : `Agotado: ${producto.nombre}`
          }
        >
          {producto.disponible ? (
            <>
              {/* El CSS muestra el + en el celular y "al pedido" con más lugar. */}
              <FaPlus className="add-to-cart-icono" aria-hidden="true" />
              Agregar
              <span className="add-to-cart-resto">al pedido</span>
            </>
          ) : (
            'Agotado'
          )}
        </Boton>
      )}
    </div>
  )
}

export default AddToCartButton
