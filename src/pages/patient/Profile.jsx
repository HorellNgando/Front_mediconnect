import React, { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  UserCircleIcon, 
  PencilIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ShieldCheckIcon,
  ArrowLeftIcon,
  CameraIcon,
  CheckIcon,
  XMarkIcon,
  ChevronRightIcon,
  DocumentTextIcon,
  IdentificationIcon
} from '@heroicons/react/24/outline';

const Profile = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [isEditing, setIsEditing] = useState(false);
  
  // Données du profil
  const [userData, setUserData] = useState({
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'jean.dupont@example.com',
    phone: '+33 6 12 34 56 78',
    address: '123 Rue de la République',
    postalCode: '75001',
    city: 'Paris',
    country: 'France',
    birthDate: '1985-03-15',
    insuranceNumber: '2 85 03 15 123 456 12',
    profileImage: 'https://randomuser.me/api/portraits/men/1.jpg',
    lastLogin: 'Aujourd\'hui à 09:30'
  });

  const [formData, setFormData] = useState({ ...userData });
  const [previewImage, setPreviewImage] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUserData(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(userData);
    setIsEditing(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          <ArrowLeftIcon className="h-4 w-4 mr-1" />
          Retour
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {/* En-tête du profil */}
        <div className="relative bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-8 sm:px-8 md:px-10">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80')] opacity-10"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-4 md:space-x-6">
              <div className="relative group">
                <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-white shadow-lg overflow-hidden">
                  {userData.profileImage ? (
                    <img 
                      src={userData.profileImage} 
                      alt={`${userData.firstName} ${userData.lastName}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-blue-100 flex items-center justify-center">
                      <UserCircleIcon className="h-16 w-16 text-blue-400" />
                    </div>
                  )}
                </div>
                <button 
                  className="absolute -bottom-2 -right-2 bg-blue-600 hover:bg-blue-700 rounded-full p-2 text-white shadow-md transition-all duration-200 transform hover:scale-110"
                  onClick={() => document.getElementById('profileImage').click()}
                >
                  <CameraIcon className="h-4 w-4" />
                  <input type="file" id="profileImage" className="hidden" accept="image/*" />
                </button>
              </div>
              
              <div className="text-white">
                <h1 className="text-2xl md:text-3xl font-bold">
                  {userData.firstName} {userData.lastName}
                </h1>
                <p className="text-blue-100 text-sm md:text-base">
                  Membre depuis 2020 • Dernière connexion: {userData.lastLogin}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500 bg-opacity-20 text-blue-100">
                    <ShieldCheckIcon className="h-3.5 w-3.5 mr-1" />
                    Compte vérifié
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500 bg-opacity-20 text-green-100">
                    <CheckIcon className="h-3.5 w-3.5 mr-1" />
                    Actif
                  </span>
                </div>
              </div>
            </div>
            
            <div className="mt-4 md:mt-0">
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-blue-700 bg-white hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                >
                  <PencilIcon className="-ml-1 mr-2 h-4 w-4" />
                  Modifier le profil
                </button>
              ) : (
                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Enregistrer les modifications
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Détails du profil */}
        <div className="px-6 py-8 sm:px-8 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Colonne de gauche - Informations personnelles */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                  <h3 className="text-lg font-medium text-gray-900 flex items-center">
                    <IdentificationIcon className="h-5 w-5 mr-2 text-blue-500" />
                    Informations personnelles
                  </h3>
                </div>
                
                <div className="p-6">
                  {isEditing ? (
                    <form className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                            Prénom <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                            required
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                            Nom <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                            required
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                            Email <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                            required
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                            Téléphone
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="birthDate" className="block text-sm font-medium text-gray-700 mb-1">
                            Date de naissance
                          </label>
                          <input
                            type="date"
                            id="birthDate"
                            name="birthDate"
                            value={formData.birthDate}
                            onChange={handleInputChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                          />
                        </div>
                      </div>
                    </form>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Nom complet</p>
                        <p className="text-gray-900">{userData.firstName} {userData.lastName}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Email</p>
                        <a href={`mailto:${userData.email}`} className="text-blue-600 hover:underline">
                          {userData.email}
                        </a>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Téléphone</p>
                        <a href={`tel:${userData.phone.replace(/\s+/g, '')}`} className="text-gray-900 hover:text-blue-600">
                          {userData.phone}
                        </a>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-500">Date de naissance</p>
                        <p className="text-gray-900">
                          {new Date(userData.birthDate).toLocaleDateString('fr-FR', {
                            day: '2-digit',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                  <h3 className="text-lg font-medium text-gray-900 flex items-center">
                    <MapPinIcon className="h-5 w-5 mr-2 text-blue-500" />
                    Adresse
                  </h3>
                </div>
                
                <div className="p-6">
                  {isEditing ? (
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                          Adresse
                        </label>
                        <input
                          type="text"
                          id="address"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 mb-1">
                            Code postal
                          </label>
                          <input
                            type="text"
                            id="postalCode"
                            name="postalCode"
                            value={formData.postalCode}
                            onChange={handleInputChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                          />
                        </div>
                        <div>
                          <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                            Ville
                          </label>
                          <input
                            type="text"
                            id="city"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
                          Pays
                        </label>
                        <select
                          id="country"
                          name="country"
                          value={formData.country}
                          onChange={handleInputChange}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        >
                          <option value="France">France</option>
                          <option value="Belgique">Belgique</option>
                          <option value="Suisse">Suisse</option>
                          <option value="Luxembourg">Luxembourg</option>
                          <option value="Canada">Canada</option>
                        </select>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <p className="text-gray-900">{userData.address}</p>
                      <p className="text-gray-900">
                        {userData.postalCode} {userData.city}
                      </p>
                      <p className="text-gray-600">{userData.country}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Colonne de droite - Informations d'assurance */}
            <div className="space-y-6">
              <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                  <h3 className="text-lg font-medium text-gray-900 flex items-center">
                    <ShieldCheckIcon className="h-5 w-5 mr-2 text-blue-500" />
                    Informations d'assurance
                  </h3>
                </div>
                
                <div className="p-6">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-gray-500">Numéro de sécurité sociale</p>
                      <p className="mt-1 font-mono text-gray-900">{userData.insuranceNumber}</p>
                      <p className="mt-1 text-xs text-gray-500">Dernière mise à jour: 15/06/2023</p>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-100">
                      <p className="text-sm font-medium text-gray-500">Statut</p>
                      <div className="mt-1 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <CheckIcon className="-ml-0.5 mr-1.5 h-3 w-3" />
                        Couverture active
                      </div>
                      <p className="mt-2 text-sm text-gray-600">
                        Votre couverture est active jusqu'au 31/12/2024
                      </p>
                    </div>
                    
                    <div className="pt-4">
                      <Link
                        to="/patient/assurance"
                        className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
                      >
                        Voir les détails de mon assurance
                        <ChevronRightIcon className="ml-1 h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                  <h3 className="text-lg font-medium text-gray-900 flex items-center">
                    <DocumentTextIcon className="h-5 w-5 mr-2 text-blue-500" />
                    Documents importants
                  </h3>
                </div>
                
                <div className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <DocumentTextIcon className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="ml-4">
                        <h4 className="text-sm font-medium text-gray-900">Contrat d'assurance</h4>
                        <p className="text-sm text-gray-500">PDF • 1.2 MB</p>
                        <div className="mt-1">
                          <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-500">
                            Télécharger
                          </a>
                        </div>
                      </div>
                    </div>
                    
                    <div className="border-t border-gray-100 pt-4">
                      <Link
                        to="/patient/documents"
                        className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
                      >
                        Voir tous les documents
                        <ChevronRightIcon className="ml-1 h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <ShieldCheckIcon className="h-5 w-5 text-blue-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-blue-800">Vos données sont sécurisées</h3>
                    <div className="mt-2 text-sm text-blue-700">
                      <p>
                        Nous utilisons un chiffrement de bout en bout pour protéger vos informations personnelles.
                      </p>
                    </div>
                    <div className="mt-3">
                      <Link to="/confidentialite" className="text-sm font-medium text-blue-700 hover:text-blue-600">
                        En savoir plus <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;