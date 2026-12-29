import { productos } from '../data/productos'

// El personaje es la primera parte del id: 'gohan-f2' y 'gohan-f3' son 'gohan'.
function buscarPersonaje(id) {
  return id.split('-')[0]
}

// Devuelve la misma hamburguesa en todas sus fases, de menor a mayor.
export function buscarFases(producto) {
  return productos.filter(
    (otro) =>
      otro.disponible &&
      otro.medallones &&
      buscarPersonaje(otro.id) === buscarPersonaje(producto.id),
  )
}
