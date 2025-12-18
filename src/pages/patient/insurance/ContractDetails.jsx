import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { DocumentTextIcon, CalendarIcon, CurrencyEuroIcon, UserIcon, ShieldCheckIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

const ContractDetails = () => {
  const { id } = useParams();
  
  // Mock data - replace with API call
  const contract = {
    id: id,
    numero: 'CTR-2023-001',
    type: 'Santé Famille',
    dateDebut: '01/01/2023',
    dateFin: '31/12/2023',
    statut: 'Actif',
    primeMensuelle: 89.90,
    garanties: [
      'Hospitalisation',
      'Consultations médicales',
      'Médicaments',
      'Analyses médicales',
      'Soins dentaires (plafonnés)'
    ],
    beneficiaires: [
      { nom: 'Jean Dupont', lien: 'Titulaire', dateNaissance: '15/03/1980' },
      { nom: 'Marie Dupont', lien: 'Conjoint(e)', dateNaissance: '22/07/1982' },
      { nom: 'Lucas Dupont', lien: 'Enfant', dateNaissance: '10/05/2010' }
    ]
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link 
          to="/patient/assurance/contrats" 
          className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-900"
        >
          <ArrowLeftIcon className="h-4 w-4 mr-1" />
          Retour à la liste des contrats
        </Link>
      </div>
      
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 flex justify-between items-center border-b border-gray-200">
          <div>
            <h3 className="text-lg leading-6 font-medium text-gray-900">Détails du contrat</h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">Informations détaillées sur votre contrat d'assurance</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            contract.statut === 'Actif' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
          }`}>
            {contract.statut}
          </span>
        </div>
        
        <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
          <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500 flex items-center">
                <DocumentTextIcon className="h-5 w-5 text-gray-400 mr-2" />
                Numéro de contrat
              </dt>
              <dd className="mt-1 text-sm text-gray-900">{contract.numero}</dd>
            </div>
            
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500 flex items-center">
                <ShieldCheckIcon className="h-5 w-5 text-gray-400 mr-2" />
                Type de contrat
              </dt>
              <dd className="mt-1 text-sm text-gray-900">{contract.type}</dd>
            </div>
            
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500 flex items-center">
                <CalendarIcon className="h-5 w-5 text-gray-400 mr-2" />
                Période de couverture
              </dt>
              <dd className="mt-1 text-sm text-gray-900">
                Du {contract.dateDebut} au {contract.dateFin}
              </dd>
            </div>
            
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-gray-500 flex items-center">
                <CurrencyEuroIcon className="h-5 w-5 text-gray-400 mr-2" />
                Prime mensuelle
              </dt>
              <dd className="mt-1 text-sm text-gray-900">
                {contract.primeMensuelle.toFixed(2)} €
              </dd>
            </div>
          </dl>
        </div>
        
        <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
          <h4 className="text-md font-medium text-gray-900 mb-4">Garanties incluses</h4>
          <ul className="list-disc pl-5 space-y-2">
            {contract.garanties.map((garantie, index) => (
              <li key={index} className="text-sm text-gray-700">{garantie}</li>
            ))}
          </ul>
        </div>
        
        <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
          <h4 className="text-md font-medium text-gray-900 mb-4">Bénéficiaires</h4>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nom
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Lien
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date de naissance
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {contract.beneficiaires.map((beneficiaire, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {beneficiaire.nom}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {beneficiaire.lien}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {beneficiaire.dateNaissance}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="bg-gray-50 px-4 py-4 sm:px-6 flex justify-end space-x-3">
          <button
            type="button"
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Télécharger le contrat
          </button>
          <button
            type="button"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Modifier le contrat
          </button>
        </div>
      </div>
      
      <div className="mt-8">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Documents associés</h3>
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            <li>
              <a href="#" className="block hover:bg-gray-50">
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-indigo-600 truncate">Contrat d'assurance signé</p>
                    <div className="ml-2 flex-shrink-0 flex">
                      <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        PDF
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <p className="flex items-center text-sm text-gray-500">
                        Ajouté le 15/01/2023
                      </p>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                      <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                      </svg>
                      2.4 Mo
                    </div>
                  </div>
                </div>
              </a>
            </li>
            {/* Add more documents as needed */}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ContractDetails;
