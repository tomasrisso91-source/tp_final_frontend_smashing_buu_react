import { Route, Routes } from 'react-router'
import AddedNotice from './Components/AddedNotice/AddedNotice'
import CartBar from './Components/CartBar/CartBar'
import Footer from './Components/Footer/Footer'
import Header from './Components/Header/Header'
import { ProductDetailContextProvider } from './Context/ProductDetailContext'
import ConfirmationScreen from './Screens/ConfirmationScreen/ConfirmationScreen'
import MenuScreen from './Screens/MenuScreen/MenuScreen'
import NotFoundScreen from './Screens/NotFoundScreen/NotFoundScreen'
import OrderScreen from './Screens/OrderScreen/OrderScreen'
import ProductDetailScreen from './Screens/ProductDetailScreen/ProductDetailScreen'
import './App.css'

// Componente principal: el encabezado, el pie y la barra del pedido están siempre;
// en el medio, Routes elige qué pantalla mostrar según la dirección.
function App() {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<MenuScreen />} />

        {/* El contexto envuelve solo a la ruta del detalle. */}
        <Route element={<ProductDetailContextProvider />}>
          <Route path="/producto/:producto_id" element={<ProductDetailScreen />} />
        </Route>

        <Route path="/pedido" element={<OrderScreen />} />
        <Route path="/pedido/confirmado" element={<ConfirmationScreen />} />

        {/* El asterisco atrapa cualquier otra dirección. */}
        <Route path="*" element={<NotFoundScreen />} />
      </Routes>
      <Footer />
      <CartBar />
      <AddedNotice />
    </div>
  )
}

export default App
