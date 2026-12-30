// Presentational scaffold; behavior and accessibility to be implemented.
export default function MapView({ children, className = '', ...props }) {
  return <div className={`map-view ${className}`} {...props}>{children}</div>;
}
