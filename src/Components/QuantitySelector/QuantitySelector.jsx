import { FaMinus, FaPlus } from 'react-icons/fa'
import './QuantitySelector.css'

// Botones − y +. No conoce el carrito: avisa con las funciones que recibe.
function QuantitySelector({ nombre, cantidad, onRestar, onSumar }) {
  return (
    <div className="quantity-selector">
      <button
        className="quantity-selector-boton"
        type="button"
        disabled={cantidad === 1}
        onClick={onRestar}
        aria-label={`Restar una unidad de ${nombre}`}
      >
        <FaMinus aria-hidden="true" />
      </button>
      <span className="quantity-selector-cantidad">{cantidad}</span>
      <button
        className="quantity-selector-boton"
        type="button"
        onClick={onSumar}
        aria-label={`Sumar una unidad de ${nombre}`}
      >
        <FaPlus aria-hidden="true" />
      </button>
    </div>
  )
}

export default QuantitySelector
