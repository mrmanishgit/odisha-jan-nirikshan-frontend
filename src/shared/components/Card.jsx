// Presentational scaffold; behavior and accessibility to be implemented.
export default function Card({ children, className = '', ...props }) {
  return <section className={`card ${className}`} {...props}>{children}</section>;
}
