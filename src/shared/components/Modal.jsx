// Presentational scaffold; behavior and accessibility to be implemented.
export default function Modal({ children, className = '', ...props }) {
  return <dialog className={`modal ${className}`} {...props}>{children}</dialog>;
}
