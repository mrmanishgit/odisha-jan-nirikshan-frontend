// Presentational scaffold; behavior and accessibility to be implemented.
export default function FormField({ children, className = '', ...props }) {
  return <div className={`form-field ${className}`} {...props}>{children}</div>;
}
