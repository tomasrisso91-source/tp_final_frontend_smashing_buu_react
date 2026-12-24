import { useEffect } from 'react'
import { useNavigationType } from 'react-router'

// Al entrar a una pantalla por un enlace sube al principio: si no,
// se conserva el scroll de la pantalla anterior.
function useScrollToTop() {
  // Dice cómo se llegó: 'PUSH' es un enlace nuevo; 'POP' es Atrás,
  // Adelante o recargar. En ese caso el navegador recupera el lugar.
  const tipoDeNavegacion = useNavigationType()

  useEffect(() => {
    if (tipoDeNavegacion !== 'POP') {
      window.scrollTo(0, 0)
    }
    // Va vacío a propósito: solo importa cómo se entró. Si se repitiera,
    // al filtrar el menú la página saltaría hacia arriba.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

export default useScrollToTop
