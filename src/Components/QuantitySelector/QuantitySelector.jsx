import { FaMinus, FaPlus } from 'react-icons/fa'
import './QuantitySelector.css'

// Botones − y +. No conoce el carrito: avisa con las funciones que recibe.
// Si no le pasan minimo, vale 1: ahí se apaga el botón de restar.
function QuantitySelector({
  nombre,
  cantidad,
  minimo = 1,
  enfocarSumar = false,
  onRestar,
  onSumar,
}) {
  return (
    <div className="quantity-selector">
      <button
        className="quantity-selector-boton"
        type="button"
        disabled={cantidad === minimo}
        onClick={onRestar}
        aria-label={`Restar una unidad de ${nombre}`}
      >
        <FaMinus aria-hidden="true" />
      </button>
      {/* aria-live: el lector de pantalla lee la cantidad cuando cambia. */}
      <span className="quantity-selector-cantidad" aria-live="polite">
        {cantidad}
      </span>
      <button
        className="quantity-selector-boton"
        type="button"
        onClick={onSumar}
        autoFocus={enfocarSumar}
        aria-label={`Sumar una unidad de ${nombre}`}
      >
        <FaPlus aria-hidden="true" />
      </button>
    </div>
  )
}

export default QuantitySelector
