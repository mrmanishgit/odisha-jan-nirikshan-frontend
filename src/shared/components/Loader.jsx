// Presentational scaffold; behavior and accessibility to be implemented.
export default function Loader({ children, className = '', ...props }) {
  return <div className={`loader ${className}`} {...props}>{children}</div>;
}
