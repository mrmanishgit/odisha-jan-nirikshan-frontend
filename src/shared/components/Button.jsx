// Presentational scaffold; behavior and accessibility to be implemented.
export default function Button({ children, className = '', ...props }) {
  return <button className={`button ${className}`} {...props}>{children}</button>;
}
