import { Link } from 'react-router-dom';
import { pages } from '../../config/pages';
export default function Navigation() {
  return <nav className="app-navigation" aria-label="Prototype navigation">
    <Link to="/" className="brand">Odisha Jan Nirikshan</Link>
    <details className="module-menu"><summary>All screens</summary>
      <div className="module-menu__content">{pages.map(p => <Link key={p.path} to={p.path}>{p.title}</Link>)}</div>
    </details></nav>;
}
