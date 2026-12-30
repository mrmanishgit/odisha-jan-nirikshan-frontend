// Presentational scaffold; behavior and accessibility to be implemented.
export default function FilterPanel({ children, className = '', ...props }) {
  return <section className={`filter-panel ${className}`} {...props}>{children}</section>;
}
