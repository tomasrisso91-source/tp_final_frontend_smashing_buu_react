import { createContext } from 'react'
import useCart from '../hooks/useCart'

// 1. Crea el canal por donde viaja el carrito.
export const CartContext = createContext()

// 2. Pone el carrito en el canal. children es todo lo que queda envuelto:
// solo esos componentes pueden leerlo.
export function CartContextProvider({ children }) {
  const cart = useCart()

  return <CartContext.Provider value={cart}>{children}</CartContext.Provider>
}
