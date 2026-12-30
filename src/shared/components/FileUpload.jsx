// Presentational scaffold; behavior and accessibility to be implemented.
export default function FileUpload({ children, className = '', ...props }) {
  return <div className={`file-upload ${className}`} {...props}>{children}</div>;
}
