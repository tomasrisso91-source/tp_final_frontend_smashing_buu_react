import './FormField.css'

// Un campo de texto con su etiqueta y, si hay, su mensaje de error.
// Con tipo="tel", el celular muestra el teclado de números.
function FormField({
  nombre,
  etiqueta,
  tipo = 'text',
  valor,
  error,
  autoComplete,
  onChange,
}) {
  const idError = `${nombre}-error`

  return (
    <div className="form-field">
      <label htmlFor={nombre}>{etiqueta}</label>
      {/* value y onChange lo hacen controlado: muestra siempre el estado. */}
      <input
        className="form-field-input"
        type={tipo}
        id={nombre}
        name={nombre}
        value={valor}
        onChange={onChange}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? idError : undefined}
      />
      {error && (
        <p className="form-field-error" id={idError}>
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
