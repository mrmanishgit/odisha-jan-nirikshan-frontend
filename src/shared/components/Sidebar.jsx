// Presentational scaffold; behavior and accessibility to be implemented.
export default function Sidebar({ children, className = '', ...props }) {
  return (
    <aside className={`sidebar ${className}`} {...props}>
      <div className="sidebar__inner">
        <h2 className="sidebar__title">Odisha Jan Nirikshan</h2>

        <nav className="sidebar__navigation">
          {children}
        </nav>
      </div>
    </aside>
  );
}