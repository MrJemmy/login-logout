import { Navigate, Outlet } from 'react-router';
import useAuth from '../hooks/useAuth';

const ProtectedRoute = () => {
  const { auth } = useAuth();

  const authenticated = auth?.username

  return authenticated ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
