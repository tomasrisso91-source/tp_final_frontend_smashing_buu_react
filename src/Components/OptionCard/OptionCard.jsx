import './OptionCard.css'

// Una opción para elegir, con forma de tarjeta. Por dentro es un radio común:
// los que comparten nombre forman un grupo y solo uno queda elegido.
// El ícono y el texto llegan de afuera: el texto, como children.
function OptionCard({ nombre, valor, elegida, icono, onChange, children }) {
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
      <span className="option-card-icono" aria-hidden="true">
        {icono}
      </span>
      {children}
    </label>
  )
}

export default OptionCard
