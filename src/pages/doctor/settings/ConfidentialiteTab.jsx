import React, { useState } from 'react';
import { 
  ShieldCheckIcon, 
  UserGroupIcon, 
  EyeIcon, 
  EyeSlashIcon,
  ClipboardDocumentCheckIcon,
  DocumentDuplicateIcon,
  LockClosedIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

const ConfidentialiteTab = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'public',
    showEmail: false,
    showPhone: false,
    showAddress: false,
    shareAnalytics: true,
    allowMessaging: true,
    dataRetention: '12',
    exportData: false
  });

  const handlePrivacyChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPrivacySettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    // Ici, vous enverriez les paramètres au serveur
    console.log('Paramètres de confidentialité mis à jour :', privacySettings);
    alert('Vos paramètres de confidentialité ont été mis à jour avec succès.');
  };

  const handleExportData = () => {
    // Ici, vous lanceriez l'exportation des données
    alert('Vos données seront préparées et vous recevrez un email avec un lien de téléchargement.');
    setPrivacySettings(prev => ({
      ...prev,
      exportData: true
    }));
  };

  const renderGeneralTab = () => (
    <div className="space-y-6">
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Visibilité du profil
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Contrôlez qui peut voir votre profil public.
          </p>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="profile-visibility-public"
                  name="profileVisibility"
                  type="radio"
                  value="public"
                  checked={privacySettings.profileVisibility === 'public'}
                  onChange={handlePrivacyChange}
                  className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="profile-visibility-public" className="font-medium text-gray-700">
                  Public
                </label>
                <p className="text-gray-500">
                  Votre profil est visible par tout le monde, y compris les personnes non connectées.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="profile-visibility-connected"
                  name="profileVisibility"
                  type="radio"
                  value="connected"
                  checked={privacySettings.profileVisibility === 'connected'}
                  onChange={handlePrivacyChange}
                  className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="profile-visibility-connected" className="font-medium text-gray-700">
                  Utilisateurs connectés uniquement
                </label>
                <p className="text-gray-500">
                  Seuls les utilisateurs connectés peuvent voir votre profil.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="profile-visibility-private"
                  name="profileVisibility"
                  type="radio"
                  value="private"
                  checked={privacySettings.profileVisibility === 'private'}
                  onChange={handlePrivacyChange}
                  className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="profile-visibility-private" className="font-medium text-gray-700">
                  Privé
                </label>
                <p className="text-gray-500">
                  Votre profil n'est visible que par vous et les administrateurs du site.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Informations personnelles
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Contrôlez quelles informations personnelles sont visibles sur votre profil public.
          </p>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-2 rounded-full bg-blue-100">
                  <EnvelopeIcon className="h-5 w-5 text-blue-600" />
                </div>
                <div className="ml-4">
                  <h4 className="text-sm font-medium text-gray-900">Adresse email</h4>
                  <p className="text-sm text-gray-500">Rendre mon adresse email visible sur mon profil public</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPrivacySettings(prev => ({ ...prev, showEmail: !prev.showEmail }))}
                className={`${privacySettings.showEmail ? 'bg-blue-600' : 'bg-gray-200'} relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
                role="switch"
                aria-checked={privacySettings.showEmail}
              >
                <span className="sr-only">Afficher l'adresse email</span>
                <span
                  aria-hidden="true"
                  className={`${privacySettings.showEmail ? 'translate-x-5' : 'translate-x-0'} pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200`}
                ></span>
              </button>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center">
                <div className="p-2 rounded-full bg-blue-100">
                  <DevicePhoneMobileIcon className="h-5 w-5 text-blue-600" />
                </div>
                <div className="ml-4">
                  <h4 className="text-sm font-medium text-gray-900">Numéro de téléphone</h4>
                  <p className="text-sm text-gray-500">Rendre mon numéro de téléphone visible sur mon profil public</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPrivacySettings(prev => ({ ...prev, showPhone: !prev.showPhone }))}
                className={`${privacySettings.showPhone ? 'bg-blue-600' : 'bg-gray-200'} relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
                role="switch"
                aria-checked={privacySettings.showPhone}
              >
                <span className="sr-only">Afficher le numéro de téléphone</span>
                <span
                  aria-hidden="true"
                  className={`${privacySettings.showPhone ? 'translate-x-5' : 'translate-x-0'} pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200`}
                ></span>
              </button>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center">
                <div className="p-2 rounded-full bg-blue-100">
                  <MapPinIcon className="h-5 w-5 text-blue-600" />
                </div>
                <div className="ml-4">
                  <h4 className="text-sm font-medium text-gray-900">Adresse professionnelle</h4>
                  <p className="text-sm text-gray-500">Rendre mon adresse professionnelle visible sur mon profil public</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPrivacySettings(prev => ({ ...prev, showAddress: !prev.showAddress }))}
                className={`${privacySettings.showAddress ? 'bg-blue-600' : 'bg-gray-200'} relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
                role="switch"
                aria-checked={privacySettings.showAddress}
              >
                <span className="sr-only">Afficher l'adresse professionnelle</span>
                <span
                  aria-hidden="true"
                  className={`${privacySettings.showAddress ? 'translate-x-5' : 'translate-x-0'} pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200`}
                ></span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSaveSettings}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <ShieldCheckIcon className="-ml-1 mr-2 h-5 w-5" />
          Enregistrer les paramètres de confidentialité
        </button>
      </div>
    </div>
  );

  const renderDataTab = () => (
    <div className="space-y-6">
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Paramètres des données
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Gérez comment vos données sont utilisées et stockées.
          </p>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex-grow">
                <h4 className="text-sm font-medium text-gray-900">Partage de données analytiques</h4>
                <p className="text-sm text-gray-500">
                  Autoriser le partage de données d'utilisation anonymes pour améliorer nos services.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPrivacySettings(prev => ({ ...prev, shareAnalytics: !prev.shareAnalytics }))}
                className={`${privacySettings.shareAnalytics ? 'bg-blue-600' : 'bg-gray-200'} ml-4 relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
                role="switch"
                aria-checked={privacySettings.shareAnalytics}
              >
                <span className="sr-only">Partage de données analytiques</span>
                <span
                  aria-hidden="true"
                  className={`${privacySettings.shareAnalytics ? 'translate-x-5' : 'translate-x-0'} pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200`}
                ></span>
              </button>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex-grow">
                <h4 className="text-sm font-medium text-gray-900">Autoriser les messages</h4>
                <p className="text-sm text-gray-500">
                  Permettre aux autres utilisateurs de vous envoyer des messages via la plateforme.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPrivacySettings(prev => ({ ...prev, allowMessaging: !prev.allowMessaging }))}
                className={`${privacySettings.allowMessaging ? 'bg-blue-600' : 'bg-gray-200'} ml-4 relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
                role="switch"
                aria-checked={privacySettings.allowMessaging}
              >
                <span className="sr-only">Autoriser les messages</span>
                <span
                  aria-hidden="true"
                  className={`${privacySettings.allowMessaging ? 'translate-x-5' : 'translate-x-0'} pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200`}
                ></span>
              </button>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <label htmlFor="data-retention" className="block text-sm font-medium text-gray-700 mb-2">
                Conservation des données
              </label>
              <select
                id="data-retention"
                name="dataRetention"
                value={privacySettings.dataRetention}
                onChange={handlePrivacyChange}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              >
                <option value="3">3 mois</option>
                <option value="6">6 mois</option>
                <option value="12">1 an</option>
                <option value="24">2 ans</option>
                <option value="60">5 ans</option>
                <option value="0">Conserver indéfiniment</option>
              </select>
              <p className="mt-2 text-sm text-gray-500">
                Durée de conservation de vos données inactives avant suppression automatique.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Exportation et suppression des données
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Téléchargez ou supprimez vos données personnelles.
          </p>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-2">Exporter vos données</h4>
              <p className="text-sm text-gray-500 mb-4">
                Téléchargez une copie de vos données personnelles dans un format lisible par machine.
              </p>
              <button
                type="button"
                onClick={handleExportData}
                disabled={privacySettings.exportData}
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <DocumentDuplicateIcon className="-ml-1 mr-2 h-5 w-5 text-gray-500" />
                {privacySettings.exportData ? 'Export en cours...' : 'Exporter mes données'}
              </button>
              {privacySettings.exportData && (
                <p className="mt-2 text-sm text-green-600">
                  Votre demande d'export a été reçue. Vous recevrez un email avec un lien de téléchargement sous peu.
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h4 className="text-sm font-medium text-red-700 mb-2">Supprimer votre compte</h4>
              <p className="text-sm text-gray-500 mb-4">
                La suppression de votre compte est irréversible. Toutes vos données personnelles seront définitivement supprimées.
              </p>
              <button
                type="button"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                onClick={() => alert('Fonctionnalité de suppression de compte à implémenter')}
              >
                <TrashIcon className="-ml-1 mr-2 h-5 w-5" />
                Supprimer mon compte
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCookiesTab = () => (
    <div className="space-y-6">
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Gestion des cookies
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Gérez vos préférences en matière de cookies.
          </p>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="essential-cookies"
                  name="essentialCookies"
                  type="checkbox"
                  checked={true}
                  disabled
                  className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="essential-cookies" className="font-medium text-gray-700">
                  Cookies essentiels
                </label>
                <p className="text-gray-500">
                  Ces cookies sont nécessaires au bon fonctionnement du site et ne peuvent pas être désactivés.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="analytics-cookies"
                  name="analyticsCookies"
                  type="checkbox"
                  checked={privacySettings.shareAnalytics}
                  onChange={() => setPrivacySettings(prev => ({ ...prev, shareAnalytics: !prev.shareAnalytics }))}
                  className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="analytics-cookies" className="font-medium text-gray-700">
                  Cookies d'analyse
                </label>
                <p className="text-gray-500">
                  Ces cookies nous permettent de comprendre comment vous interagissez avec notre site et d'améliorer votre expérience.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="marketing-cookies"
                  name="marketingCookies"
                  type="checkbox"
                  checked={privacySettings.marketingCookies || false}
                  onChange={() => setPrivacySettings(prev => ({ ...prev, marketingCookies: !(prev.marketingCookies || false) }))}
                  className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="marketing-cookies" className="font-medium text-gray-700">
                  Cookies de marketing
                </label>
                <p className="text-gray-500">
                  Ces cookies sont utilisés pour vous montrer des publicités pertinentes en fonction de vos centres d'intérêt.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Pour en savoir plus sur notre utilisation des cookies, consultez notre{' '}
                <a href="/privacy" className="text-blue-600 hover:text-blue-800">Politique de confidentialité</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const tabs = [
    { id: 'general', name: 'Général', icon: <ShieldCheckIcon className="h-5 w-5 mr-2" /> },
    { id: 'data', name: 'Données', icon: <DatabaseIcon className="h-5 w-5 mr-2" /> },
    { id: 'cookies', name: 'Cookies', icon: <CookieIcon className="h-5 w-5 mr-2" /> },
  ];

  return (
    <div className="space-y-8">
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center">
                {tab.icon}
                {tab.name}
              </div>
            </button>
          ))}
        </nav>
      </div>

      {activeTab === 'general' && renderGeneralTab()}
      {activeTab === 'data' && renderDataTab()}
      {activeTab === 'cookies' && renderCookiesTab()}
    </div>
  );
};

// Composants d'icônes manquants
const DevicePhoneMobileIcon = (props) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
  </svg>
);

const MapPinIcon = (props) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const TrashIcon = (props) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const DatabaseIcon = (props) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
  </svg>
);

const CookieIcon = (props) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const EnvelopeIcon = (props) => (
  <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

export default ConfidentialiteTab;
