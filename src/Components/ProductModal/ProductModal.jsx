import { useContext, useEffect, useRef, useState } from 'react'
import { FaTimes } from 'react-icons/fa'
import { CartContext } from '../../Context/CartContext'
import { categorias } from '../../data/productos'
import { buscarFases } from '../../utils/buscarFases'
import { formatearPrecio } from '../../utils/formatearPrecio'
import Boton from '../Boton/Boton'
import OptionCard from '../OptionCard/OptionCard'
import PattyInfo from '../PattyInfo/PattyInfo'
import QuantitySelector from '../QuantitySelector/QuantitySelector'
import './ProductModal.css'

// Ventana para elegir la fase y la cantidad antes de agregar una hamburguesa.
// Muestra solo eso: la foto grande y los ingredientes ya están en la tarjeta.
// No decide cuándo se ve: la tarjeta la dibuja, y onCerrar le avisa que terminó.
function ProductModal({ producto, onCerrar }) {
  const { agregarProducto } = useContext(CartContext)
  const dialogRef = useRef(null)

  // Empieza en la fase de la tarjeta que se tocó.
  const [idElegido, setIdElegido] = useState(producto.id)
  const [cantidad, setCantidad] = useState(1)

  const fases = buscarFases(producto)
  // No se guarda el producto entero: se busca con el id elegido.
  const elegido = fases.find((fase) => fase.id === idElegido)

  useEffect(() => {
    // showModal lo hace el navegador: tapa la página, deja el teclado
    // adentro de la ventana y la cierra con Escape.
    if (!dialogRef.current.open) {
      dialogRef.current.showModal()
    }
  }, [])

  // Al cerrarse, el navegador avisa con onClose y ahí se llama a onCerrar.
  function cerrar() {
    dialogRef.current.close()
  }

  function agregar() {
    agregarProducto(elegido.id, cantidad)
    cerrar()
  }

  function cerrarSiEsElFondo(evento) {
    // El contenido cubre toda la ventana: si el clic fue en dialog, fue afuera.
    // detail === 1 descarta el segundo clic de un doble clic en la tarjeta.
    if (evento.target === dialogRef.current && evento.detail === 1) {
      cerrar()
    }
  }

  const opciones = []

  for (const fase of fases) {
    // El tamaño (Simple, Doble o Triple) está guardado en la categoría.
    const { tamano } = categorias.find(({ id }) => id === fase.categoriaId)

    opciones.push(
      <OptionCard
        key={fase.id}
        nombre="fase"
        valor={fase.id}
        elegida={fase.id === idElegido}
        titulo={tamano}
        detalle={formatearPrecio(fase.precio)}
        onChange={(evento) => setIdElegido(evento.target.value)}
      />,
    )
  }

  return (
    <dialog
      className="product-modal"
      ref={dialogRef}
      aria-labelledby="product-modal-titulo"
      onClose={onCerrar}
      onClick={cerrarSiEsElFondo}
    >
      <div className="product-modal-contenido">
        <div className="product-modal-cabeza">
          {/* El alt va vacío porque el nombre está escrito al lado. */}
          <img className="product-modal-foto" src={elegido.imagen} alt="" />
          <div className="product-modal-datos">
            <h2 className="product-modal-titulo" id="product-modal-titulo">
              {elegido.nombre}
            </h2>
            <PattyInfo medallones={elegido.medallones} />
          </div>
          <button
            className="product-modal-cerrar"
            type="button"
            onClick={cerrar}
            aria-label="Cerrar"
          >
            <FaTimes aria-hidden="true" />
          </button>
        </div>

        <fieldset className="product-modal-fases">
          <legend className="product-modal-pregunta">Subí de fase</legend>
          <div className="product-modal-opciones">{opciones}</div>
        </fieldset>

        <div className="product-modal-pie">
          <QuantitySelector
            nombre={elegido.nombre}
            cantidad={cantidad}
            onRestar={() => setCantidad(cantidad - 1)}
            onSumar={() => setCantidad(cantidad + 1)}
          />
          <Boton onClick={agregar}>
            Agregar {formatearPrecio(elegido.precio * cantidad)}
          </Boton>
        </div>
      </div>
    </dialog>
  )
}

export default ProductModal
