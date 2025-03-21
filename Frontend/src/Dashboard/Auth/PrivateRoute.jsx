import { Navigate } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useAuth(); // ✅ Use this instead of currentUser

  if (!isAuthenticated) {
    console.log('Not authenticated, redirecting...');
    return <Navigate to="/login" replace />;
  }

  console.log('Authenticated, rendering child routes');
  return children;
};

export default PrivateRoute;
