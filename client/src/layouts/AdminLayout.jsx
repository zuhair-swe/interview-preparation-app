import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="app admin-app">
      <aside className="admin-sidebar">
        <Link to="/admin" className="logo admin-logo">
          <span className="logo-icon">◆</span> Admin
        </Link>
        <p className="admin-role">Content management</p>
        <nav className="admin-nav">
          <NavLink to="/admin" end>
            Overview
          </NavLink>
          <NavLink to="/admin/questions">Questions</NavLink>
          <NavLink to="/admin/users">Users</NavLink>
        </nav>
        <div className="admin-sidebar-footer">
          <p className="admin-user">{user?.name}</p>
          <Link to="/" className="btn btn-ghost btn-sm">
            Public site
          </Link>
          <button type="button" className="btn btn-ghost btn-sm" onClick={logout}>
            Logout
          </button>
        </div>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <h2>PrepForge Administration</h2>
        </header>
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
