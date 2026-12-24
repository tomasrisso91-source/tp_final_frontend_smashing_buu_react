import './PattyInfo.css'

// Cuánta carne trae una hamburguesa. Se usa en la tarjeta y en el detalle.
function PattyInfo({ medallones }) {
  return (
    <p className="patty-info">
      {medallones === 1 ? '1 medallón' : `${medallones} medallones`} de 120 g
      <span className="patty-info-papas">Incluye papas</span>
    </p>
  )
}

export default PattyInfo
