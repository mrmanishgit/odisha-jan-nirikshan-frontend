// Presentational scaffold; behavior and accessibility to be implemented.
export default function Select({ children, className = '', ...props }) {
  return <select className={`select ${className}`} {...props}>{children}</select>;
}
