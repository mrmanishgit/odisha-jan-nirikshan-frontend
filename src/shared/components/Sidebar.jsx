// Presentational scaffold; behavior and accessibility to be implemented.
export default function Sidebar({ children, className = '', ...props }) {
  return <aside className={`sidebar ${className}`} {...props}>{children}</aside>;
}
