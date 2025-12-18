import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Vérifier si l'utilisateur est connecté au chargement
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      setCurrentUser(user);
    }
    setLoading(false);
  }, []);

  // Fonction de connexion
  const login = async (email, password) => {
    // Ici, vous devriez faire un appel API pour vérifier les identifiants
    // Pour l'instant, on simule une connexion réussie
    const user = { 
      id: '1', 
      email, 
      name: 'Jean Dupont',
      role: 'patient',
      token: 'dummy-jwt-token'
    };
    
    setCurrentUser(user);
    localStorage.setItem('user', JSON.stringify(user));
    return user;
  };

  // Fonction d'inscription
  const signup = async (userData) => {
    // Ici, vous devriez faire un appel API pour créer un nouvel utilisateur
    // Pour l'instant, on simule une inscription réussie
    const user = { 
      id: '1', 
      ...userData,
      role: 'patient',
      token: 'dummy-jwt-token'
    };
    
    setCurrentUser(user);
    localStorage.setItem('user', JSON.stringify(user));
    return user;
  };

  // Fonction de déconnexion
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('user');
    navigate('/connexion');
  };

  // Vérifier si l'utilisateur est authentifié
  const isAuthenticated = () => {
    return !!currentUser;
  };

  // Vérifier si l'utilisateur a un rôle spécifique
  const hasRole = (role) => {
    return currentUser?.role === role;
  };

  const value = {
    currentUser,
    login,
    signup,
    logout,
    isAuthenticated,
    hasRole
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
