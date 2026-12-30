// Presentational scaffold; behavior and accessibility to be implemented.
export default function ChartCard({ children, className = '', ...props }) {
  return <section className={`chart-card ${className}`} {...props}>{children}</section>;
}
