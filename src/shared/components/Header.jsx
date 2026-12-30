// Presentational scaffold; behavior and accessibility to be implemented.
export default function Header({ children, className = '', ...props }) {
  return <header className={`header ${className}`} {...props}>{children}</header>;
}
