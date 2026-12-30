// Presentational scaffold; behavior and accessibility to be implemented.
export default function StatusBadge({ children, className = '', ...props }) {
  return <span className={`status-badge ${className}`} {...props}>{children}</span>;
}
