// Presentational scaffold; behavior and accessibility to be implemented.
export default function ConfirmDialog({ children, className = '', ...props }) {
  return <dialog className={`confirm-dialog ${className}`} {...props}>{children}</dialog>;
}
