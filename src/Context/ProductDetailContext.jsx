import { createContext } from 'react'
import { Outlet, useParams } from 'react-router'
import { productos } from '../data/productos'

// 1. Crea el canal por donde va a viajar el producto elegido.
export const ProductDetailContext = createContext()

// 2. Pone el dato en el canal. Solo lo leen las rutas que están adentro.
export function ProductDetailContextProvider() {
  // Si la dirección es /producto/gohan, producto_id vale 'gohan'.
  const { producto_id } = useParams()

  // find devuelve el primer producto que cumple la condición,
  // o undefined si no hay ninguno.
  const producto = productos.find((producto) => producto.id === producto_id)

  return (
    <ProductDetailContext.Provider value={{ producto: producto }}>
      {/* Acá se dibuja la pantalla de la ruta elegida. */}
      <Outlet />
    </ProductDetailContext.Provider>
  )
}
