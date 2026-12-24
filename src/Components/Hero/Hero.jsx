import './Hero.css'

// Portada del menú: presenta la tienda. Siempre muestra lo mismo,
// por eso no recibe props ni tiene estado.
function Hero() {
  return (
    <section className="hero">
      <div className="hero-textos">
        <h1 className="hero-titulo">Smash burgers con poder sayajin</h1>
        <p className="hero-frase">Uno, dos o tres medallones: elegí tu burger y subí de fase.</p>
      </div>
      {/* El alt va vacío porque la foto es un adorno: el producto está en el menú. */}
      <img
        className="hero-foto"
        src="/img/goku-dios.webp"
        alt=""
        width="1200"
        height="900"
      />
    </section>
  )
}

export default Hero
