import './PattyInfo.css'

// Cuánta carne trae una hamburguesa. conPapas suma "Incluye papas": en las
// tarjetas no se pide, porque el menú ya lo dice una vez para todas.
function PattyInfo({ medallones, conPapas = false }) {
  return (
    <p className="patty-info">
      {medallones === 1 ? '1 medallón' : `${medallones} medallones`} de 120 g
      {conPapas && <span className="patty-info-papas">Incluye papas</span>}
    </p>
  )
}

export default PattyInfo
