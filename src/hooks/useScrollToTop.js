import { useEffect } from 'react'

// Al entrar a una pantalla sube al principio: si no, se conserva
// el scroll de la pantalla anterior.
function useScrollToTop() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
}

export default useScrollToTop
