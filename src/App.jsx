import { Route, Routes } from 'react-router'
import Header from './Components/Header/Header'
import { ProductDetailContextProvider } from './Context/ProductDetailContext'
import MenuScreen from './Screens/MenuScreen/MenuScreen'
import NotFoundScreen from './Screens/NotFoundScreen/NotFoundScreen'
import ProductDetailScreen from './Screens/ProductDetailScreen/ProductDetailScreen'

// Componente principal: el encabezado queda fijo y, según la dirección,
// Routes elige qué pantalla mostrar.
function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<MenuScreen />} />

        {/* El contexto envuelve solo a la ruta del detalle. */}
        <Route element={<ProductDetailContextProvider />}>
          <Route path="/producto/:producto_id" element={<ProductDetailScreen />} />
        </Route>

        {/* El asterisco atrapa cualquier otra dirección. */}
        <Route path="*" element={<NotFoundScreen />} />
      </Routes>
    </>
  )
}

export default App
