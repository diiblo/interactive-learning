import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './AuthProvider';
export function ProtectedRoute() {
  const {user,loading}=useAuth();
  const location=useLocation();
  if(loading)return <p role="status">Vérification de session…</p>;
  if(!user)return <Navigate to="/connexion" state={{from:location.pathname}} replace/>;
  return <Outlet/>;
}
export function AdminRoute() {
  const {user}=useAuth();
  if(user?.role!=='admin')return <Navigate to="/interdit" replace/>;
  return <Outlet/>;
}
