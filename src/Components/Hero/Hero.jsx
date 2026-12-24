import { FaArrowDown, FaMapMarkerAlt, FaRocket, FaStore } from 'react-icons/fa'
import './Hero.css'

// Portada del menú: presenta la tienda. Siempre muestra lo mismo,
// por eso no recibe props ni tiene estado.
function Hero() {
  return (
    <section className="hero">
      <h1 className="hero-titulo">Smash burgers con poder sayajin</h1>
      <p className="hero-frase">Medallones de 120 g. Elegí tu burger y subí de fase.</p>
      <div className="hero-acciones">
        {/* Baja hasta el elemento de la misma página que tiene id="menu". */}
        <a className="hero-boton" href="#menu">
          Elegí tu burger
          <FaArrowDown aria-hidden="true" />
        </a>
        <ul className="hero-datos">
          <li className="hero-dato">
            <FaRocket className="hero-icono-rosa" aria-hidden="true" />
            Delivery gratis
          </li>
          <li className="hero-dato">
            <FaStore className="hero-icono" aria-hidden="true" />
            Retiro en el local
          </li>
          <li className="hero-dato">
            <FaMapMarkerAlt className="hero-icono-rosa" aria-hidden="true" />
            Carmen de Areco
          </li>
        </ul>
      </div>
      {/* El alt va vacío porque la foto es un adorno: el producto está en el menú. */}
      <img
        className="hero-foto"
        src="/img/freezer-f2.webp"
        alt=""
        width="1200"
        height="900"
      />
    </section>
  )
}

export default Hero
