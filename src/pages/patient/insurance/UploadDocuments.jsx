import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeftIcon,
  DocumentTextIcon,
  InformationCircleIcon,
  XMarkIcon,
  CheckCircleIcon,
  PhotoIcon,
  DocumentDuplicateIcon,
  BanknotesIcon,
  UserCircleIcon,
  ClockIcon,
  CheckBadgeIcon
} from '@heroicons/react/24/outline';

const UploadDocuments = () => {
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    claimType: '',
    amount: '',
    date: '',
    description: '',
    policyNumber: '',
    bankDetails: {
      iban: '',
      accountHolder: ''
    }
  });

  const claimTypes = [
    { id: 'medical', name: 'Frais médicaux', icon: DocumentTextIcon },
    { id: 'pharmacy', name: 'Pharmacie', icon: PhotoIcon },
    { id: 'hospital', name: 'Hospitalisation', icon: DocumentDuplicateIcon },
    { id: 'dental', name: 'Soins dentaires', icon: DocumentTextIcon },
    { id: 'optical', name: 'Optique', icon: PhotoIcon },
    { id: 'other', name: 'Autre', icon: DocumentDuplicateIcon },
  ];

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files);
    setFiles(prevFiles => [...prevFiles, ...newFiles]);
  };

  const removeFile = (index) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBankDetailsChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      bankDetails: {
        ...prev.bankDetails,
        [name]: value
      }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logique de soumission du formulaire
    console.log('Formulaire soumis:', { ...formData, files });
    setStep(2);
  };

  const renderStep1 = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-medium text-gray-900">Type de demande</h2>
        <p className="mt-1 text-sm text-gray-500">Sélectionnez le type de remboursement que vous souhaitez effectuer</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {claimTypes.map((type) => {
          const Icon = type.icon;
          return (
            <div 
              key={type.id}
              onClick={() => setFormData(prev => ({ ...prev, claimType: type.id }))}
              className={`relative rounded-lg border-2 p-4 flex flex-col items-center cursor-pointer transition-colors ${
                formData.claimType === type.id 
                  ? 'border-primary-500 bg-primary-50' 
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className={`p-3 rounded-full ${
                formData.claimType === type.id ? 'bg-primary-100' : 'bg-gray-100'
              }`}>
                <Icon className={`h-6 w-6 ${formData.claimType === type.id ? 'text-primary-600' : 'text-gray-600'}`} />
              </div>
              <span className="mt-2 text-sm font-medium text-gray-900 text-center">
                {type.name}
              </span>
            </div>
          );
        })}
      </div>

      {formData.claimType && (
        <div className="mt-8 space-y-6">
          <div>
            <h2 className="text-lg font-medium text-gray-900">Détails de la demande</h2>
            <p className="mt-1 text-sm text-gray-500">Renseignez les informations concernant votre demande de remboursement</p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
                Montant à rembourser (€)
              </label>
              <input
                type="number"
                name="amount"
                id="amount"
                value={formData.amount}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                placeholder="0.00"
                step="0.01"
                min="0"
                required
              />
            </div>

            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                Date des soins
              </label>
              <input
                type="date"
                name="date"
                id="date"
                value={formData.date}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="policyNumber" className="block text-sm font-medium text-gray-700">
                Numéro de police d'assurance
              </label>
              <input
                type="text"
                name="policyNumber"
                id="policyNumber"
                value={formData.policyNumber}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                placeholder="Ex: POL123456789"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description des soins / motif du remboursement
              </label>
              <textarea
                name="description"
                id="description"
                rows={3}
                value={formData.description}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                placeholder="Décrivez brièvement les soins ou la raison de votre demande de remboursement"
                required
              />
            </div>
          </div>

          <div className="pt-4">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Documents justificatifs</h3>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                >
                  <path
                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="flex text-sm text-gray-600 justify-center">
                  <label
                    htmlFor="file-upload"
                    className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500"
                  >
                    <span>Téléverser un fichier</span>
                    <input 
                      id="file-upload" 
                      name="file-upload" 
                      type="file" 
                      className="sr-only" 
                      onChange={handleFileChange}
                      multiple
                      accept="image/*,.pdf"
                    />
                  </label>
                  <p className="pl-1">ou glissez-déposez</p>
                </div>
                <p className="text-xs text-gray-500">
                  JPG, PNG, PDF jusqu'à 10MB
                </p>
              </div>
            </div>

            {files.length > 0 && (
              <div className="mt-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Fichiers sélectionnés</h4>
                <ul className="border border-gray-200 rounded-md divide-y divide-gray-200">
                  {files.map((file, index) => (
                    <li key={index} className="pl-3 pr-4 py-3 flex items-center justify-between text-sm">
                      <div className="w-0 flex-1 flex items-center">
                        <DocumentTextIcon className="flex-shrink-0 h-5 w-5 text-gray-400" />
                        <span className="ml-2 flex-1 w-0 truncate">
                          {file.name}
                        </span>
                      </div>
                      <div className="ml-4 flex-shrink-0 flex space-x-2">
                        <span className="text-xs text-gray-500">
                          {(file.size / 1024).toFixed(1)} KB
                        </span>
                        <button
                          type="button"
                          className="text-gray-400 hover:text-red-500"
                          onClick={() => removeFile(index)}
                        >
                          <XMarkIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="pt-5">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={() => setStep(2)}
            disabled={!formData.claimType || !formData.amount || !formData.date || !formData.policyNumber || !formData.description || files.length === 0}
            className={`ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white ${
              !formData.claimType || !formData.amount || !formData.date || !formData.policyNumber || !formData.description || files.length === 0
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-primary-600 hover:bg-primary-700'
            } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500`}
          >
            Suivant
          </button>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-8">
      <div className="bg-green-50 border-l-4 border-green-400 p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <CheckCircleIcon className="h-5 w-5 text-green-400" aria-hidden="true" />
          </div>
          <div className="ml-3">
            <p className="text-sm text-green-700">
              Vos documents ont été téléversés avec succès. Veuillez vérifier les informations bancaires pour le remboursement.
            </p>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-medium text-gray-900">Coordonnées bancaires</h2>
        <p className="mt-1 text-sm text-gray-500">
          Renseignez vos coordonnées bancaires pour recevoir votre remboursement
        </p>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="iban" className="block text-sm font-medium text-gray-700">
              IBAN
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <input
                type="text"
                name="iban"
                id="iban"
                value={formData.bankDetails.iban}
                onChange={handleBankDetailsChange}
                className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                placeholder="FR76 XXXX XXXX XXXX XXXX XXXX XXX"
                required
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="accountHolder" className="block text-sm font-medium text-gray-700">
              Titulaire du compte
            </label>
            <input
              type="text"
              name="accountHolder"
              id="accountHolder"
              value={formData.bankDetails.accountHolder}
              onChange={handleBankDetailsChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              placeholder="Nom et prénom du titulaire"
              required
            />
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-md">
          <div className="flex">
            <div className="flex-shrink-0">
              <InformationCircleIcon className="h-5 w-5 text-blue-400" aria-hidden="true" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">Sécurité des données bancaires</h3>
              <div className="mt-2 text-sm text-blue-700">
                <p>
                  Vos coordonnées bancaires sont cryptées et sécurisées. Elles ne seront utilisées que pour le traitement de votre remboursement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-5">
        <div className="flex justify-between">
          <button
            type="button"
            onClick={() => setStep(1)}
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <ArrowLeftIcon className="-ml-1 mr-2 h-5 w-5 text-gray-500" />
            Retour
          </button>
          <button
            type="button"
            onClick={() => setStep(3)}
            disabled={!formData.bankDetails.iban || !formData.bankDetails.accountHolder}
            className={`inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white ${
              !formData.bankDetails.iban || !formData.bankDetails.accountHolder
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-primary-600 hover:bg-primary-700'
            } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500`}
          >
            Envoyer la demande
          </button>
        </div>
      </div>
    </div>
  );

  const renderConfirmation = () => (
    <div className="text-center py-12">
      <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-green-100">
        <CheckCircleIcon className="h-12 w-12 text-green-600" aria-hidden="true" />
      </div>
      <h2 className="mt-6 text-2xl font-bold text-gray-900">Demande envoyée avec succès !</h2>
      <p className="mt-3 text-base text-gray-500 max-w-md mx-auto">
        Votre demande de remboursement a été enregistrée. Vous recevrez une confirmation par email avec les détails de votre demande.
      </p>
      <div className="mt-8 bg-blue-50 p-4 rounded-lg inline-block">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <ClockIcon className="h-5 w-5 text-blue-400" />
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-blue-800">
              Délai de traitement : 7 à 14 jours ouvrés
            </p>
          </div>
        </div>
      </div>
      <div className="mt-10">
        <button
          type="button"
          onClick={() => navigate('/patient/assurance')}
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          Retour à l'espace assurance
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <button
          onClick={() => step === 1 ? navigate(-1) : setStep(step - 1)}
          className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Retour
        </button>
        <h1 className="mt-4 text-2xl font-bold text-gray-900">
          {step === 1 && 'Nouvelle demande de remboursement'}
          {step === 2 && 'Coordonnées bancaires'}
          {step === 3 && 'Confirmation'}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {step === 1 && 'Téléversez vos documents pour une demande de remboursement rapide et sécurisée.'}
          {step === 2 && 'Renseignez vos coordonnées bancaires pour recevoir votre remboursement.'}
          {step === 3 && 'Votre demande a été enregistrée avec succès.'}
        </p>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderConfirmation()}
      </div>
    </div>
  );
};

export default UploadDocuments;
