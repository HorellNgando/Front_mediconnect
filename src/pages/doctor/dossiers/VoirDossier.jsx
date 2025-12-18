import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeftIcon,
  DocumentTextIcon,
  UserCircleIcon,
  CalendarIcon,
  ClockIcon,
  PencilIcon,
  PlusIcon,
  TrashIcon,
  ArrowDownTrayIcon,
  PrinterIcon,
  DocumentDuplicateIcon,
  DocumentArrowDownIcon,
  DocumentMagnifyingGlassIcon,
  FolderIcon,
  FolderOpenIcon,
  ClipboardDocumentListIcon,
  ClipboardDocumentCheckIcon,
  ClipboardDocumentIcon,
  ClipboardIcon
} from '@heroicons/react/24/outline';

// Données factices pour la démo
const dossierData = {
  id: '1',
  patient: {
    id: 1,
    nom: 'Jean Dupont',
    dateNaissance: '15/03/1985',
    genre: 'Homme',
    numeroSecuriteSociale: '1 85 03 15 123 456 78',
    adresse: '123 Rue de la République, 75001 Paris',
    telephone: '06 12 34 56 78',
    email: 'jean.dupont@example.com',
    groupeSanguin: 'A+',
    poids: 75,
    taille: 178,
    antecedents: 'Hypertension artérielle, Allergie à la pénicilline',
    traitements: 'Amlodipine 10mg 1x/jour',
    medecinTraitant: 'Dr. Martin Durand'
  },
  documents: [
    {
      id: 1,
      type: 'compte-rendu',
      titre: 'Consultation du 15/12/2023',
      date: '2023-12-15',
      auteur: 'Dr. Martin Durand',
      specialite: 'Médecine Générale',
      contenu: 'Le patient se plaint de maux de tête fréquents. La tension artérielle est à 14/9. Le patient suit bien son traitement mais doit améliorer son hygiène de vie.'
    },
    {
      id: 2,
      type: 'ordonnance',
      titre: 'Ordonnance du 15/12/2023',
      date: '2023-12-15',
      auteur: 'Dr. Martin Durand',
      medicaments: [
        { nom: 'Amlodipine 10mg', posologie: '1 comprimé par jour', duree: '30 jours' },
        { nom: 'Paracétamol 1000mg', posologie: '1 comprimé si douleur', duree: '7 jours' }
      ]
    },
    {
      id: 3,
      type: 'examen',
      titre: 'Bilan sanguin complet',
      date: '2023-11-20',
      laboratoire: 'Laboratoire Central',
      resultats: 'Hémoglobine: 14.5 g/dL, Glycémie: 0.95 g/L, Créatinine: 10 mg/L',
      fichier: 'bilan_sang_20231120.pdf'
    },
    {
      id: 4,
      type: 'imagerie',
      titre: 'Radiographie thoracique',
      date: '2023-10-15',
      typeExamen: 'Radiographie',
      zone: 'Thorax',
      resultat: 'Poumons clairs, pas de foyer infectieux visible',
      fichier: 'radio_thorax_20231015.jpg'
    }
  ],
  consultations: [
    { id: 1, date: '2023-12-15', type: 'Consultation de suivi', motif: 'Suivi hypertension', medecin: 'Dr. Martin Durand' },
    { id: 2, date: '2023-11-10', type: 'Consultation', motif: 'Bilan annuel', medecin: 'Dr. Martin Durand' },
    { id: 3, date: '2023-09-05', type: 'Téléconsultation', motif: 'Renouvellement ordonnance', medecin: 'Dr. Sophie Martin' }
  ]
};

const VoirDossier = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('resume');
  const [dossier, setDossier] = useState(null);
  const [loading, setLoading] = useState(true);

  // Simuler le chargement des données
  useEffect(() => {
    const timer = setTimeout(() => {
      setDossier(dossierData);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!dossier) {
    return (
      <div className="text-center py-12">
        <DocumentMagnifyingGlassIcon className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">Dossier introuvable</h3>
        <p className="mt-1 text-sm text-gray-500">Le dossier demandé n'a pas pu être chargé.</p>
        <div className="mt-6">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <ArrowLeftIcon className="-ml-1 mr-2 h-5 w-5" />
            Retour à la liste des dossiers
          </button>
        </div>
      </div>
    );
  }

  const { patient, documents, consultations } = dossier;

  const renderDocumentIcon = (type) => {
    switch(type) {
      case 'compte-rendu':
        return <DocumentTextIcon className="h-5 w-5 text-blue-500" />;
      case 'ordonnance':
        return <ClipboardDocumentListIcon className="h-5 w-5 text-green-500" />;
      case 'examen':
        return <DocumentMagnifyingGlassIcon className="h-5 w-5 text-purple-500" />;
      case 'imagerie':
        return <DocumentDuplicateIcon className="h-5 w-5 text-yellow-500" />;
      default:
        return <DocumentTextIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* En-tête */}
      <div className="md:flex md:items-center md:justify-between mb-8">
        <div className="flex-1 min-w-0">
          <nav className="flex" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-4">
              <li>
                <div>
                  <button
                    onClick={() => navigate('/medecin/dossiers')}
                    className="text-sm font-medium text-gray-500 hover:text-gray-700"
                  >
                    Dossiers
                  </button>
                </div>
              </li>
              <li>
                <div className="flex items-center">
                  <svg
                    className="flex-shrink-0 h-5 w-5 text-gray-400"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="ml-4 text-sm font-medium text-gray-500">
                    {patient.nom}
                  </span>
                </div>
              </li>
            </ol>
          </nav>
          <h2 className="mt-2 text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Dossier médical de {patient.nom}
          </h2>
          <div className="mt-1 flex flex-col sm:flex-row sm:flex-wrap sm:mt-0 sm:space-x-6">
            <div className="mt-2 flex items-center text-sm text-gray-500">
              <UserCircleIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
              {patient.genre}, {new Date().getFullYear() - parseInt(patient.dateNaissance.split('/')[2])} ans
            </div>
            <div className="mt-2 flex items-center text-sm text-gray-500">
              <CalendarIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
              Né(e) le {patient.dateNaissance}
            </div>
            <div className="mt-2 flex items-center text-sm text-gray-500">
              <ClipboardIcon className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
              N° SS: {patient.numeroSecuriteSociale}
            </div>
          </div>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4
        space-x-3">
          <button
            type="button"
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <PrinterIcon className="-ml-1 mr-2 h-5 w-5 text-gray-500" />
            Imprimer
          </button>
          <Link
            to={`/medecin/dossiers/nouveau-document/${id}`}
            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
            Ajouter un document
          </Link>
        </div>
      </div>

      {/* Navigation par onglets */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('resume')}
            className={`${activeTab === 'resume' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Résumé
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`${activeTab === 'documents' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Documents
          </button>
          <button
            onClick={() => setActiveTab('consultations')}
            className={`${activeTab === 'consultations' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Consultations
          </button>
          <button
            onClick={() => setActiveTab('antecedents')}
            className={`${activeTab === 'antecedents' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Antécédents
          </button>
          <button
            onClick={() => setActiveTab('traitements')}
            className={`${activeTab === 'traitements' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Traitements
          </button>
        </nav>
      </div>

      {/* Contenu des onglets */}
      <div className="mt-6">
        {activeTab === 'resume' && (
          <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Résumé du dossier
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">
                Informations générales et aperçu du dossier médical.
              </p>
            </div>
            <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
              <dl className="sm:divide-y sm:divide-gray-200">
                <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                  <dt className="text-sm font-medium text-gray-500">
                    Dernière consultation
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    {consultations.length > 0 ? (
                      <div>
                        <p>{consultations[0].date} - {consultations[0].type}</p>
                        <p className="text-sm text-gray-500">{consultations[0].motif}</p>
                      </div>
                    ) : 'Aucune consultation enregistrée'}
                  </dd>
                </div>
                <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                  <dt className="text-sm font-medium text-gray-500">
                    Documents récents
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    <ul className="border border-gray-200 rounded-md divide-y divide-gray-200">
                      {documents.slice(0, 3).map((doc) => (
                        <li key={doc.id} className="pl-3 pr-4 py-3 flex items-center justify-between text-sm">
                          <div className="w-0 flex-1 flex items-center">
                            {renderDocumentIcon(doc.type)}
                            <span className="ml-2 flex-1 w-0 truncate">
                              {doc.titre}
                            </span>
                          </div>
                          <div className="ml-4 flex-shrink-0">
                            <button className="font-medium text-blue-600 hover:text-blue-500">
                              Voir
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-2 text-right">
                      <button 
                        onClick={() => setActiveTab('documents')}
                        className="text-sm font-medium text-blue-600 hover:text-blue-500"
                      >
                        Voir tous les documents →
                      </button>
                    </div>
                  </dd>
                </div>
                <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                  <dt className="text-sm font-medium text-gray-500">
                    Antécédents médicaux
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    {patient.antecedents || 'Aucun antécédent enregistré'}
                  </dd>
                </div>
                <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                  <dt className="text-sm font-medium text-gray-500">
                    Traitements en cours
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    {patient.traitements || 'Aucun traitement en cours'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Documents médicaux
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">
                Liste complète des documents du dossier médical.
              </p>
            </div>
            <div className="border-t border-gray-200">
              <ul className="divide-y divide-gray-200">
                {documents.map((doc) => (
                  <li key={doc.id}>
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          {renderDocumentIcon(doc.type)}
                          <p className="ml-3 text-sm font-medium text-blue-600 truncate">
                            {doc.titre}
                          </p>
                        </div>
                        <div className="ml-2 flex-shrink-0 flex">
                          <button className="mr-3 bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus:outline-none">
                            <ArrowDownTrayIcon className="h-5 w-5" />
                          </button>
                          <button className="bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus:outline-none">
                            <PrinterIcon className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            {doc.auteur || doc.laboratoire}
                          </p>
                          <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                            <CalendarIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                            {doc.date}
                          </p>
                        </div>
                      </div>
                      {doc.contenu && (
                        <div className="mt-2 text-sm text-gray-700 line-clamp-2">
                          {doc.contenu}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'consultations' && (
          <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Historique des consultations
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">
                Liste des consultations passées et à venir.
              </p>
            </div>
            <div className="border-t border-gray-200">
              <ul className="divide-y divide-gray-200">
                {consultations.map((consult) => (
                  <li key={consult.id} className="px-4 py-4 sm:px-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-blue-600">
                          {consult.type}
                        </p>
                        <p className="text-sm text-gray-900">{consult.motif}</p>
                      </div>
                      <div className="ml-2 flex-shrink-0 flex">
                        <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          {consult.date}
                        </p>
                      </div>
                    </div>
                    <div className="mt-2 sm:flex sm:justify-between">
                      <div className="sm:flex">
                        <p className="flex items-center text-sm text-gray-500">
                          {consult.medecin}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'antecedents' && (
          <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:px-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Antécédents médicaux
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm text-gray-500">
                    Historique médical et antécédents du patient.
                  </p>
                </div>
                <button
                  type="button"
                  className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <PencilIcon className="-ml-1 mr-1 h-4 w-4" />
                  Modifier
                </button>
              </div>
            </div>
            <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
              <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">
                    Antécédents médicaux
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {patient.antecedents || 'Aucun antécédent enregistré'}
                  </dd>
                </div>
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">
                    Allergies
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {patient.antecedents ? 'Allergie à la pénicilline' : 'Aucune allergie connue'}
                  </dd>
                </div>
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">
                    Antécédents familiaux
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    Hypertension artérielle dans la famille (père)
                  </dd>
                </div>
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">
                    Habitudes de vie
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    Non-fumeur, consommation d'alcool occasionnelle, activité physique modérée
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        {activeTab === 'traitements' && (
          <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:px-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Traitements en cours
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm text-gray-500">
                    Médicaments et traitements actuels.
                  </p>
                </div>
                <button
                  type="button"
                  className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <PlusIcon className="-ml-1 mr-1 h-4 w-4" />
                  Nouveau traitement
                </button>
              </div>
            </div>
            <div className="border-t border-gray-200">
              <ul className="divide-y divide-gray-200">
                {documents
                  .filter(doc => doc.type === 'ordonnance')
                  .map((ordonnance) => (
                    <li key={ordonnance.id} className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-blue-600">
                            {ordonnance.titre}
                          </p>
                          <p className="text-sm text-gray-500">
                            Prescrite par {ordonnance.auteur}
                          </p>
                        </div>
                        <div className="ml-2 flex-shrink-0">
                          <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            {ordonnance.date}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <ul className="list-disc pl-5 space-y-2">
                          {ordonnance.medicaments.map((med, idx) => (
                            <li key={idx} className="text-sm text-gray-700">
                              <span className="font-medium">{med.nom}</span> - {med.posologie} pendant {med.duree}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VoirDossier;
