import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { currentUser } = useAuth();
  const location = useLocation();

  if (!currentUser) {
    // Rediriger vers la page de connexion avec l'URL de redirection
    return <Navigate to="/connexion" state={{ from: location }} replace />;
  }

  return children;
};

export default PrivateRoute;
