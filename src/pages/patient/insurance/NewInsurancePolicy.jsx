import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeftIcon,
  CheckCircleIcon,
  DocumentTextIcon,
  UserGroupIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

const insuranceTypes = [
  { id: 'sante', name: 'Santé complémentaire', description: 'Couverture des frais médicaux non remboursés par la sécurité sociale' },
  { id: 'rc', name: 'Responsabilité Civile', description: 'Protection en cas de dommages causés à autrui' },
  { id: 'habitation', name: 'Habitation', description: 'Assurance pour votre logement et vos biens' },
  { id: 'auto', name: 'Automobile', description: 'Couverture pour votre véhicule' },
  { id: 'prevoyance', name: 'Prévoyance', description: 'Protection de votre famille en cas de décès ou invalidité' },
];

const NewInsurancePolicy = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    type: '',
    policyNumber: '',
    company: '',
    startDate: '',
    endDate: '',
    holder: {
      firstName: '',
      lastName: '',
      birthDate: '',
      email: '',
      phone: ''
    },
    beneficiaries: [
      { id: 1, firstName: '', lastName: '', birthDate: '', relationship: '' }
    ],
    coverage: {
      hospitalization: '',
      consultation: '',
      optical: '',
      dental: ''
    },
    documents: []
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleHolderChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      holder: {
        ...prev.holder,
        [name]: value
      }
    }));
  };

  const handleCoverageChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      coverage: {
        ...prev.coverage,
        [name]: value
      }
    }));
  };

  const handleDocumentUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({
      ...prev,
      documents: [...prev.documents, ...files]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logique de soumission du formulaire
    console.log('Formulaire soumis:', formData);
    navigate('/patient/assurance');
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-medium text-gray-900">Type de contrat</h2>
        <p className="mt-1 text-sm text-gray-500">Sélectionnez le type de contrat d'assurance que vous souhaitez ajouter</p>
      </div>
      
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {insuranceTypes.map((type) => (
          <div 
            key={type.id}
            onClick={() => {
              setFormData(prev => ({ ...prev, type: type.id }));
              setStep(2);
            }}
            className="relative rounded-lg border border-gray-300 bg-white px-6 py-5 shadow-sm flex items-center space-x-3 hover:border-primary-500 focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500 cursor-pointer"
          >
            <div className="flex-shrink-0">
              <ShieldCheckIcon className="h-10 w-10 text-primary-600" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="absolute inset-0" aria-hidden="true" />
              <p className="text-sm font-medium text-gray-900">{type.name}</p>
              <p className="text-sm text-gray-500 truncate">{type.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-medium text-gray-900">Informations du contrat</h2>
          <p className="mt-1 text-sm text-gray-500">Renseignez les détails de votre contrat d'assurance</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="policyNumber" className="block text-sm font-medium text-gray-700">
              Numéro de police
            </label>
            <input
              type="text"
              name="policyNumber"
              id="policyNumber"
              value={formData.policyNumber}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              required
            />
          </div>

          <div>
            <label htmlFor="company" className="block text-sm font-medium text-gray-700">
              Compagnie d'assurance
            </label>
            <input
              type="text"
              name="company"
              id="company"
              value={formData.company}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              required
            />
          </div>

          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">
              Date de début
            </label>
            <input
              type="date"
              name="startDate"
              id="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              required
            />
          </div>

          <div>
            <label htmlFor="endDate" className="block text-sm font-medium text-gray-700">
              Date de fin
            </label>
            <input
              type="date"
              name="endDate"
              id="endDate"
              value={formData.endDate}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
            />
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-medium text-gray-900">Souscripteur</h2>
          <p className="mt-1 text-sm text-gray-500">Informations personnelles du titulaire du contrat</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="holder-firstName" className="block text-sm font-medium text-gray-700">
              Prénom
            </label>
            <input
              type="text"
              name="firstName"
              id="holder-firstName"
              value={formData.holder.firstName}
              onChange={handleHolderChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              required
            />
          </div>

          <div>
            <label htmlFor="holder-lastName" className="block text-sm font-medium text-gray-700">
              Nom
            </label>
            <input
              type="text"
              name="lastName"
              id="holder-lastName"
              value={formData.holder.lastName}
              onChange={handleHolderChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              required
            />
          </div>

          <div>
            <label htmlFor="holder-birthDate" className="block text-sm font-medium text-gray-700">
              Date de naissance
            </label>
            <input
              type="date"
              name="birthDate"
              id="holder-birthDate"
              value={formData.holder.birthDate}
              onChange={handleHolderChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              required
            />
          </div>

          <div>
            <label htmlFor="holder-email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="holder-email"
              value={formData.holder.email}
              onChange={handleHolderChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              required
            />
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-medium text-gray-900">Garanties</h2>
            <p className="mt-1 text-sm text-gray-500">Définissez les niveaux de couverture</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="hospitalization" className="block text-sm font-medium text-gray-700">
              Hospitalisation
            </label>
            <select
              name="hospitalization"
              id="hospitalization"
              value={formData.coverage.hospitalization}
              onChange={handleCoverageChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="">Sélectionnez...</option>
              <option value="100%">100%</option>
              <option value="90%">90%</option>
              <option value="80%">80%</option>
              <option value="70%">70%</option>
            </select>
          </div>

          <div>
            <label htmlFor="consultation" className="block text-sm font-medium text-gray-700">
              Consultation
            </label>
            <select
              name="consultation"
              id="consultation"
              value={formData.coverage.consultation}
              onChange={handleCoverageChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="">Sélectionnez...</option>
              <option value="100%">100%</option>
              <option value="90%">90%</option>
              <option value="80%">80%</option>
              <option value="70%">70%</option>
              <option value="60%">60%</option>
              <option value="50%">50%</option>
            </select>
          </div>

          <div>
            <label htmlFor="optical" className="block text-sm font-medium text-gray-700">
              Optique (par an)
            </label>
            <select
              name="optical"
              id="optical"
              value={formData.coverage.optical}
              onChange={handleCoverageChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="">Sélectionnez...</option>
              <option value="200€">200€</option>
              <option value="300€">300€</option>
              <option value="400€">400€</option>
              <option value="500€">500€</option>
              <option value="Illimité">Illimité</option>
            </select>
          </div>

          <div>
            <label htmlFor="dental" className="block text-sm font-medium text-gray-700">
              Dentaire (par an)
            </label>
            <select
              name="dental"
              id="dental"
              value={formData.coverage.dental}
              onChange={handleCoverageChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="">Sélectionnez...</option>
              <option value="200€">200€</option>
              <option value="300€">300€</option>
              <option value="400€">400€</option>
              <option value="500€">500€</option>
              <option value="Illimité">Illimité</option>
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-medium text-gray-900">Documents</h2>
          <p className="mt-1 text-sm text-gray-500">Téléversez les documents relatifs à votre contrat</p>
        </div>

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
            <div className="flex text-sm text-gray-600">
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
                  onChange={handleDocumentUpload}
                  multiple
                />
              </label>
              <p className="pl-1">ou glissez-déposez</p>
            </div>
            <p className="text-xs text-gray-500">
              PDF, JPG, PNG jusqu'à 10MB
            </p>
          </div>
        </div>

        {formData.documents.length > 0 && (
          <div className="mt-4">
            <h3 className="text-sm font-medium text-gray-700">Fichiers téléversés</h3>
            <ul className="mt-2 border border-gray-200 rounded-md divide-y divide-gray-200">
              {formData.documents.map((file, index) => (
                <li key={index} className="pl-3 pr-4 py-3 flex items-center justify-between text-sm">
                  <div className="w-0 flex-1 flex items-center">
                    <DocumentTextIcon className="flex-shrink-0 h-5 w-5 text-gray-400" />
                    <span className="ml-2 flex-1 w-0 truncate">
                      {file.name}
                    </span>
                  </div>
                  <div className="ml-4 flex-shrink-0">
                    <button
                      type="button"
                      className="font-medium text-red-600 hover:text-red-500"
                      onClick={() => {
                        const newDocs = [...formData.documents];
                        newDocs.splice(index, 1);
                        setFormData(prev => ({
                          ...prev,
                          documents: newDocs
                        }));
                      }}
                    >
                      Supprimer
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="flex justify-between pt-5">
        <button
          type="button"
          onClick={() => setStep(1)}
          className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          <ArrowLeftIcon className="-ml-1 mr-2 h-5 w-5 text-gray-500" />
          Retour
        </button>
        <div className="space-x-3">
          <button
            type="button"
            onClick={() => navigate('/patient/assurance')}
            className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            Enregistrer le contrat
          </button>
        </div>
      </div>
    </form>
  );

  const renderConfirmation = () => (
    <div className="text-center">
      <CheckCircleIcon className="mx-auto h-12 w-12 text-green-500" />
      <h2 className="mt-3 text-lg font-medium text-gray-900">Contrat enregistré avec succès !</h2>
      <p className="mt-2 text-sm text-gray-500">
        Votre contrat d'assurance a été correctement enregistré. Vous pouvez maintenant suivre vos remboursements et gérer votre couverture.
      </p>
      <div className="mt-6">
        <button
          type="button"
          onClick={() => navigate('/patient/assurance')}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          Retour à la gestion des assurances
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Retour
        </button>
        <h1 className="mt-4 text-2xl font-bold text-gray-900">Nouveau contrat d'assurance</h1>
        <p className="mt-1 text-sm text-gray-500">
          Complétez les informations pour ajouter un nouveau contrat d'assurance à votre espace personnel.
        </p>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-primary-500 rounded-md p-2">
              <ShieldCheckIcon className="h-6 w-6 text-white" />
            </div>
            <h2 className="ml-3 text-lg font-medium text-gray-900">
              Étape {step} sur 3
            </h2>
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="bg-primary-600 h-2.5 rounded-full" 
                style={{ width: `${(step / 3) * 100}%` }}
              ></div>
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-500">
              <span>Type de contrat</span>
              <span>Détails</span>
              <span>Confirmation</span>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 px-4 py-5 sm:p-6">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderConfirmation()}
        </div>
      </div>
    </div>
  );
};

export default NewInsurancePolicy;
