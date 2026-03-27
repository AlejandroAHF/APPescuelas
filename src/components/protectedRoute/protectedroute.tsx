import { Navigate, Outlet } from 'react-router-dom';

interface Props {
  allowedRoles?: string[];
  userRole?: string;
}

export const ProtectedRoute = ({ allowedRoles, userRole }: Props) => {
  const token = localStorage.getItem('token');

  // 1. Si no hay token, al login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // 2. Si hay roles definidos y el del usuario no está incluido
  if (allowedRoles && userRole && !allowedRoles.includes(userRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  // 3. Si todo está bien, renderiza los componentes hijos
  return <Outlet />;
};