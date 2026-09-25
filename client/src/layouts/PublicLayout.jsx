import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PublicLayout() {
  const { user, isAdmin } = useAuth();

  return (
    <div className="app public-app">
      <header className="header">
        <Link to="/" className="logo">
          <span className="logo-icon">◆</span> PrepForge
        </Link>
        <nav className="nav">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/browse">Question Bank</NavLink>
        </nav>
        <div className="header-auth">
          {user ? (
            <Link
              to={isAdmin ? '/admin' : '/app/dashboard'}
              className="btn btn-primary"
            >
              {isAdmin ? 'Admin Panel' : 'My Dashboard'}
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost">
                Log in
              </Link>
              <Link to="/register" className="btn btn-primary">
                Start free
              </Link>
            </>
          )}
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <p>Built for freshers — practice, quiz, and land your first tech role.</p>
      </footer>
    </div>
  );
}
