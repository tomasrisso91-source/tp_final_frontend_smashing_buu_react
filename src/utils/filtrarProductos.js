import { categorias } from '../data/productos'

// Pasa a minúsculas y saca las tildes, así 'Súper' y 'super' son iguales.
function simplificar(texto) {
  // normalize separa cada letra de su tilde y replace borra las tildes.
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

// Devuelve una lista nueva con los productos que cumplen los dos filtros.
// Un filtro vacío ('') deja pasar todo.
export function filtrarProductos(productos, categoria, buscar) {
  const textoBuscado = simplificar(buscar)

  return productos.filter((producto) => {
    const coincideCategoria = categoria === '' || producto.categoriaId === categoria
    const { nombre, tamano } = categorias.find(({ id }) => id === producto.categoriaId)
    // Busca en el nombre, la descripción, los ingredientes
    // y la etiqueta ("Simple Fase 1").
    // Papas y bebidas no tienen ingredientes ni tamaño: ahí suma un texto vacío.
    const textoProducto = simplificar(
      `${producto.nombre} ${producto.descripcion} ${producto.ingredientes ?? ''} ${tamano ?? ''} ${nombre}`,
    )

    return coincideCategoria && textoProducto.includes(textoBuscado)
  })
}
