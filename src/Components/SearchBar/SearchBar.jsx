import FormField from '../FormField/FormField'
import './SearchBar.css'

// Buscador del menú. Avisa el texto nuevo con onCambiar.
function SearchBar({ valor, onCambiar }) {
  return (
    <search className="search-bar">
      <FormField
        nombre="buscar"
        etiqueta="Buscar por nombre o ingrediente"
        valor={valor}
        autoComplete="off"
        onChange={(evento) => onCambiar(evento.target.value)}
      />
    </search>
  )
}

export default SearchBar
