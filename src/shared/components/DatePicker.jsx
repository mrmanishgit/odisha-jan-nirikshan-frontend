// Presentational scaffold; behavior and accessibility to be implemented.
export default function DatePicker({ children, className = '', ...props }) {
  return <input className={`date-picker ${className}`} {...props} />;
}
