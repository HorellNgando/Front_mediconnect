import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeftIcon,
  DocumentTextIcon,
  TrashIcon,
  CheckCircleIcon,
  XCircleIcon,
  InformationCircleIcon,
  ArrowPathIcon,
  BanknotesIcon,
  UserCircleIcon,
  HomeIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  BuildingOfficeIcon,
  CreditCardIcon,
  DocumentDuplicateIcon,
  PlusIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const EditInsurance = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('general');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [previewUrl, setPreviewUrl] = useState('');
  
  // Données du formulaire
  const [formData, setFormData] = useState({
    company: '',
    policyNumber: '',
    type: 'Individuelle',
    startDate: '',
    endDate: '',
    status: 'active',
    holder: {
      firstName: '',
      lastName: '',
      birthDate: '',
      email: '',
      phone: '',
      address: '',
      postalCode: '',
      city: '',
      country: 'France'
    },
    coverage: {
      hospitalization: 100,
      consultation: 70,
      optical: 60,
      dental: 50,
      medication: 70,
      maternity: 100,
      dailyAllowance: 45
    },
    bankDetails: {
      accountHolder: '',
      iban: '',
      bic: '',
      bankName: '',
      bankAddress: ''
    },
    documents: []
  });

  // Données pour le nouveau document
  const [newDocument, setNewDocument] = useState({
    name: '',
    type: 'Contrat',
    file: null
  });

  // Charger les données de l'assurance
  useEffect(() => {
    const fetchInsuranceData = async () => {
      try {
        // Données factices pour la démo
        const mockData = {
          id: id,
          company: 'MAIF',
          policyNumber: 'POL-' + Math.floor(10000000 + Math.random() * 90000000),
          type: 'Individuelle',
          startDate: '2023-01-01',
          endDate: '2023-12-31',
          status: 'active',
          holder: {
            firstName: 'Jean',
            lastName: 'Dupont',
            birthDate: '1985-05-15',
            email: 'jean.dupont@example.com',
            phone: '06 12 34 56 78',
            address: '123 Rue de la Paix',
            postalCode: '75001',
            city: 'Paris',
            country: 'France'
          },
          coverage: {
            hospitalization: 100,
            consultation: 70,
            optical: 60,
            dental: 50,
            medication: 70,
            maternity: 100,
            dailyAllowance: 45
          },
          bankDetails: {
            accountHolder: 'Jean DUPONT',
            iban: 'FR76 3000 1007 9412 3456 7890 186',
            bic: 'SOGEFRPP',
            bankName: 'Société Générale',
            bankAddress: '29 Boulevard Haussmann, 75009 Paris'
          },
          documents: [
            { id: 1, name: 'Contrat_MAIF_2023.pdf', type: 'Contrat', uploadDate: '2023-01-05' },
            { id: 2, name: 'Conditions_Generales.pdf', type: 'Conditions', uploadDate: '2023-01-05' }
          ]
        };
        
        setFormData(mockData);
        setIsLoading(false);
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
        setIsLoading(false);
      }
    };

    fetchInsuranceData();
  }, [id]);

  // Gérer les changements dans les champs du formulaire
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'checkbox' ? checked : value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  // Gérer les changements dans les documents
  const handleDocumentChange = (e) => {
    const { name, value, files } = e.target;
    
    if (name === 'file' && files && files[0]) {
      setNewDocument(prev => ({
        ...prev,
        [name]: files[0],
        name: files[0].name
      }));
      
      // Créer une URL d'aperçu pour les images
      if (files[0].type.startsWith('image/')) {
        const fileUrl = URL.createObjectURL(files[0]);
        setPreviewUrl(fileUrl);
      } else {
        setPreviewUrl('');
      }
    } else {
      setNewDocument(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Ajouter un nouveau document
  const handleAddDocument = (e) => {
    e.preventDefault();
    if (newDocument.name && newDocument.file) {
      const newDoc = {
        id: formData.documents.length + 1,
        name: newDocument.name,
        type: newDocument.type,
        uploadDate: new Date().toISOString().split('T')[0]
      };
      
      setFormData(prev => ({
        ...prev,
        documents: [...prev.documents, newDoc]
      }));
      
      // Réinitialiser le formulaire de document
      setNewDocument({ name: '', type: 'Contrat', file: null });
      setPreviewUrl('');
      setShowDocumentModal(false);
    }
  };

  // Supprimer un document
  const handleDeleteDocument = (id) => {
    setFormData(prev => ({
      ...prev,
      documents: prev.documents.filter(doc => doc.id !== id)
    }));
  };

  // Soumettre le formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      // Simulation de délai pour l'appel API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Afficher un message de succès
      alert('Les modifications ont été enregistrées avec succès !');
      
      // Rediriger vers la page de détail
      navigate('/patient/assurance');
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      alert('Une erreur est survenue lors de la sauvegarde.');
    } finally {
      setIsSaving(false);
    }
  };

  // Supprimer l'assurance
  const handleDeleteInsurance = async () => {
    try {
      // Simulation de délai pour l'appel API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Afficher un message de succès
      alert('L\'assurance a été supprimée avec succès.');
      
      // Fermer la modale et rediriger
      setShowDeleteModal(false);
      navigate('/patient/assurance');
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      alert('Une erreur est survenue lors de la suppression.');
    }
  };

  // Rendu du chargement
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="md:flex md:items-center md:justify-between mb-8">
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
              Modifier mon assurance
            </h2>
            <div className="mt-1 flex flex-col sm:flex-row sm:flex-wrap sm:mt-0 sm:space-x-6">
              <div className="mt-2 flex items-center text-sm text-gray-500">
                <InformationCircleIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                Numéro de police: {formData.policyNumber}
              </div>
              <div className="mt-2 flex items-center text-sm text-gray-500">
                <BuildingOfficeIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                {formData.company}
              </div>
            </div>
          </div>
          <div className="mt-4 flex md:mt-0 md:ml-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              <ArrowLeftIcon className="-ml-1 mr-2 h-5 w-5 text-gray-500" />
              Retour
            </button>
            <button
              type="button"
              onClick={() => setShowDeleteModal(true)}
              className="ml-3 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              <TrashIcon className="-ml-1 mr-2 h-5 w-5" />
              Supprimer
            </button>
          </div>
        </div>

        {/* Navigation par onglets */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { name: 'Général', value: 'general' },
              { name: 'Couverture', value: 'coverage' },
              { name: 'Coordonnées bancaires', value: 'bank' },
              { name: 'Documents', value: 'documents' }
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`${
                  activeTab === tab.value
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="mt-8">
          {/* Le contenu des onglets sera ajouté dans les prochaines étapes */}
          
          {/* Boutons d'action */}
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
                type="submit"
                disabled={isSaving}
                className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
              >
                {isSaving ? (
                  <>
                    <ArrowPathIcon className="animate-spin -ml-1 mr-2 h-4 w-4" />
                    Enregistrement...
                  </>
                ) : (
                  <>
                    <CheckCircleIcon className="-ml-1 mr-2 h-5 w-5" />
                    Enregistrer les modifications
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Modale de suppression */}
      {showDeleteModal && (
        <div className="fixed z-10 inset-0 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6">
              <div className="sm:flex sm:items-start">
                <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
                  <TrashIcon className="h-6 w-6 text-red-600" />
                </div>
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Supprimer l'assurance
                  </h3>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      Êtes-vous sûr de vouloir supprimer cette assurance ? Cette action est irréversible.
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  onClick={handleDeleteInsurance}
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Supprimer
                </button>
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 sm:mt-0 sm:w-auto sm:text-sm"
                >
                  Annuler
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modale d'ajout de document */}
      {showDocumentModal && (
        <div className="fixed z-10 inset-0 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6">
              <div>
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                  Ajouter un document
                </h3>
                <form onSubmit={handleAddDocument}>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="documentType" className="block text-sm font-medium text-gray-700">
                        Type de document <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="documentType"
                        name="type"
                        value={newDocument.type}
                        onChange={handleDocumentChange}
                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                        required
                      >
                        <option value="Contrat">Contrat</option>
                        <option value="Avenant">Avenant</option>
                        <option value="Conditions">Conditions générales</option>
                        <option value="Attestation">Attestation</option>
                        <option value="Autre">Autre</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Fichier <span className="text-red-500">*</span>
                      </label>
                      <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                        <div className="space-y-1 text-center">
                          <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
                          <div className="flex text-sm text-gray-600">
                            <label
                              htmlFor="file-upload"
                              className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500"
                            >
                              <span>Télécharger un fichier</span>
                              <input
                                id="file-upload"
                                name="file"
                                type="file"
                                className="sr-only"
                                onChange={handleDocumentChange}
                                required
                              />
                            </label>
                            <p className="pl-1">ou glisser-déposer</p>
                          </div>
                          <p className="text-xs text-gray-500">
                            PDF, JPG, PNG jusqu'à 10MB
                          </p>
                        </div>
                      </div>
                      {previewUrl && (
                        <div className="mt-2">
                          <p className="text-sm text-gray-500">Aperçu :</p>
                          <img src={previewUrl} alt="Aperçu" className="mt-1 h-32 object-contain" />
                        </div>
                      )}
                    </div>

                    <div>
                      <label htmlFor="documentName" className="block text-sm font-medium text-gray-700">
                        Nom du document <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="documentName"
                        name="name"
                        value={newDocument.name}
                        onChange={handleDocumentChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                        placeholder="ex: Contrat_MAIF_2023.pdf"
                        required
                      />
                    </div>
                  </div>

                  <div className="mt-5 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-3 sm:grid-flow-row-dense">
                    <button
                      type="submit"
                      className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-primary-600 text-base font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 sm:col-start-2 sm:text-sm"
                      disabled={!newDocument.file || !newDocument.name}
                    >
                      Ajouter le document
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowDocumentModal(false)}
                      className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 sm:mt-0 sm:col-start-1 sm:text-sm"
                    >
                      Annuler
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditInsurance;
