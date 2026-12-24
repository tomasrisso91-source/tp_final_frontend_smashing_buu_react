// trim saca los espacios de las puntas: un texto con solo espacios queda vacío.
function estaVacio(texto) {
  return texto.trim() === ''
}

// Recibe los datos del formulario y devuelve un objeto con los errores.
// Si está todo bien, devuelve un objeto vacío: {}
export function validarPedido(valores) {
  const errores = {}

  if (estaVacio(valores.nombre)) {
    errores.nombre = 'Escribí tu nombre.'
  }

  // La dirección solo hace falta si hay que llevar el pedido.
  if (valores.entrega === 'envio' && estaVacio(valores.direccion)) {
    errores.direccion = 'Escribí la dirección para el envío.'
  }

  return errores
}
