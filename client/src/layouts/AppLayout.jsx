import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="app student-app">
      <header className="header header-student">
        <Link to="/app/dashboard" className="logo">
          <span className="logo-icon">◆</span> PrepForge
        </Link>
        <nav className="nav">
          <NavLink to="/app/dashboard" end>
            Dashboard
          </NavLink>
          <NavLink to="/app/practice">Practice</NavLink>
          <NavLink to="/app/quiz">Mock Quiz</NavLink>
          <NavLink to="/app/favorites">Favorites</NavLink>
          <NavLink to="/app/history">Quiz History</NavLink>
          <NavLink to="/app/coach">AI Coach</NavLink>
        </nav>
        <div className="header-auth">
          <span className="user-badge">{user?.name}</span>
          <Link to="/browse" className="btn btn-ghost btn-sm">
            Browse
          </Link>
          <button type="button" className="btn btn-ghost btn-sm" onClick={logout}>
            Logout
          </button>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
