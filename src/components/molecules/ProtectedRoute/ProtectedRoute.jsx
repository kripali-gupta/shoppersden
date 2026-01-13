import React, { use } from 'react';

import './ProtectedRoute.css';
import { useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '../AuthProvider/AuthProvider';


function ProtectedRoute({ children }) {
  const location = useLocation();
  const { isAuthenticated, loading } = useAuth()

  if (loading) return;
  console.log(" jj ",isAuthenticated)
  return (
    <div className="ProtectedRoute">
      {isAuthenticated ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />}
    </div>
  );
}


export default ProtectedRoute;