import { FaSearch } from 'react-icons/fa'
import './SearchBar.css'

// Buscador del menú. Avisa el texto nuevo con onCambiar.
function SearchBar({ valor, onCambiar }) {
  return (
    <search className="search-bar">
      {/* No se ve, pero el lector de pantalla la lee al entrar al campo. */}
      <label className="search-bar-etiqueta" htmlFor="buscar">
        Buscar por nombre o ingrediente
      </label>
      <FaSearch className="search-bar-icono" aria-hidden="true" />
      <input
        className="search-bar-input"
        type="search"
        id="buscar"
        name="buscar"
        placeholder="Nombre o ingrediente"
        value={valor}
        autoComplete="off"
        onChange={(evento) => onCambiar(evento.target.value)}
      />
    </search>
  )
}

export default SearchBar
