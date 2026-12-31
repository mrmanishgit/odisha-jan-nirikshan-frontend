import { Link } from "react-router-dom";

export default function Header({
  children,
  className = "",
  ...props
}) {
  return (
    <header className={`header ${className}`} {...props}>
      <div className="header__inner">
        <Link to="/" className="header__brand">
          <span className="header__logo" aria-hidden="true">
            OJN
          </span>

          <span className="header__brand-text">
            <strong>Odisha Jan Nirikshan</strong>
            <small>Project Monitoring System</small>
          </span>
        </Link>

        <div className="header__actions">
          {children}
        </div>
      </div>
    </header>
  );
}