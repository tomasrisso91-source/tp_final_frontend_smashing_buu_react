// Intl.NumberFormat es una herramienta de JavaScript para escribir números
// según cada país. Acá: pesos argentinos, sin centavos.
const formateadorPesos = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

// Recibe un número (12000) y devuelve el texto que se muestra ($ 12.000).
export function formatearPrecio(precio) {
  return formateadorPesos.format(precio)
}
