import './App.css'

// Componente principal. Por ahora muestra una pantalla provisoria:
// en la etapa 1 la reemplaza el menú.
function App() {
  return (
    <main className="inicio">
      <img
        className="inicio-logo"
        src="/img/logo.webp"
        alt="Logo de Smashing Buu"
      />
      <h1 className="inicio-titulo">Smashing Buu</h1>
      <p className="inicio-texto">Estamos preparando el menú.</p>
    </main>
  )
}

export default App
