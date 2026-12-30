// Presentational scaffold; behavior and accessibility to be implemented.
export default function Footer({ children, className = '', ...props }) {
  return <footer className={`footer ${className}`} {...props}>{children}</footer>;
}
