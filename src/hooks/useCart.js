import { useState } from 'react'
import { productos } from '../data/productos'

// Lógica del carrito: el estado y las funciones que lo cambian.
function useCart() {
  // Cada elemento guarda solo el id y la cantidad: { id: 'gohan', cantidad: 2 }
  const [carrito, setCarrito] = useState([])

  function agregarProducto(id) {
    const elemento = carrito.find((elemento) => elemento.id === id)

    if (elemento) {
      cambiarCantidad(id, elemento.cantidad + 1)
    } else {
      // Lista nueva: todo lo que había, más el producto agregado.
      setCarrito([...carrito, { id: id, cantidad: 1 }])
    }
  }

  function cambiarCantidad(id, cantidad) {
    const carritoNuevo = []

    for (const elemento of carrito) {
      if (elemento.id === id) {
        // Se crea un objeto nuevo en lugar de modificar el que está en el estado.
        carritoNuevo.push({ id: id, cantidad: cantidad })
      } else {
        carritoNuevo.push(elemento)
      }
    }

    setCarrito(carritoNuevo)
  }

  function quitarProducto(id) {
    // filter arma una lista nueva con los que cumplen la condición.
    setCarrito(carrito.filter((elemento) => elemento.id !== id))
  }

  function vaciarCarrito() {
    setCarrito([])
  }

  // Lo que sigue no se guarda en el estado: se calcula cada vez a partir
  // del carrito, así nunca puede quedar distinto.
  const items = []
  let cantidadTotal = 0
  let total = 0

  for (const elemento of carrito) {
    const producto = productos.find((producto) => producto.id === elemento.id)
    const subtotal = producto.precio * elemento.cantidad

    items.push({ producto: producto, cantidad: elemento.cantidad, subtotal: subtotal })
    cantidadTotal = cantidadTotal + elemento.cantidad
    total = total + subtotal
  }

  return {
    items,
    cantidadTotal,
    total,
    agregarProducto,
    cambiarCantidad,
    quitarProducto,
    vaciarCarrito,
  }
}

export default useCart
