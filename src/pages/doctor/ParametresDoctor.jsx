import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  UserCircleIcon,
  LockClosedIcon,
  BellIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  DocumentTextIcon,
  CheckIcon,
  XMarkIcon,
  PencilIcon,
  PhotoIcon,
  TrashIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline';

// Import des composants d'onglets
import ProfilTab from './settings/ProfilTab';
import SecuriteTab from './settings/SecuriteTab';
import NotificationsTab from './settings/NotificationsTab';
import FacturationTab from './settings/FacturationTab';
import ConfidentialiteTab from './settings/ConfidentialiteTab';
import PreferenceTab from './settings/PreferenceTab';

const ParametresDoctor = () => {
  const [activeTab, setActiveTab] = useState('profil');
  const [userData, setUserData] = useState({
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'jean.dupont@example.com',
    phone: '+33 6 12 34 56 78',
    speciality: 'Médecin généraliste',
    bio: 'Médecin généraliste avec plus de 10 ans d\'expérience.',
    address: '123 Rue de la République',
    city: 'Paris',
    postalCode: '75001',
    country: 'France',
    rpps: '12345678901',
    adeli: '123456789'
  });

  const updateUserData = (newData) => {
    setUserData(prev => ({
      ...prev,
      ...newData
    }));
    // Ici, vous pourriez ajouter un appel API pour mettre à jour les données
  };

  const tabs = [
    { id: 'profil', name: 'Profil', icon: <UserCircleIcon className="h-5 w-5" /> },
    { id: 'securite', name: 'Sécurité', icon: <ShieldCheckIcon className="h-5 w-5" /> },
    { id: 'notifications', name: 'Notifications', icon: <BellIcon className="h-5 w-5" /> },
    { id: 'facturation', name: 'Facturation', icon: <CreditCardIcon className="h-5 w-5" /> },
    { id: 'confidentialite', name: 'Confidentialité', icon: <LockClosedIcon className="h-5 w-5" /> },
    { id: 'preferences', name: 'Préférences', icon: <Cog6ToothIcon className="h-5 w-5" /> }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profil':
        return <ProfilTab userData={userData} onUpdate={updateUserData} />;
      case 'securite':
        return <SecuriteTab />;
      case 'notifications':
        return <NotificationsTab />;
      case 'facturation':
        return <FacturationTab />;
      case 'confidentialite':
        return <ConfidentialiteTab />;
      case 'preferences':
        return <PreferenceTab />;
      default:
        return <div>Sélectionnez une section</div>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="lg:grid lg:grid-cols-12 lg:gap-x-5">
        {/* Sidebar navigation */}
        <aside className="py-6 px-2 sm:px-6 lg:py-0 lg:px-0 lg:col-span-3">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`${
                  activeTab === tab.id
                    ? 'bg-blue-50 border-blue-500 text-blue-700 hover:bg-blue-50 hover:text-blue-700'
                    : 'border-transparent text-gray-900 hover:bg-gray-50 hover:text-gray-900'
                } group border-l-4 px-3 py-2 flex items-center text-sm font-medium w-full text-left`}
              >
                <span className="text-gray-500 group-hover:text-gray-500 mr-3">
                  {tab.icon}
                </span>
                <span className="truncate">{tab.name}</span>
              </button>
            ))}
            
            {/* Déconnexion */}
            <button
              className="border-transparent text-gray-900 hover:bg-gray-50 hover:text-gray-900 group border-l-4 px-3 py-2 flex items-center text-sm font-medium w-full text-left mt-8"
            >
              <ArrowRightOnRectangleIcon className="text-gray-400 group-hover:text-gray-500 mr-3 h-5 w-5" />
              <span className="truncate">Déconnexion</span>
            </button>
          </nav>
        </aside>

        {/* Main content */}
        <div className="lg:col-span-9">
          <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:px-6">
              <h2 className="text-lg leading-6 font-medium text-gray-900">
                {tabs.find(tab => tab.id === activeTab)?.name || 'Paramètres'}
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">
                {activeTab === 'profil' && 'Gérez les informations de votre profil professionnel'}
                {activeTab === 'securite' && 'Protégez votre compte avec des paramètres de sécurité avancés'}
                {activeTab === 'notifications' && 'Contrôlez comment et quand vous recevez des notifications'}
                {activeTab === 'facturation' && 'Consultez et gérez votre abonnement et vos factures'}
                {activeTab === 'confidentialite' && 'Gérez vos paramètres de confidentialité et de partage de données'}
                {activeTab === 'preferences' && 'Personnalisez votre expérience utilisateur'}
              </p>
            </div>
            <div className="border-t border-gray-200 px-4 py-5 sm:p-6">
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-1 sm:gap-4 sm:px-6">
                {renderTabContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParametresDoctor;
