import { FaRocket, FaStore } from 'react-icons/fa'
import useOrderForm from '../../hooks/useOrderForm'
import Boton from '../Boton/Boton'
import FormField from '../FormField/FormField'
import OptionCard from '../OptionCard/OptionCard'
import './OrderForm.css'

// Formulario del pedido. Cuando los datos son válidos, avisa con onConfirmar.
function OrderForm({ onConfirmar }) {
  const { valores, errores, handleChange, handleSubmit } = useOrderForm(onConfirmar)

  return (
    <form className="order-form" onSubmit={handleSubmit}>
      <h2 className="order-form-titulo">Tus datos</h2>

      <FormField
        nombre="nombre"
        etiqueta="Nombre"
        valor={valores.nombre}
        error={errores.nombre}
        autoComplete="name"
        onChange={handleChange}
      />

      <fieldset className="order-form-entrega">
        <legend className="order-form-pregunta">¿Cómo lo recibís?</legend>
        <OptionCard
          nombre="entrega"
          valor="retiro"
          elegida={valores.entrega === 'retiro'}
          icono={<FaStore />}
          onChange={handleChange}
        >
          Retiro en el local
        </OptionCard>
        <OptionCard
          nombre="entrega"
          valor="envio"
          elegida={valores.entrega === 'envio'}
          icono={<FaRocket />}
          onChange={handleChange}
        >
          Envío a domicilio
        </OptionCard>
      </fieldset>

      {valores.entrega === 'envio' && (
        <FormField
          nombre="direccion"
          etiqueta="Dirección"
          valor={valores.direccion}
          error={errores.direccion}
          autoComplete="street-address"
          onChange={handleChange}
        />
      )}

      <FormField
        nombre="aclaraciones"
        etiqueta="Aclaraciones (opcional)"
        valor={valores.aclaraciones}
        onChange={handleChange}
      />

      <Boton type="submit">Confirmar pedido</Boton>
    </form>
  )
}

export default OrderForm
