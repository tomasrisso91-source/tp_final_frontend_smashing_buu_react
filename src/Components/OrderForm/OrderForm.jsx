import useOrderForm from '../../hooks/useOrderForm'
import FormField from '../FormField/FormField'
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
        <legend>¿Cómo lo recibís?</legend>
        <label className="order-form-opcion">
          <input
            type="radio"
            name="entrega"
            value="retiro"
            checked={valores.entrega === 'retiro'}
            onChange={handleChange}
          />
          Retiro en el local
        </label>
        <label className="order-form-opcion">
          <input
            type="radio"
            name="entrega"
            value="envio"
            checked={valores.entrega === 'envio'}
            onChange={handleChange}
          />
          Envío a domicilio
        </label>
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

      <button className="order-form-boton" type="submit">
        Confirmar pedido
      </button>
    </form>
  )
}

export default OrderForm
