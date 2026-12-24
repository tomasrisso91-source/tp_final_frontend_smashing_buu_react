import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import { CartContextProvider } from './Context/CartContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Habilita las rutas en todo lo que está adentro.
        Con useTransitions en false, la dirección cambia en el momento:
        si no, el buscador pierde letras al escribir rápido. */}
    <BrowserRouter useTransitions={false}>
      {/* Comparte el carrito con todas las páginas. */}
      <CartContextProvider>
        <App />
      </CartContextProvider>
    </BrowserRouter>
  </StrictMode>,
)
