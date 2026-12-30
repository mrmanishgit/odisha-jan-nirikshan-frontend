// Presentational scaffold; behavior and accessibility to be implemented.
export default function EmptyState({ children, className = '', ...props }) {
  return <div className={`empty-state ${className}`} {...props}>{children}</div>;
}
