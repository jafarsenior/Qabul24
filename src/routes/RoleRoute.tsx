import { Navigate } from 'react-router-dom';
import type { ReactElement } from 'react';
import type { Role } from '../types';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from './ProtectedRoute';

export default function RoleRoute({ role, children }: { role: Role; children: ReactElement }) {
  const { user } = useAuth();
  return <ProtectedRoute>{user && user.role !== role ? <Navigate to="/" replace /> : children}</ProtectedRoute>;
}
