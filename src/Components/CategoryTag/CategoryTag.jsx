import { categorias } from '../../data/productos'
import KiAura from '../KiAura/KiAura'
import './CategoryTag.css'

// Etiqueta con la categoría de un producto. En las fases, con su aura.
function CategoryTag({ categoriaId }) {
  // El producto guarda solo el id: acá se busca el resto de los datos.
  const { nombre, fase, tamano } = categorias.find(
    (categoria) => categoria.id === categoriaId,
  )

  return (
    <p className={fase === 3 ? 'category-tag category-tag-rosa' : 'category-tag'}>
      {fase && <KiAura fase={fase} />}
      {tamano ? `${tamano} · ${nombre}` : nombre}
    </p>
  )
}

export default CategoryTag
