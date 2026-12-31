import { Link } from "react-router-dom";
import { pages } from "../../config/pages";

export default function Navigation() {
  return (
    <nav
      className="app-navigation"
      aria-label="Main navigation"
    >
      <Link to="/" className="nav-home">
        Home
      </Link>

      <details className="module-menu">
        <summary>All screens</summary>

        <div className="module-menu__content">
          {pages.map((page) => (
            <Link key={page.path} to={page.path}>
              {page.title}
            </Link>
          ))}
        </div>
      </details>
    </nav>
  );
}