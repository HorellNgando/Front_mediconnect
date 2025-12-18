import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  DocumentTextIcon,
  ShieldCheckIcon,
  CreditCardIcon,
  DocumentIcon,
  PlusIcon,
  ArrowPathIcon,
  ArrowDownTrayIcon,
  ArrowUpTrayIcon,
  BuildingOfficeIcon,
  UserIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  CheckCircleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

// Données factices pour les contrats d'assurance
const insurancePolicies = [
  {
    id: 1,
    policyNumber: 'POL123456789',
    type: 'Santé complémentaire',
    status: 'active',
    startDate: '01/01/2023',
    endDate: '31/12/2023',
    company: 'MUTUELLE SANTÉ PLUS',
    holder: 'Martin DUPONT',
    beneficiaries: ['Martin DUPONT', 'Sophie DUPONT'],
    coverage: {
      hospitalization: '100%',
      consultation: '70%',
      optical: '200€/an',
      dental: '200€/an',
      medication: '70%'
    },
    documents: [
      { id: 1, name: 'Contrat complet', type: 'PDF', date: '15/01/2023', size: '2.4 MB' },
      { id: 2, name: 'Conditions générales', type: 'PDF', date: '15/01/2023', size: '1.8 MB' },
    ]
  },
  {
    id: 2,
    policyNumber: 'POL987654321',
    type: 'Responsabilité Civile',
    status: 'active',
    startDate: '01/01/2023',
    endDate: '31/12/2023',
    company: 'ASSURPROTECT',
    holder: 'Martin DUPONT',
    coverage: {
      civilLiability: '5 000 000€',
      legalProtection: '15 000€',
      familyProtection: 'Incluse'
    },
    documents: [
      { id: 1, name: 'Contrat RC', type: 'PDF', date: '10/02/2023', size: '1.2 MB' },
    ]
  }
];

// Données factices pour l'historique des remboursements
const refundHistory = [
  {
    id: 1,
    date: '15/11/2023',
    description: 'Consultation Dr. Martin',
    amount: 25.00,
    refund: 17.50,
    status: 'remboursé',
    policy: 'POL123456789'
  },
  {
    id: 2,
    date: '05/11/2023',
    description: 'Lunettes de vue',
    amount: 450.00,
    refund: 200.00,
    status: 'remboursé',
    policy: 'POL123456789'
  },
  {
    id: 3,
    date: '20/10/2023',
    description: 'Dentiste - Détartrage',
    amount: 90.00,
    refund: 63.00,
    status: 'en cours',
    policy: 'POL123456789'
  },
];

// Données factices pour les contacts d'assurance
const insuranceContacts = [
  {
    id: 1,
    company: 'MUTUELLE SANTÉ PLUS',
    type: 'Santé',
    phone: '0 800 123 456',
    email: 'contact@mutuellesanteplus.fr',
    address: '25 Rue de la Paix, 75002 Paris',
    emergency: '0 800 123 457 (24/7)'
  },
  {
    id: 2,
    company: 'ASSURPROTECT',
    type: 'Responsabilité Civile',
    phone: '0 800 987 654',
    email: 'client@assurprotect.fr',
    address: '42 Avenue des Champs-Élysées, 75008 Paris',
    emergency: '0 800 987 655 (24/7)'
  }
];

const Insurance = () => {
  const [activeTab, setActiveTab] = useState('policies');
  const [selectedPolicy, setSelectedPolicy] = useState(null);

  const handlePolicySelect = (policy) => {
    setSelectedPolicy(policy);
  };

  const renderPolicyCard = (policy) => (
    <div 
      key={policy.id}
      onClick={() => handlePolicySelect(policy)}
      className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
        selectedPolicy?.id === policy.id 
          ? 'border-primary-500 bg-primary-50' 
          : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center">
            <ShieldCheckIcon className="h-6 w-6 text-primary-600 mr-3" />
            <h3 className="text-lg font-semibold text-gray-900">{policy.type}</h3>
          </div>
          <p className="mt-2 text-sm text-gray-600">N° {policy.policyNumber}</p>
          <div className="mt-3 flex items-center">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              policy.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
            }`}>
              {policy.status === 'active' ? 'Actif' : 'Inactif'}
            </span>
            <span className="ml-2 text-sm text-gray-500">
              Du {policy.startDate} au {policy.endDate}
            </span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-gray-500">Assureur</p>
          <p className="text-sm text-gray-900">{policy.company}</p>
        </div>
      </div>
    </div>
  );

  const renderPolicyDetails = () => {
    if (!selectedPolicy) return null;

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{selectedPolicy.type}</h2>
              <p className="text-sm text-gray-500">N° {selectedPolicy.policyNumber}</p>
            </div>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
              selectedPolicy.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
            }`}>
              {selectedPolicy.status === 'active' ? 'Actif' : 'Inactif'}
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-4">INFORMATIONS DU CONTRAT</h3>
              <dl className="space-y-3">
                <div className="flex justify-between">
                  <dt className="text-sm text-gray-500">Société d'assurance</dt>
                  <dd className="text-sm font-medium text-gray-900">{selectedPolicy.company}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-sm text-gray-500">Souscripteur</dt>
                  <dd className="text-sm font-medium text-gray-900">{selectedPolicy.holder}</dd>
                </div>
                {selectedPolicy.beneficiaries && (
                  <div className="flex justify-between">
                    <dt className="text-sm text-gray-500">Bénéficiaires</dt>
                    <dd className="text-sm font-medium text-gray-900">
                      {selectedPolicy.beneficiaries.join(', ')}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-sm text-gray-500">Période de couverture</dt>
                  <dd className="text-sm font-medium text-gray-900">
                    Du {selectedPolicy.startDate} au {selectedPolicy.endDate}
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-4">GARANTIES</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                {Object.entries(selectedPolicy.coverage).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                    <span className="text-sm text-gray-600 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className="text-sm font-medium text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">DOCUMENTS</h3>
              <button className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center">
                <PlusIcon className="h-4 w-4 mr-1" />
                Ajouter un document
              </button>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <ul className="divide-y divide-gray-200">
                {selectedPolicy.documents.map((doc) => (
                  <li key={doc.id} className="px-4 py-3 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <DocumentTextIcon className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                          <p className="text-xs text-gray-500">{doc.date} • {doc.size}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-1.5 text-gray-400 hover:text-gray-600">
                          <ArrowDownTrayIcon className="h-5 w-5" />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-gray-600">
                          <DocumentTextIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderRefundHistory = () => (
    <div className="overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Historique des remboursements</h2>
          <p className="mt-1 text-sm text-gray-500">Suivez l'état de vos demandes de remboursement</p>
        </div>
        <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
          <ArrowPathIcon className="-ml-1 mr-2 h-5 w-5" />
          Actualiser
        </button>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Description
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Montant
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Remboursement
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {refundHistory.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {item.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.description}
                    <p className="text-xs text-gray-400">N° {item.policy}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-500">
                    {item.amount.toFixed(2)} €
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium text-primary-600">
                    {item.refund.toFixed(2)} €
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      item.status === 'remboursé' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {item.status === 'remboursé' ? 'Remboursé' : 'En cours'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-primary-600 hover:text-primary-900 mr-4">
                      <ArrowDownTrayIcon className="h-5 w-5" />
                    </button>
                    <button className="text-gray-400 hover:text-gray-600">
                      <DocumentTextIcon className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
          <div className="flex-1 flex justify-between sm:hidden">
            <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
              Précédent
            </button>
            <button className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
              Suivant
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Affichage de <span className="font-medium">1</span> à <span className="font-medium">3</span> sur{' '}
                <span className="font-medium">3</span> résultats
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                <button className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                  <span className="sr-only">Précédent</span>
                  <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
                <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-primary-700 bg-blue-50">
                  1
                </button>
                <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  2
                </button>
                <button className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                  <span className="sr-only">Suivant</span>
                  <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContacts = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Contacts d'urgence</h2>
        <p className="mt-1 text-sm text-gray-500">
          Coordonnées de vos assureurs et services d'urgence
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {insuranceContacts.map((contact) => (
          <div key={contact.id} className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-blue-100 p-3 rounded-lg">
                  <BuildingOfficeIcon className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">{contact.company}</h3>
                  <p className="text-sm text-gray-500">{contact.type}</p>
                </div>
              </div>
              
              <div className="mt-6 space-y-4">
                <div className="flex">
                  <PhoneIcon className="flex-shrink-0 h-5 w-5 text-gray-400" />
                  <p className="ml-3 text-sm text-gray-700">{contact.phone}</p>
                </div>
                <div className="flex">
                  <EnvelopeIcon className="flex-shrink-0 h-5 w-5 text-gray-400" />
                  <p className="ml-3 text-sm text-gray-700">{contact.email}</p>
                </div>
                <div className="flex">
                  <MapPinIcon className="flex-shrink-0 h-5 w-5 text-gray-400" />
                  <p className="ml-3 text-sm text-gray-700">{contact.address}</p>
                </div>
                {contact.emergency && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <h4 className="text-sm font-medium text-gray-900 mb-2 flex items-center">
                      <span className="flex h-2.5 w-2.5 rounded-full bg-red-500 mr-2"></span>
                      Urgence 24/7
                    </h4>
                    <div className="flex items-center">
                      <PhoneIcon className="flex-shrink-0 h-5 w-5 text-red-500" />
                      <p className="ml-2 text-sm font-medium text-red-600">{contact.emergency}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="bg-gray-50 px-5 py-3 flex justify-end">
              <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                Contacter
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-blue-50 rounded-lg p-6">
        <div className="flex">
          <div className="flex-shrink-0">
            <InformationCircleIcon className="h-5 w-5 text-blue-400" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">Besoin d'aide ?</h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>
                Pour toute question concernant vos contrats d'assurance ou vos remboursements, n'hésitez pas à contacter notre service client au <span className="font-medium">0 800 123 456</span> (appel gratuit) ou à envoyer un email à <span className="font-medium">assistance@monservice.fr</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mon espace assurance</h1>
        <p className="mt-1 text-sm text-gray-500">
          Gérez vos contrats d'assurance, vos remboursements et vos documents en ligne
        </p>
      </div>

      {/* Navigation par onglets */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('policies')}
            className={`pb-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'policies'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Mes contrats
          </button>
          <button
            onClick={() => setActiveTab('refunds')}
            className={`pb-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'refunds'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Remboursements
          </button>
          <button
            onClick={() => setActiveTab('contacts')}
            className={`pb-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'contacts'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Contacts utiles
          </button>
        </nav>
      </div>

      {/* Contenu des onglets */}
      <div className="py-4">
        {activeTab === 'policies' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Mes contrats d'assurance</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Consultez et gérez tous vos contrats d'assurance en un seul endroit
                </p>
              </div>
              <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
                Nouveau contrat
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Liste des contrats */}
              <div className="lg:col-span-1 space-y-4">
                {insurancePolicies.map((policy) => (
                  <div key={policy.id}>
                    {renderPolicyCard(policy)}
                  </div>
                ))}
                
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-gray-400 hover:bg-gray-50 cursor-pointer transition-colors duration-200">
                  <div className="mx-auto h-12 w-12 text-gray-400">
                    <PlusIcon className="h-full w-full" />
                  </div>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">Ajouter un contrat</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Ajoutez un nouveau contrat d'assurance à votre espace
                  </p>
                </div>
              </div>

              {/* Détails du contrat sélectionné */}
              <div className="lg:col-span-2">
                {selectedPolicy ? (
                  renderPolicyDetails()
                ) : (
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                    <ShieldCheckIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun contrat sélectionné</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Sélectionnez un contrat dans la liste pour en voir les détails
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'refunds' && renderRefundHistory()}
        {activeTab === 'contacts' && renderContacts()}
      </div>
    </div>
  );
};

export default Insurance;
