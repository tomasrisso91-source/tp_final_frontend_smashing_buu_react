import { useState } from 'react'
import { validarPedido } from '../utils/validations'

const VALORES_INICIALES = {
  nombre: '',
  telefono: '',
  entrega: 'retiro',
  direccion: '',
  aclaraciones: '',
}

// Lógica del formulario. Recibe la función a ejecutar cuando está todo bien.
function useOrderForm(onConfirmar) {
  const [valores, setValores] = useState(VALORES_INICIALES)
  const [intentoEnviar, setIntentoEnviar] = useState(false)

  // Los errores se calculan. Se muestran recién después de intentar enviar.
  const errores = intentoEnviar ? validarPedido(valores) : {}

  // Sirve para todos los campos: name dice cuál cambió y value, qué tiene.
  function handleChange(evento) {
    const { name, value } = evento.target
    // Copia todos los valores y reemplaza solo el que cambió.
    setValores({ ...valores, [name]: value })
  }

  function handleSubmit(evento) {
    // Evita que el navegador recargue la página al enviar.
    evento.preventDefault()
    setIntentoEnviar(true)

    const camposConError = Object.keys(validarPedido(valores))

    if (camposConError.length > 0) {
      // Lleva el cursor al primer campo que hay que corregir.
      evento.target.elements[camposConError[0]].focus()
      return
    }

    onConfirmar({
      nombre: valores.nombre.trim(),
      telefono: valores.telefono.trim(),
      entrega: valores.entrega,
      direccion: valores.entrega === 'envio' ? valores.direccion.trim() : '',
      aclaraciones: valores.aclaraciones.trim(),
    })
  }

  return { valores, errores, handleChange, handleSubmit }
}

export default useOrderForm
