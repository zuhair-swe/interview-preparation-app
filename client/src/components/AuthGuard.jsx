import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from './Spinner';

/**
 * @param {'user' | 'admin'} role - Which role may access this route tree
 */
export default function AuthGuard({ children, role }) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner />;
  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  if (role === 'admin' && !isAdmin) {
    return <Navigate to="/app/dashboard" replace />;
  }
  if (role === 'user' && isAdmin) {
    return <Navigate to="/admin" replace />;
  }
  return children;
}
