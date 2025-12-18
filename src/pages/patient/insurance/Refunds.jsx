import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeftIcon,
  ArrowDownTrayIcon,
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
  CurrencyEuroIcon,
  DocumentTextIcon,
  BanknotesIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

// Données factices pour les remboursements
const refunds = [
  {
    id: 'REF-2023-1001',
    date: '10/12/2023',
    invoiceId: 'INV-2023-001',
    description: 'Consultation Dr. Martin Dupont',
    amount: 25.00,
    refundAmount: 17.50,
    status: 'completed',
    type: 'Consultation',
    paymentDate: '12/12/2023',
    paymentMethod: 'Virement bancaire',
    documents: ['facture.pdf']
  },
  {
    id: 'REF-2023-1002',
    date: '05/12/2023',
    invoiceId: 'INV-2023-003',
    description: 'Consultation Dr. Jean Lefebvre - Ophtalmologie',
    amount: 55.00,
    refundAmount: 38.50,
    status: 'in_progress',
    type: 'Consultation',
    paymentDate: null,
    paymentMethod: null,
    documents: ['facture.pdf', 'ordonnance.pdf']
  },
  {
    id: 'REF-2023-1003',
    date: '25/11/2023',
    invoiceId: 'INV-2023-004',
    description: 'Soins dentaires - Dr. Marie Laurent',
    amount: 90.00,
    refundAmount: 63.00,
    status: 'completed',
    type: 'Soins dentaires',
    paymentDate: '28/11/2023',
    paymentMethod: 'Virement bancaire',
    documents: ['facture_dentiste.pdf']
  },
  {
    id: 'REF-2023-1004',
    date: '15/11/2023',
    invoiceId: 'INV-2023-005',
    description: 'Radiographie - Dr. Thomas Petit',
    amount: 120.00,
    refundAmount: 84.00,
    status: 'completed',
    type: 'Radiographie',
    paymentDate: '18/11/2023',
    paymentMethod: 'Virement bancaire',
    documents: ['facture_radio.pdf']
  },
  {
    id: 'REF-2023-1005',
    date: '10/11/2023',
    invoiceId: 'INV-2023-002',
    description: 'Consultation Dr. Sophie Martin - Dermatologie',
    amount: 45.00,
    refundAmount: 0,
    status: 'rejected',
    type: 'Consultation',
    paymentDate: null,
    paymentMethod: null,
    reason: "Dépassement d'honoraires non pris en charge",
    documents: ['facture_dermato.pdf']
  }
];

const statusStyles = {
  completed: 'bg-green-100 text-green-800',
  in_progress: 'bg-blue-100 text-blue-800',
  pending: 'bg-yellow-100 text-yellow-800',
  rejected: 'bg-red-100 text-red-800'
};

const Refunds = () => {
  const navigate = useNavigate();
  const [selectedRefund, setSelectedRefund] = useState(null);
  const [filters, setFilters] = useState({
    status: 'all',
    dateFrom: '',
    dateTo: '',
    type: 'all',
    search: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  const filteredRefunds = refunds.filter(refund => {
    // Filtre par statut
    if (filters.status !== 'all' && refund.status !== filters.status) {
      return false;
    }
    
    // Filtre par type
    if (filters.type !== 'all' && refund.type !== filters.type) {
      return false;
    }
    
    // Filtre par date
    if (filters.dateFrom || filters.dateTo) {
      const refundDate = new Date(
        refund.date.split('/').reverse().join('-') + 'T00:00:00'
      );
      
      if (filters.dateFrom) {
        const fromDate = new Date(filters.dateFrom + 'T00:00:00');
        if (refundDate < fromDate) return false;
      }
      
      if (filters.dateTo) {
        const toDate = new Date(filters.dateTo + 'T23:59:59');
        if (refundDate > toDate) return false;
      }
    }
    
    // Filtre par recherche
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return (
        refund.id.toLowerCase().includes(searchLower) ||
        refund.description.toLowerCase().includes(searchLower) ||
        refund.invoiceId.toLowerCase().includes(searchLower)
      );
    }
    
    return true;
  });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const resetFilters = () => {
    setFilters({
      status: 'all',
      dateFrom: '',
      dateTo: '',
      type: 'all',
      search: ''
    });
  };

  const totalRefunded = filteredRefunds
    .filter(refund => refund.status === 'completed')
    .reduce((sum, refund) => sum + refund.refundAmount, 0);

  const pendingRefunds = filteredRefunds.filter(
    refund => refund.status === 'in_progress' || refund.status === 'pending'
  ).length;

  const refundTypes = [...new Set(refunds.map(refund => refund.type))];

  const getStatusLabel = (status) => {
    switch (status) {
      case 'completed':
        return 'Terminé';
      case 'in_progress':
        return 'En cours';
      case 'pending':
        return 'En attente';
      case 'rejected':
        return 'Rejeté';
      default:
        return status;
    }
  };

  return (
    <div className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Retour
        </button>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Mes remboursements</h1>
            <p className="mt-1 text-sm text-gray-500">
              Suivez l'état de vos demandes de remboursement
            </p>
          </div>
          <Link
            to="/patient/assurance/upload"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <DocumentTextIcon className="-ml-1 mr-2 h-5 w-5" />
            Nouvelle demande
          </Link>
        </div>
      </div>

      {/* Cartes de synthèse */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-500 rounded-md p-3">
                <BanknotesIcon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Total remboursé
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {totalRefunded.toFixed(2)} €
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-yellow-500 rounded-md p-3">
                <ClockIcon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    En attente
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {pendingRefunds}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-500 rounded-md p-3">
                <CheckCircleIcon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Demandes traitées
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {filteredRefunds.filter(r => r.status === 'completed').length}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-red-500 rounded-md p-3">
                <XCircleIcon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Demandes rejetées
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {filteredRefunds.filter(r => r.status === 'rejected').length}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-8">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium leading-6 text-gray-900">
              Filtres
            </h3>
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              {showFilters ? 'Masquer les filtres' : 'Afficher les filtres'}
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="border-b border-gray-200 px-4 py-5 sm:px-6">
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
              <div className="sm:col-span-2">
                <label htmlFor="search" className="block text-sm font-medium text-gray-700">
                  Recherche
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    name="search"
                    id="search"
                    value={filters.search}
                    onChange={handleFilterChange}
                    className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md"
                    placeholder="N° remboursement, facture, description..."
                  />
                </div>
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                  Statut
                </label>
                <select
                  id="status"
                  name="status"
                  value={filters.status}
                  onChange={handleFilterChange}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                >
                  <option value="all">Tous les statuts</option>
                  <option value="completed">Terminé</option>
                  <option value="in_progress">En cours</option>
                  <option value="pending">En attente</option>
                  <option value="rejected">Rejeté</option>
                </select>
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="type" className="block text-sm font-medium text-gray-700">
                  Type
                </label>
                <select
                  id="type"
                  name="type"
                  value={filters.type}
                  onChange={handleFilterChange}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                >
                  <option value="all">Tous les types</option>
                  {refundTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="dateRange" className="block text-sm font-medium text-gray-700">
                  Période
                </label>
                <div className="mt-1 grid grid-cols-2 gap-2">
                  <input
                    type="date"
                    name="dateFrom"
                    value={filters.dateFrom}
                    onChange={handleFilterChange}
                    className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md"
                    placeholder="De"
                  />
                  <input
                    type="date"
                    name="dateTo"
                    value={filters.dateTo}
                    onChange={handleFilterChange}
                    className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md"
                    placeholder="À"
                  />
                </div>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Réinitialiser les filtres
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Liste des remboursements */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  N° Remboursement
                </th>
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
                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredRefunds.length > 0 ? (
                filteredRefunds.map((refund) => (
                  <tr 
                    key={refund.id} 
                    className={`hover:bg-gray-50 ${selectedRefund === refund.id ? 'bg-blue-50' : ''}`}
                    onClick={() => setSelectedRefund(selectedRefund === refund.id ? null : refund.id)}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {refund.id}
                      <div className="text-xs text-gray-500">
                        Facture: {refund.invoiceId}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {refund.date}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div className="line-clamp-2">
                        {refund.description}
                      </div>
                      {refund.status === 'rejected' && refund.reason && (
                        <div className="mt-1 text-xs text-red-600">
                          <span className="font-medium">Motif :</span> {refund.reason.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900 font-medium">
                      {refund.amount.toFixed(2)} €
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900 font-medium">
                      {refund.refundAmount > 0 ? (
                        <span className="text-green-600">+{refund.refundAmount.toFixed(2)} €</span>
                      ) : (
                        <span className="text-gray-500">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusStyles[refund.status]}`}>
                        {getStatusLabel(refund.status)}
                      </span>
                      {refund.paymentDate && (
                        <div className="text-xs text-gray-500 mt-1">
                          Payé le {refund.paymentDate}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button
                          type="button"
                          className="text-gray-400 hover:text-gray-600"
                          title="Télécharger"
                        >
                          <ArrowDownTrayIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center">
                    <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun remboursement trouvé</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Aucun remboursement ne correspond à vos critères de recherche.
                    </p>
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                      >
                        Réinitialiser les filtres
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <nav className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6" aria-label="Pagination">
          <div className="hidden sm:block">
            <p className="text-sm text-gray-700">
              Affichage de <span className="font-medium">1</span> à <span className="font-medium">{filteredRefunds.length}</span> sur{' '}
              <span className="font-medium">{filteredRefunds.length}</span> résultats
            </p>
          </div>
          <div className="flex-1 flex justify-between sm:justify-end">
            <button
              className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              disabled
            >
              Précédent
            </button>
            <button
              className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              disabled={filteredRefunds.length <= 10}
            >
              Suivant
            </button>
          </div>
        </nav>
      </div>

      {/* Panneau latéral des détails */}
      {selectedRefund && (
        <div className="fixed inset-0 overflow-hidden z-50">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={() => setSelectedRefund(null)}></div>
            <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
              <div className="w-screen max-w-md">
                <div className="h-full flex flex-col bg-white shadow-xl overflow-y-scroll">
                  <div className="flex-1 py-6 overflow-y-auto px-4 sm:px-6">
                    <div className="flex items-start justify-between">
                      <h2 className="text-lg font-medium text-gray-900">Détails du remboursement</h2>
                      <div className="ml-3 h-7 flex items-center">
                        <button
                          type="button"
                          className="-m-2 p-2 text-gray-400 hover:text-gray-500"
                          onClick={() => setSelectedRefund(null)}
                        >
                          <span className="sr-only">Fermer le panneau</span>
                          <XCircleIcon className="h-6 w-6" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-8">
                      <div className="flow-root">
                        <div className="space-y-6">
                          <div>
                            <h3 className="text-md font-medium text-gray-900">Informations générales</h3>
                            <dl className="mt-2 border-t border-b border-gray-200 divide-y divide-gray-200">
                              <div className="py-3 flex justify-between text-sm font-medium">
                                <dt className="text-gray-500">N° de remboursement</dt>
                                <dd className="text-gray-900">REF-2023-1001</dd>
                              </div>
                              <div className="py-3 flex justify-between text-sm">
                                <dt className="text-gray-500">Date de la demande</dt>
                                <dd className="text-gray-900">10/12/2023</dd>
                              </div>
                              <div className="py-3 flex justify-between text-sm">
                                <dt className="text-gray-500">Statut</dt>
                                <dd>
                                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                    Terminé
                                  </span>
                                </dd>
                              </div>
                              <div className="py-3 flex justify-between text-sm">
                                <dt className="text-gray-500">Date de paiement</dt>
                                <dd className="text-gray-900">12/12/2023</dd>
                              </div>
                              <div className="py-3 flex justify-between text-sm">
                                <dt className="text-gray-500">Moyen de paiement</dt>
                                <dd className="text-gray-900">Virement bancaire</dd>
                              </div>
                            </dl>
                          </div>

                          <div>
                            <h3 className="text-md font-medium text-gray-900">Détails de la facture</h3>
                            <div className="mt-2 bg-gray-50 p-4 rounded-md">
                              <div className="flex justify-between">
                                <div>
                                  <p className="text-sm font-medium text-gray-900">Consultation Dr. Martin Dupont</p>
                                  <p className="text-sm text-gray-500">Facture #INV-2023-001</p>
                                </div>
                                <p className="text-sm font-medium text-gray-900">25,00 €</p>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h3 className="text-md font-medium text-gray-900">Documents associés</h3>
                            <ul className="mt-2 border border-gray-200 rounded-md divide-y divide-gray-200">
                              <li className="pl-3 pr-4 py-3 flex items-center justify-between text-sm">
                                <div className="w-0 flex-1 flex items-center">
                                  <DocumentTextIcon className="flex-shrink-0 h-5 w-5 text-gray-400" />
                                  <span className="ml-2 flex-1 w-0 truncate">
                                    facture_consultation.pdf
                                  </span>
                                </div>
                                <div className="ml-4 flex-shrink-0">
                                  <button className="font-medium text-primary-600 hover:text-primary-500">
                                    Télécharger
                                  </button>
                                </div>
                              </li>
                            </ul>
                          </div>

                          <div className="border-t border-gray-200 pt-4">
                            <div className="flex justify-between text-base font-medium text-gray-900">
                              <p>Montant remboursé</p>
                              <p>17,50 €</p>
                            </div>
                            <p className="mt-0.5 text-sm text-gray-500">
                              Taux de remboursement : 70%
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 px-4 py-6 sm:px-6">
                    <div className="flex justify-between text-sm text-gray-500">
                      <p>Besoin d'aide ?</p>
                      <a href="#" className="font-medium text-primary-600 hover:text-primary-500">
                        Contacter le support<span aria-hidden="true"> &rarr;</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Refunds;
