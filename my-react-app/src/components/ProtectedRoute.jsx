import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, isAdmin } = useAuth();

  // Si la route nécessite d'être admin
  if (adminOnly) {
    if (!isAuthenticated()) {
      // Pas connecté -> redirection vers login
      return <Navigate to="/login" replace />;
    }
    if (!isAdmin()) {
      // Connecté mais pas admin -> redirection vers home
      return <Navigate to="/" replace />;
    }
  }

  // Si la route nécessite juste d'être connecté
  if (!adminOnly && !isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  // Autorisé à accéder
  return children;
};

export default ProtectedRoute;