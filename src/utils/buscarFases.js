import { productos } from '../data/productos'

// El personaje es la primera parte del id: 'gohan-f2' y 'gohan-f3' son 'gohan'.
function buscarPersonaje(id) {
  return id.split('-')[0]
}

// Devuelve la hamburguesa elegida y las fases a las que puede subir, de menor
// a mayor. Las que tienen menos medallones quedan afuera: no se ofrece bajar.
export function buscarFases(producto) {
  return productos.filter(
    (otro) =>
      otro.disponible &&
      otro.medallones >= producto.medallones &&
      buscarPersonaje(otro.id) === buscarPersonaje(producto.id),
  )
}
