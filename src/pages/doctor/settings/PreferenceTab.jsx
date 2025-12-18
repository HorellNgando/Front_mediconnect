import React, { useState } from 'react';
import { 
  LanguageIcon,
  ClockIcon,
  CalendarIcon,
  SunIcon,
  MoonIcon,
  ComputerDesktopIcon,
  CheckCircleIcon,
  XMarkIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

const PreferenceTab = () => {
  const [preferences, setPreferences] = useState({
    language: 'fr',
    timezone: 'Europe/Paris',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24',
    theme: 'system',
    autoSave: true,
    notifications: {
      email: true,
      push: true,
      sound: true,
      desktop: false
    },
    accessibility: {
      highContrast: false,
      reduceMotion: false,
      fontSize: 'medium',
      lineHeight: 'normal'
    }
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPreferences(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNestedChange = (section, key, value) => {
    setPreferences(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveStatus(null);
    
    try {
      // Simuler un appel API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (error) {
      setSaveStatus('error');
    } finally {
      setIsSaving(false);
    }
  };

  const renderSaveStatus = () => {
    if (!saveStatus) return null;
    
    if (saveStatus === 'success') {
      return (
        <div className="rounded-md bg-green-50 p-4 mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <CheckCircleIcon className="h-5 w-5 text-green-400" aria-hidden="true" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-green-800">Préférences enregistrées avec succès</p>
            </div>
          </div>
        </div>
      );
    }
    
    return (
      <div className="rounded-md bg-red-50 p-4 mb-6">
        <div className="flex">
          <div className="flex-shrink-0">
            <XMarkIcon className="h-5 w-5 text-red-400" aria-hidden="true" />
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-red-800">Erreur lors de l'enregistrement des préférences</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {renderSaveStatus()}
      
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Langue et région */}
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Langue et région
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              Personnalisez la langue et les formats régionaux.
            </p>
          </div>
          <div className="px-4 py-5 sm:p-6">
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
              <div className="sm:col-span-3">
                <label htmlFor="language" className="block text-sm font-medium text-gray-700">
                  Langue
                </label>
                <div className="mt-1">
                  <select
                    id="language"
                    name="language"
                    value={preferences.language}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  >
                    <option value="fr">Français</option>
                    <option value="en">English</option>
                    <option value="es">Español</option>
                    <option value="de">Deutsch</option>
                    <option value="it">Italiano</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="timezone" className="block text-sm font-medium text-gray-700">
                  Fuseau horaire
                </label>
                <div className="mt-1">
                  <select
                    id="timezone"
                    name="timezone"
                    value={preferences.timezone}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  >
                    <option value="Europe/Paris">(GMT+1) Paris</option>
                    <option value="Europe/London">(GMT+0) Londres</option>
                    <option value="Europe/Berlin">(GMT+1) Berlin</option>
                    <option value="America/New_York">(GMT-4) New York</option>
                    <option value="America/Los_Angeles">(GMT-7) Los Angeles</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="dateFormat" className="block text-sm font-medium text-gray-700">
                  Format de date
                </label>
                <div className="mt-1">
                  <select
                    id="dateFormat"
                    name="dateFormat"
                    value={preferences.dateFormat}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  >
                    <option value="DD/MM/YYYY">JJ/MM/AAAA</option>
                    <option value="MM/DD/YYYY">MM/JJ/AAAA</option>
                    <option value="YYYY-MM-DD">AAAA-MM-JJ</option>
                    <option value="DD MMM YYYY">JJ MMM AAAA</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="timeFormat" className="block text-sm font-medium text-gray-700">
                  Format d'heure
                </label>
                <div className="mt-1">
                  <select
                    id="timeFormat"
                    name="timeFormat"
                    value={preferences.timeFormat}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  >
                    <option value="24">24 heures (14:30)</option>
                    <option value="12">12 heures (2:30 PM)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Thème */}
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Apparence
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              Personnalisez l'apparence de l'application.
            </p>
          </div>
          <div className="px-4 py-5 sm:p-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Thème
                </label>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    { id: 'light', name: 'Clair', icon: SunIcon },
                    { id: 'dark', name: 'Sombre', icon: MoonIcon },
                    { id: 'system', name: 'Système', icon: ComputerDesktopIcon }
                  ].map((theme) => (
                    <div
                      key={theme.id}
                      onClick={() => setPreferences(prev => ({ ...prev, theme: theme.id }))}
                      className={`relative rounded-lg border ${
                        preferences.theme === theme.id
                          ? 'ring-2 ring-blue-500 border-transparent'
                          : 'border-gray-300'
                      } bg-white dark:bg-gray-800 p-4 flex flex-col items-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none`}
                    >
                      <theme.icon 
                        className={`h-6 w-6 ${
                          preferences.theme === theme.id ? 'text-blue-500' : 'text-gray-400'
                        }`} 
                      />
                      <span className="mt-2 block text-sm font-medium text-gray-900 dark:text-white">
                        {theme.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      id="auto-save"
                      name="autoSave"
                      type="checkbox"
                      checked={preferences.autoSave}
                      onChange={handleChange}
                      className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="auto-save" className="font-medium text-gray-700">
                      Enregistrement automatique
                    </label>
                    <p className="text-gray-500">
                      Enregistrer automatiquement les modifications apportées aux formulaires.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Accessibilité */}
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Accessibilité
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              Personnalisez l'interface pour une meilleure accessibilité.
            </p>
          </div>
          <div className="px-4 py-5 sm:p-6">
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="high-contrast"
                    type="checkbox"
                    checked={preferences.accessibility.highContrast}
                    onChange={(e) => handleNestedChange('accessibility', 'highContrast', e.target.checked)}
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="high-contrast" className="font-medium text-gray-700">
                    Contraste élevé
                  </label>
                  <p className="text-gray-500">
                    Améliore le contraste des couleurs pour une meilleure lisibilité.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="reduce-motion"
                    type="checkbox"
                    checked={preferences.accessibility.reduceMotion}
                    onChange={(e) => handleNestedChange('accessibility', 'reduceMotion', e.target.checked)}
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="reduce-motion" className="font-medium text-gray-700">
                    Réduire les animations
                  </label>
                  <p className="text-gray-500">
                    Désactive les animations pour réduire le mouvement à l'écran.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <label htmlFor="font-size" className="block text-sm font-medium text-gray-700 mb-1">
                  Taille de police
                </label>
                <select
                  id="font-size"
                  value={preferences.accessibility.fontSize}
                  onChange={(e) => handleNestedChange('accessibility', 'fontSize', e.target.value)}
                  className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                >
                  <option value="small">Petite</option>
                  <option value="medium">Moyenne</option>
                  <option value="large">Grande</option>
                  <option value="xlarge">Très grande</option>
                </select>
              </div>

              <div className="pt-2">
                <label htmlFor="line-height" className="block text-sm font-medium text-gray-700 mb-1">
                  Hauteur de ligne
                </label>
                <select
                  id="line-height"
                  value={preferences.accessibility.lineHeight}
                  onChange={(e) => handleNestedChange('accessibility', 'lineHeight', e.target.value)}
                  className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                >
                  <option value="tight">Serré</option>
                  <option value="normal">Normal</option>
                  <option value="relaxed">Détendu</option>
                  <option value="loose">Large</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 mr-3"
            onClick={() => {
              // Réinitialiser aux valeurs par défaut
              setPreferences({
                language: 'fr',
                timezone: 'Europe/Paris',
                dateFormat: 'DD/MM/YYYY',
                timeFormat: '24',
                theme: 'system',
                autoSave: true,
                notifications: {
                  email: true,
                  push: true,
                  sound: true,
                  desktop: false
                },
                accessibility: {
                  highContrast: false,
                  reduceMotion: false,
                  fontSize: 'medium',
                  lineHeight: 'normal'
                }
              });
            }}
          >
            Réinitialiser
          </button>
          <button
            type="submit"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            disabled={isSaving}
          >
            {isSaving ? (
              <>
                <ArrowPathIcon className="animate-spin -ml-1 mr-2 h-4 w-4" />
                Enregistrement...
              </>
            ) : 'Enregistrer les préférences'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PreferenceTab;
