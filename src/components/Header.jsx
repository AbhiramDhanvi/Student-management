/**
 * Header Component
 * Sticky glassmorphic header with branding and status badges.
 * Uses: JSX, props.
 *
 * @param {Object} props
 * @param {number} props.studentCount - Number of students currently registered
 */
function Header({ studentCount }) {
  return (
    <header className="header" id="app-header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="header-logo" aria-hidden="true">SV</div>
          <h1 className="header-title">
            Student<span>Vault</span>
          </h1>
        </div>

        <div className="header-badges">
          <span className="badge badge--success" id="badge-react">
            <span aria-hidden="true">⚛️</span> Built with React
          </span>
          <span className="badge badge--warning" id="badge-records">
            <span aria-hidden="true">📁</span> {studentCount} Records
          </span>
          <span className="badge badge--info" id="badge-status">
            <span aria-hidden="true">🟢</span> System Active
          </span>
        </div>
      </div>
    </header>
  );
}

export default Header;
