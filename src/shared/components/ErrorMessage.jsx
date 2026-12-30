// Presentational scaffold; behavior and accessibility to be implemented.
export default function ErrorMessage({ children, className = '', ...props }) {
  return <div className={`error-message ${className}`} {...props}>{children}</div>;
}
