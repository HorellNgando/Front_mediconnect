import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  UserCircleIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  DocumentTextIcon,
  CalendarIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  ChevronRightIcon,
  PlusIcon
} from '@heroicons/react/24/outline';

const patients = [
  {
    id: 1,
    name: 'Jean Martin',
    age: 45,
    gender: 'Homme',
    lastVisit: '2023-06-10',
    nextAppointment: '2023-07-15',
    status: 'Actif',
    documents: 12,
    email: 'jean.martin@example.com',
    phone: '06 12 34 56 78',
    address: '15 Rue de la Paix, 75002 Paris'
  },
  {
    id: 2,
    name: 'Marie Dubois',
    age: 32,
    gender: 'Femme',
    lastVisit: '2023-06-08',
    nextAppointment: '2023-06-22',
    status: 'Actif',
    documents: 8,
    email: 'marie.dubois@example.com',
    phone: '06 23 45 67 89',
    address: '22 Avenue des Champs-Élysées, 75008 Paris'
  },
  {
    id: 3,
    name: 'Pierre Durand',
    age: 58,
    gender: 'Homme',
    lastVisit: '2023-05-28',
    nextAppointment: null,
    status: 'Inactif',
    documents: 5,
    email: 'pierre.durand@example.com',
    phone: '06 34 56 78 90',
    address: '8 Rue de Rivoli, 75004 Paris'
  },
  {
    id: 4,
    name: 'Sophie Lambert',
    age: 29,
    gender: 'Femme',
    lastVisit: '2023-06-12',
    nextAppointment: '2023-06-25',
    status: 'Actif',
    documents: 3,
    email: 'sophie.lambert@example.com',
    phone: '06 45 67 89 01',
    address: '5 Rue du Faubourg Saint-Honoré, 75008 Paris'
  },
  {
    id: 5,
    name: 'Thomas Leroy',
    age: 67,
    gender: 'Homme',
    lastVisit: '2023-04-15',
    nextAppointment: null,
    status: 'Inactif',
    documents: 15,
    email: 'thomas.leroy@example.com',
    phone: '06 56 78 90 12',
    address: '12 Boulevard Haussmann, 75009 Paris'
  }
];

const DossiersDoctor = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('tous');
  const [sortBy, setSortBy] = useState('nom');

  const filteredPatients = patients
    .filter(patient => {
      const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.phone.includes(searchTerm);
      
      const matchesStatus = statusFilter === 'tous' || 
                          (statusFilter === 'actif' && patient.status === 'Actif') ||
                          (statusFilter === 'inactif' && patient.status === 'Inactif');
      
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'nom') return a.name.localeCompare(b.name);
      if (sortBy === 'date') return new Date(b.lastVisit) - new Date(a.lastVisit);
      if (sortBy === 'documents') return b.documents - a.documents;
      return 0;
    });

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dossiers patients</h1>
            <p className="mt-1 text-sm text-gray-500">
              Gérez les dossiers médicaux de vos patients
            </p>
          </div>
          <div className="flex space-x-3">
            <Link
              to="/medecin/dossiers/nouveau"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
              Nouveau patient
            </Link>
          </div>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white shadow sm:rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="sm:col-span-1">
              <label htmlFor="search" className="block text-sm font-medium text-gray-700">
                Rechercher un patient
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  name="search"
                  id="search"
                  className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                  placeholder="Nom, email ou téléphone"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700">
                Statut
              </label>
              <select
                id="status-filter"
                name="status-filter"
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="tous">Tous les statuts</option>
                <option value="actif">Actifs</option>
                <option value="inactif">Inactifs</option>
              </select>
            </div>
            <div>
              <label htmlFor="sort-by" className="block text-sm font-medium text-gray-700">
                Trier par
              </label>
              <select
                id="sort-by"
                name="sort-by"
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="nom">Nom (A-Z)</option>
                <option value="date">Dernière visite</option>
                <option value="documents">Nombre de documents</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Liste des patients */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {filteredPatients.length > 0 ? (
            filteredPatients.map((patient) => (
              <li key={patient.id} className="hover:bg-gray-50">
                <Link to={`/medecin/dossiers/${patient.id}`} className="block hover:bg-gray-50">
                  <div className="px-4 py-4 sm:px-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                          <UserCircleIcon className="h-8 w-8 text-blue-600" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-blue-600">{patient.name}</div>
                          <div className="text-sm text-gray-500">
                            {patient.gender}, {patient.age} ans
                          </div>
                        </div>
                      </div>
                      <div className="ml-4 flex-shrink-0 flex flex-col items-end">
                        <div className="text-sm text-gray-500">
                          Dernière visite: {formatDate(patient.lastVisit)}
                        </div>
                        {patient.nextAppointment ? (
                          <div className="mt-1 flex items-center text-sm text-green-600">
                            <CalendarIcon className="flex-shrink-0 mr-1.5 h-4 w-4" />
                            RDV le {formatDate(patient.nextAppointment)}
                          </div>
                        ) : (
                          <span className="mt-1 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            Pas de RDV prévu
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="mt-2 sm:flex sm:justify-between">
                      <div className="sm:flex space-x-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <DocumentTextIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                          {patient.documents} document{patient.documents > 1 ? 's' : ''}
                        </div>
                        <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                          <EnvelopeIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                          {patient.email}
                        </div>
                        <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                          <PhoneIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                          {patient.phone}
                        </div>
                      </div>
                      <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          patient.status === 'Actif' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {patient.status}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2">
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPinIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                        {patient.address}
                      </div>
                    </div>
                  </div>
                </Link>
              </li>
            ))
          ) : (
            <div className="text-center py-12">
              <UserCircleIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun patient trouvé</h3>
              <p className="mt-1 text-sm text-gray-500">
                Aucun patient ne correspond à vos critères de recherche.
              </p>
              <div className="mt-6">
                <Link
                  to="/medecin/dossiers/nouveau"
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
                  Ajouter un patient
                </Link>
              </div>
            </div>
          )}
        </ul>
      </div>
    </div>
  );
};

export default DossiersDoctor;
