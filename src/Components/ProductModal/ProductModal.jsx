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
// Una sola foto, que cambia con la fase, y al lado lo que hay que decidir.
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

  // close devuelve el foco a la tarjeta y onCerrar saca la ventana de la página.
  // Con Escape la cierra el navegador: para ese caso está onClose, más abajo.
  function cerrar() {
    dialogRef.current.close()
    onCerrar()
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

    // Cuánto más sale que la hamburguesa de la tarjeta.
    const diferencia = fase.precio - producto.precio

    opciones.push(
      <OptionCard
        key={fase.id}
        nombre="fase"
        valor={fase.id}
        elegida={fase.id === idElegido}
        titulo={tamano}
        detalle={diferencia > 0 ? `+ ${formatearPrecio(diferencia)}` : 'Incluida'}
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
        <img
          className="product-modal-foto"
          src={elegido.imagen}
          alt={`Foto de ${elegido.nombre}`}
        />
        <button
          className="product-modal-cerrar"
          type="button"
          onClick={cerrar}
          aria-label="Cerrar"
        >
          <FaTimes aria-hidden="true" />
        </button>

        <div className="product-modal-datos">
          <h2 className="product-modal-titulo" id="product-modal-titulo">
            {elegido.nombre}
          </h2>
          <PattyInfo medallones={elegido.medallones} />
          <p className="product-modal-ingredientes">{elegido.ingredientes}</p>

          {/* En la fase más alta solo queda la elegida: no hay nada para subir. */}
          {opciones.length > 1 && (
            <fieldset className="product-modal-fases">
              <legend className="product-modal-pregunta">Subí de fase</legend>
              <div className="product-modal-opciones">{opciones}</div>
            </fieldset>
          )}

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
      </div>
    </dialog>
  )
}

export default ProductModal
