// Presentational scaffold; behavior and accessibility to be implemented.
export default function Input({ children, className = '', ...props }) {
  return <input className={`input ${className}`} {...props} />;
}
