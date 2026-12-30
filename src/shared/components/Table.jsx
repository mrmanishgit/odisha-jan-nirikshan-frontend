// Presentational scaffold; behavior and accessibility to be implemented.
export default function Table({ children, className = '', ...props }) {
  return <table className={`table ${className}`} {...props}>{children}</table>;
}
