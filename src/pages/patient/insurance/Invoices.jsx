import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeftIcon,
  DocumentTextIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  PrinterIcon,
  FunnelIcon,
  CalendarIcon,
  UserCircleIcon,
  BuildingOfficeIcon,
  CurrencyEuroIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';

// Données factices pour les factures
const invoices = [
  {
    id: 'INV-2023-001',
    date: '15/11/2023',
    doctor: 'Dr. Martin Dupont',
    specialty: 'Médecine Générale',
    amount: 25.00,
    status: 'paid',
    type: 'Consultation',
    receiptUrl: '#',
    insuranceClaimed: true,
    claimStatus: 'remboursé',
    claimAmount: 17.50
  },
  {
    id: 'INV-2023-002',
    date: '10/11/2023',
    doctor: 'Dr. Sophie Martin',
    specialty: 'Dermatologie',
    amount: 45.00,
    status: 'pending',
    type: 'Consultation',
    receiptUrl: '#',
    insuranceClaimed: false
  },
  {
    id: 'INV-2023-003',
    date: '05/11/2023',
    doctor: 'Dr. Jean Lefebvre',
    specialty: 'Ophtalmologie',
    amount: 55.00,
    status: 'paid',
    type: 'Consultation',
    receiptUrl: '#',
    insuranceClaimed: true,
    claimStatus: 'en cours',
    claimAmount: 38.50
  },
  {
    id: 'INV-2023-004',
    date: '25/10/2023',
    doctor: 'Dr. Marie Laurent',
    specialty: 'Dentiste',
    amount: 90.00,
    status: 'paid',
    type: 'Soins dentaires',
    receiptUrl: '#',
    insuranceClaimed: true,
    claimStatus: 'remboursé',
    claimAmount: 63.00
  },
  {
    id: 'INV-2023-005',
    date: '15/10/2023',
    doctor: 'Dr. Thomas Petit',
    specialty: 'Radiologie',
    amount: 120.00,
    status: 'paid',
    type: 'Radiographie',
    receiptUrl: '#',
    insuranceClaimed: true,
    claimStatus: 'remboursé',
    claimAmount: 84.00
  }
];

const statusStyles = {
  paid: 'bg-green-100 text-green-800',
  pending: 'bg-yellow-100 text-yellow-800',
  overdue: 'bg-red-100 text-red-800',
};

const claimStatusStyles = {
  remboursé: 'bg-green-100 text-green-800',
  'en cours': 'bg-blue-100 text-blue-800',
  rejeté: 'bg-red-100 text-red-800',
  'en attente': 'bg-yellow-100 text-yellow-800'
};

const Invoices = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    status: 'all',
    dateFrom: '',
    dateTo: '',
    type: 'all',
    search: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  const filteredInvoices = invoices.filter(invoice => {
    // Filtre par statut
    if (filters.status !== 'all' && invoice.status !== filters.status) {
      return false;
    }
    
    // Filtre par type
    if (filters.type !== 'all' && invoice.type !== filters.type) {
      return false;
    }
    
    // Filtre par date
    if (filters.dateFrom || filters.dateTo) {
      const invoiceDate = new Date(
        invoice.date.split('/').reverse().join('-') + 'T00:00:00'
      );
      
      if (filters.dateFrom) {
        const fromDate = new Date(filters.dateFrom + 'T00:00:00');
        if (invoiceDate < fromDate) return false;
      }
      
      if (filters.dateTo) {
        const toDate = new Date(filters.dateTo + 'T23:59:59');
        if (invoiceDate > toDate) return false;
      }
    }
    
    // Filtre par recherche
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return (
        invoice.id.toLowerCase().includes(searchLower) ||
        invoice.doctor.toLowerCase().includes(searchLower) ||
        invoice.specialty.toLowerCase().includes(searchLower)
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

  const totalAmount = filteredInvoices.reduce((sum, invoice) => sum + invoice.amount, 0);
  const totalClaimed = filteredInvoices
    .filter(invoice => invoice.insuranceClaimed && invoice.claimAmount)
    .reduce((sum, invoice) => sum + invoice.claimAmount, 0);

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
            <h1 className="text-2xl font-bold text-gray-900">Mes factures</h1>
            <p className="mt-1 text-sm text-gray-500">
              Consultez et gérez l'ensemble de vos factures de santé
            </p>
          </div>
          <Link
            to="/patient/assurance/upload"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <ArrowDownTrayIcon className="-ml-1 mr-2 h-5 w-5" />
            Demander un remboursement
          </Link>
        </div>
      </div>

      {/* Filtres et statistiques */}
      <div className="mb-8 bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium leading-6 text-gray-900">
              Récapitulatif
            </h3>
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              <FunnelIcon className="-ml-0.5 mr-2 h-4 w-4" />
              {showFilters ? 'Masquer les filtres' : 'Filtrer'}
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
                    placeholder="N° facture, médecin, spécialité..."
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
                  <option value="paid">Payée</option>
                  <option value="pending">En attente</option>
                  <option value="overdue">En retard</option>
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
                  <option value="Consultation">Consultation</option>
                  <option value="Soins dentaires">Soins dentaires</option>
                  <option value="Radiographie">Radiographie</option>
                  <option value="Analyse">Analyse médicale</option>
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

        <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
          <div className="text-center p-4">
            <dt className="text-sm font-medium text-gray-500">Total des factures</dt>
            <dd className="mt-1 text-3xl font-semibold text-gray-900">{filteredInvoices.length}</dd>
          </div>
          <div className="text-center p-4 border-l border-gray-200">
            <dt className="text-sm font-medium text-gray-500">Montant total</dt>
            <dd className="mt-1 text-3xl font-semibold text-gray-900">
              {totalAmount.toFixed(2)} €
            </dd>
          </div>
          <div className="text-center p-4 border-l border-gray-200">
            <dt className="text-sm font-medium text-gray-500">Remboursements</dt>
            <dd className="mt-1 text-3xl font-semibold text-green-600">
              {totalClaimed.toFixed(2)} €
            </dd>
          </div>
        </div>
      </div>

      {/* Liste des factures */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  N° Facture
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Médecin / Spécialité
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Montant
                </th>
                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Remboursement
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredInvoices.length > 0 ? (
                filteredInvoices.map((invoice) => (
                  <tr key={invoice.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {invoice.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {invoice.date}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <UserCircleIcon className="h-10 w-10 text-gray-400" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{invoice.doctor}</div>
                          <div className="text-sm text-gray-500">{invoice.specialty}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {invoice.type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900 font-medium">
                      {invoice.amount.toFixed(2)} €
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusStyles[invoice.status]}`}>
                        {invoice.status === 'paid' ? 'Payée' : 
                         invoice.status === 'pending' ? 'En attente' : 'En retard'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      {invoice.insuranceClaimed ? (
                        <div className="text-sm">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${claimStatusStyles[invoice.claimStatus]}`}>
                            {invoice.claimStatus}
                          </span>
                          {invoice.claimAmount && (
                            <div className="text-xs text-gray-500 mt-1">
                              {invoice.claimAmount.toFixed(2)} €
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                          Non demandé
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button
                          type="button"
                          className="text-gray-400 hover:text-gray-600"
                          title="Voir la facture"
                        >
                          <EyeIcon className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          className="text-gray-400 hover:text-gray-600"
                          title="Télécharger"
                        >
                          <ArrowDownTrayIcon className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          className="text-gray-400 hover:text-gray-600"
                          title="Imprimer"
                        >
                          <PrinterIcon className="h-5 w-5" />
                        </button>
                        {!invoice.insuranceClaimed && (
                          <Link
                            to="/patient/assurance/upload"
                            className="text-primary-600 hover:text-primary-900"
                            title="Demander un remboursement"
                          >
                            <DocumentTextIcon className="h-5 w-5" />
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center">
                    <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune facture trouvée</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Aucune facture ne correspond à vos critères de recherche.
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
      </div>
    </div>
  );
};

export default Invoices;
