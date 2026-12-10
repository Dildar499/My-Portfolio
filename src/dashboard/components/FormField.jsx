function FormField({ label, htmlFor, error, hint, children, className = "" }) {
  return (
    <div className={`dash-field ${className}`.trim()}>
      {label && <label htmlFor={htmlFor}>{label}</label>}
      {children}
      {hint && !error && <small className="dash-field__hint">{hint}</small>}
      {error && <small className="dash-field__error">{error}</small>}
    </div>
  );
}

export default FormField;
