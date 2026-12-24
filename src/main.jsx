import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Habilita las rutas en todo lo que está adentro. */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
