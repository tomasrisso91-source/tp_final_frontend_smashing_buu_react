import useOrderForm from '../../hooks/useOrderForm'
import { formatearPrecio } from '../../utils/formatearPrecio'
import Boton from '../Boton/Boton'
import FormField from '../FormField/FormField'
import OptionCard from '../OptionCard/OptionCard'
import './OrderForm.css'

// Formulario del pedido. Cuando los datos son válidos, avisa con onConfirmar.
// Recibe el total solo para mostrarlo en el botón.
function OrderForm({ total, onConfirmar }) {
  const { valores, errores, handleChange, handleSubmit } = useOrderForm(onConfirmar)

  return (
    <form className="order-form" onSubmit={handleSubmit}>
      <h2 className="order-form-titulo">Tus datos</h2>

      <div className="order-form-contacto">
        <FormField
          nombre="nombre"
          etiqueta="Nombre"
          valor={valores.nombre}
          error={errores.nombre}
          autoComplete="name"
          onChange={handleChange}
        />
        <FormField
          nombre="telefono"
          etiqueta="Teléfono"
          tipo="tel"
          valor={valores.telefono}
          error={errores.telefono}
          autoComplete="tel"
          onChange={handleChange}
        />
      </div>

      <fieldset className="order-form-entrega">
        <legend className="order-form-pregunta">¿Cómo lo recibís?</legend>
        <div className="order-form-opciones">
          <OptionCard
            nombre="entrega"
            valor="retiro"
            elegida={valores.entrega === 'retiro'}
            titulo="Retiro"
            detalle="en el local"
            onChange={handleChange}
          />
          <OptionCard
            nombre="entrega"
            valor="envio"
            elegida={valores.entrega === 'envio'}
            titulo="Envío"
            detalle="a domicilio"
            onChange={handleChange}
          />
        </div>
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

      <Boton type="submit">Confirmar pedido · {formatearPrecio(total)}</Boton>
    </form>
  )
}

export default OrderForm
