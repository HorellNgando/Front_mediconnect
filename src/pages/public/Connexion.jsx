import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaLock, FaFacebook, FaGoogle, FaTwitter, FaEye, FaEyeSlash } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const Connexion = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setError('');
      setLoading(true);
      const result = await login(formData.email, formData.password);
      if (result.success) {
        navigate('/tableau-de-bord');
      } else {
        setError('Identifiants incorrects. Veuillez réessayer.');
      }
    } catch (error) {
      setError('Une erreur est survenue lors de la connexion');
      console.error('Erreur de connexion:', error);
    }
    setLoading(false);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const socialProviders = [
    { icon: <FaFacebook className="h-5 w-5" />, name: 'Facebook', color: 'hover:bg-blue-50 hover:border-blue-300' },
    { icon: <FaGoogle className="h-5 w-5" />, name: 'Google', color: 'hover:bg-red-50 hover:border-red-300' },
    { icon: <FaTwitter className="h-5 w-5" />, name: 'Twitter', color: 'hover:bg-sky-50 hover:border-sky-300' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-md">
        {/* Logo/Brand Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl shadow-lg mb-4">
            <div className="w-8 h-8 bg-white rounded-md transform rotate-45"></div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Welcome Back
          </h1>
          <p className="mt-2 text-gray-500 text-sm md:text-base">
            Reconnectez-vous à votre espace personnel
          </p>
        </div>

        {/* Card Container */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="p-6 md:p-8">
            {error && (
              <div className="mb-6 animate-fade-in">
                <div className="flex items-start p-4 bg-red-50 rounded-xl border border-red-100">
                  <div className="flex-shrink-0 mt-0.5">
                    <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
                      <svg className="w-3 h-3 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-3 flex-1">
                    <p className="text-sm font-medium text-red-800">{error}</p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                id="email"
                label="Adresse email"
                type="email"
                placeholder="votre@email.com"
                value={formData.email}
                onChange={handleChange}
                required
                startIcon={<FaUser className="h-4 w-4 text-gray-400" />}
                className="transform transition-all duration-300 hover:scale-[1.01]"
              />

              <Input
                id="password"
                label="Mot de passe"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
                startIcon={<FaLock className="h-4 w-4 text-gray-400" />}
                endIcon={
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
                  </button>
                }
                className="transform transition-all duration-300 hover:scale-[1.01]"
              />

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="rememberMe"
                    type="checkbox"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded transition-all duration-200 cursor-pointer hover:ring-2 hover:ring-primary-200"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700 cursor-pointer hover:text-gray-900 transition-colors">
                    Se souvenir de moi
                  </label>
                </div>

                <Link
                  to="/mot-de-passe-oublie"
                  className="text-sm font-medium text-primary-600 hover:text-primary-500 transition-colors duration-200 hover:underline"
                >
                  Mot de passe oublié ?
                </Link>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={loading}
                className="mt-2 transform transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-lg"
              >
                {loading ? 'Connexion en cours...' : 'Se connecter'}
              </Button>
            </form>

            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500 font-medium">
                    Ou continuez avec
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {socialProviders.map((provider, index) => (
                  <div key={index}>
                    <a
                      href="#"
                      className={`w-full inline-flex justify-center items-center py-3 px-4 border border-gray-200 rounded-xl shadow-sm bg-white text-sm font-medium text-gray-700 hover:text-gray-900 ${provider.color} transition-all duration-300 hover:scale-105 hover:shadow-md`}
                    >
                      <span className="sr-only">Se connecter avec {provider.name}</span>
                      {provider.icon}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-center text-sm text-gray-600">
                Pas encore de compte ?{' '}
                <Link
                  to="/inscription"
                  className="font-semibold text-primary-600 hover:text-primary-500 transition-colors duration-200 hover:underline"
                >
                  Créer un compte
                </Link>
              </p>
            </div>
          </div>
          
          {/* Decorative Bottom Border */}
          <div className="h-1 bg-gradient-to-r from-primary-500 via-primary-400 to-primary-300"></div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-400">
            En vous connectant, vous acceptez nos{' '}
            <a href="#" className="text-gray-500 hover:text-gray-700 underline">conditions d'utilisation</a>
            {' '}et notre{' '}
            <a href="#" className="text-gray-500 hover:text-gray-700 underline">politique de confidentialité</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Connexion;