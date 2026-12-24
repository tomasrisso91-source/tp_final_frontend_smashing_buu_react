import './CategoryFilter.css'

// Un botón por categoría. No filtra: avisa cuál se eligió con onCambiar.
function CategoryFilter({ categorias, seleccionada, onCambiar }) {
  // 'Todas' no es una categoría real: su id vacío significa "sin filtro".
  const opciones = [{ id: '', nombre: 'Todas' }, ...categorias]
  const botones = []

  for (const opcion of opciones) {
    botones.push(
      <button
        className="category-filter-boton"
        type="button"
        key={opcion.id}
        aria-pressed={opcion.id === seleccionada}
        onClick={() => onCambiar(opcion.id)}
      >
        {opcion.nombre}
      </button>,
    )
  }

  return (
    <div className="category-filter" role="group" aria-label="Filtrar por categoría">
      {botones}
    </div>
  )
}

export default CategoryFilter
