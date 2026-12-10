function EmptyState({ title = "Nothing here yet", message, action }) {
  return (
    <div className="dash-empty">
      <div className="dash-empty__icon">✦</div>
      <h3>{title}</h3>
      {message && <p>{message}</p>}
      {action}
    </div>
  );
}

export default EmptyState;
