// Presentational scaffold; behavior and accessibility to be implemented.
export default function Breadcrumb({ children, className = '', ...props }) {
  return <nav className={`breadcrumb ${className}`} {...props}>{children}</nav>;
}
