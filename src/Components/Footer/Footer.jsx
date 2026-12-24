import { FaGithub } from 'react-icons/fa'
import './Footer.css'

// Pie de la tienda: se ve en todas las páginas.
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-contenido">
        <p className="footer-texto">Smashing Buu. Trabajo final de Frontend, UTN.</p>
        {/* Abre otra pestaña: si reemplazara a esta, se perdería el carrito.
            Es una etiqueta a y no Link porque lleva a otro sitio. */}
        <a
          className="footer-enlace"
          href="https://github.com/tomasrisso91-source/tp_final_frontend_smashing_buu_react"
          target="_blank"
          rel="noreferrer"
          aria-label="Ver el código en GitHub (se abre en otra pestaña)"
        >
          <FaGithub aria-hidden="true" />
          Ver el código en GitHub
        </a>
      </div>
    </footer>
  )
}

export default Footer
