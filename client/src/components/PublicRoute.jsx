import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from './Spinner';

/** Redirect logged-in users away from login/register */
export default function PublicRoute({ children }) {
  const { user, loading, isAdmin } = useAuth();

  if (loading) return <Spinner />;
  if (user) {
    return <Navigate to={isAdmin ? '/admin' : '/app/dashboard'} replace />;
  }
  return children;
}
