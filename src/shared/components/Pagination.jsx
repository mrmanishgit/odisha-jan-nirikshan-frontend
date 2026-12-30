// Presentational scaffold; behavior and accessibility to be implemented.
export default function Pagination({ children, className = '', ...props }) {
  return <nav className={`pagination ${className}`} {...props}>{children}</nav>;
}
