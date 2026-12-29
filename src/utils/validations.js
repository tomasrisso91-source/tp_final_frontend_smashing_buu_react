// trim saca los espacios de las puntas: un texto con solo espacios queda vacío.
function estaVacio(texto) {
  return texto.trim() === ''
}

// Entre 10 y 13 números: alcanza con el código de área, y entra también +54 9.
function esTelefono(texto) {
  // Saca espacios, paréntesis, guiones, puntos, barras y el +: se puede escribir
  // con cualquiera de esos separadores.
  const numeros = texto.replace(/[\s()+./-]/g, '')
  return /^[0-9]{10,13}$/.test(numeros)
}

// Recibe los datos del formulario y devuelve un objeto con los errores.
// Si está todo bien, devuelve un objeto vacío: {}
export function validarPedido(valores) {
  const errores = {}

  if (estaVacio(valores.nombre)) {
    errores.nombre = 'Escribí tu nombre.'
  }

  if (!esTelefono(valores.telefono)) {
    errores.telefono = 'Escribí tu teléfono con código de área.'
  }

  // La dirección solo hace falta si hay que llevar el pedido.
  if (valores.entrega === 'envio' && estaVacio(valores.direccion)) {
    errores.direccion = 'Escribí la dirección para el envío.'
  }

  return errores
}
