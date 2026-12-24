import './KiAura.css'

// Aura de energía que rodea a otro elemento. Cuanto mayor es la fase, más crece.
// Quien la use necesita position: relative y isolation: isolate en su CSS.
function KiAura({ fase }) {
  // Es un adorno: aria-hidden hace que el lector de pantalla la saltee.
  return <span className={`ki-aura ki-aura-${fase}`} aria-hidden="true" />
}

export default KiAura
