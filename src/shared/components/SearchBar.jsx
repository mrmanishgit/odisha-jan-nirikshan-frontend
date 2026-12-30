// Presentational scaffold; behavior and accessibility to be implemented.
export default function SearchBar({ children, className = '', ...props }) {
  return <div className={`search-bar ${className}`} {...props}>{children}</div>;
}
