import { Link } from 'react-router-dom';
export default function PageShell({ title, className }) {
  return <main className={`page-shell ${className}`}><h1 className="page-title">{title}</h1>
    <p className="page-placeholder">UI placeholder — implementation pending.</p>
    <Link className="back-home" to="/">Back to home</Link></main>;
}
