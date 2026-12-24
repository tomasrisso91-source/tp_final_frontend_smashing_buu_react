import {
  FaClock,
  FaGithub,
  FaInstagram,
  FaMapMarkerAlt,
  FaRocket,
  FaStore,
} from 'react-icons/fa'
import './Footer.css'

// Pie de la tienda: se ve en todas las páginas.
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-contenido">
        <div className="footer-marca">
          {/* El alt va vacío porque el nombre ya está escrito al lado. */}
          <img className="footer-logo" src="/img/logo.webp" alt="" />
          <div>
            <p className="footer-nombre">Smashing Buu</p>
            <p className="footer-texto">Smash burgers con poder sayajin</p>
          </div>
        </div>

        <div>
          <h2 className="footer-titulo">Dónde y cuándo</h2>
          <ul className="footer-lista">
            <li className="footer-dato">
              <FaMapMarkerAlt className="footer-icono" aria-hidden="true" />
              Larrea 959, Carmen de Areco
            </li>
            <li className="footer-dato">
              <FaClock className="footer-icono" aria-hidden="true" />
              Todos los días de 20 a 02 hs. Miércoles, hasta las 00 hs.
            </li>
            <li className="footer-dato">
              <FaRocket className="footer-icono" aria-hidden="true" />
              Delivery gratis en Carmen de Areco
            </li>
            <li className="footer-dato">
              <FaStore className="footer-icono" aria-hidden="true" />
              Retiro en el local
            </li>
          </ul>
        </div>

        <div>
          <h2 className="footer-titulo">Contacto</h2>
          {/* Los enlaces abren otra pestaña: si reemplazaran a esta, se perdería
              el carrito. Son etiquetas a y no Link porque llevan a otro sitio. */}
          <a
            className="footer-enlace"
            href="https://www.instagram.com/smashingbuu_/"
            target="_blank"
            rel="noreferrer"
            aria-label="@smashingbuu_ en Instagram (se abre en otra pestaña)"
          >
            <FaInstagram className="footer-icono" aria-hidden="true" />
            @smashingbuu_
          </a>
        </div>
      </div>

      <div className="footer-cierre">
        <p className="footer-texto">Trabajo final de Frontend, UTN</p>
        <a
          className="footer-enlace"
          href="https://github.com/tomasrisso91-source/tp_final_frontend_smashing_buu_react"
          target="_blank"
          rel="noreferrer"
          aria-label="Ver el código en GitHub (se abre en otra pestaña)"
        >
          <FaGithub className="footer-icono" aria-hidden="true" />
          Ver el código en GitHub
        </a>
      </div>
    </footer>
  )
}

export default Footer
