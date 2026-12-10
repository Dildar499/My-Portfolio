function Loader({ label = "Loading..." }) {
  return (
    <div className="dash-loader" role="status">
      <span className="dash-loader__spinner" />
      <span>{label}</span>
    </div>
  );
}

export default Loader;
