import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

// Al tocar una categoría lleva la página hasta el menú: si no, quien
// la toca desde abajo o desde otra página no vería el cambio.
// Devuelve una referencia: se le pone al elemento hasta donde hay que ir.
function useScrollToMenu() {
  const menuRef = useRef(null)
  // key cambia en cada navegación, aunque la dirección sea la misma.
  // state es el aviso que mandan los enlaces de CategoryFilter.
  const { key, state } = useLocation()
  const tipoDeNavegacion = useNavigationType()

  useEffect(() => {
    // Con Atrás ('POP') el navegador recupera el lugar: no se toca.
    if (state?.irAlMenu && tipoDeNavegacion !== 'POP') {
      menuRef.current.scrollIntoView()
    }
  }, [key, state, tipoDeNavegacion])

  return menuRef
}

export default useScrollToMenu
