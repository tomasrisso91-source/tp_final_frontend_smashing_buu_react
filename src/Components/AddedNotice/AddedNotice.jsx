import { useContext } from 'react'
import { FaCheck } from 'react-icons/fa'
import { CartContext } from '../../Context/CartContext'
import { productos } from '../../data/productos'
import './AddedNotice.css'

// Confirma lo que se acaba de agregar. El carrito lo borra a los 3 segundos.
function AddedNotice() {
  const { aviso } = useContext(CartContext)

  const producto = aviso && productos.find(({ id }) => id === aviso.id)

  // role="status": el lector de pantalla lee lo que aparece acá adentro.
  // La caja está siempre, aunque vacía: si no, no notaría el cambio.
  return (
    <div className="added-notice" role="status">
      {producto && (
        <p className="added-notice-texto">
          <FaCheck className="added-notice-icono" aria-hidden="true" />
          <span>
            Agregaste {aviso.cantidad > 1 && `${aviso.cantidad} x `}
            {producto.nombre}
          </span>
        </p>
      )}
    </div>
  )
}

export default AddedNotice
