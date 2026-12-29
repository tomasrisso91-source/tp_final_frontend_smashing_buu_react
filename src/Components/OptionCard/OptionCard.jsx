import './OptionCard.css'

// Una opción para elegir: un título y, abajo, un detalle. Por dentro es un radio
// común: los que comparten nombre forman un grupo y solo uno queda elegido.
// La usan las fases de una hamburguesa y la forma de entrega del pedido.
function OptionCard({ nombre, valor, elegida, titulo, detalle, onChange }) {
  return (
    <label className="option-card">
      <input
        className="option-card-input"
        type="radio"
        name={nombre}
        value={valor}
        checked={elegida}
        onChange={onChange}
      />
      {/* El espacio evita que el lector de pantalla lea "Retiroen el local". */}
      <span className="option-card-titulo">{titulo}</span>{' '}
      <span className="option-card-detalle">{detalle}</span>
    </label>
  )
}

export default OptionCard
