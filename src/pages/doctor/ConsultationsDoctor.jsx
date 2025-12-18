import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  VideoCameraIcon,
  UserCircleIcon,
  ClockIcon,
  CalendarIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon as ClockIconSolid,
  PlusIcon,
  FunnelIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';

const consultations = [
  {
    id: 1,
    patient: 'Jean Martin',
    date: '2023-06-10',
    time: '10:00 - 10:30',
    type: 'Consultation de suivi',
    status: 'terminée',
    duration: '30 min',
    notes: 'Patient suivi pour hypertension artérielle. Tension normale.'
  },
  {
    id: 2,
    patient: 'Marie Dubois',
    date: '2023-06-10',
    time: '11:00 - 11:30',
    type: 'Première consultation',
    status: 'planifiée',
    duration: '30 min',
    notes: 'Nouveau patient - Douleurs thoraciques à évaluer'
  },
  {
    id: 3,
    patient: 'Pierre Durand',
    date: '2023-06-09',
    time: '14:00 - 14:45',
    type: 'Consultation de suivi',
    status: 'annulée',
    duration: '45 min',
    notes: 'Rendez-vous annulé par le patient'
  },
  {
    id: 4,
    patient: 'Sophie Lambert',
    date: '2023-06-08',
    time: '09:30 - 10:00',
    type: 'Téléconsultation',
    status: 'terminée',
    duration: '30 min',
    notes: 'Suivi post-opératoire - Bonne évolution'
  },
  {
    id: 5,
    patient: 'Thomas Leroy',
    date: '2023-06-07',
    time: '16:00 - 17:00',
    type: 'Consultation longue',
    status: 'terminée',
    duration: '1h',
    notes: 'Bilan annuel - Prescription renouvelée pour 6 mois'
  }
];

const ConsultationsDoctor = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('tous');
  const [dateFilter, setDateFilter] = useState('toutes');

  const filteredConsultations = consultations.filter(consultation => {
    const matchesSearch = consultation.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         consultation.notes.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'tous' || 
                         consultation.status === statusFilter;
    
    const today = new Date().toISOString().split('T')[0];
    const matchesDate = dateFilter === 'toutes' ||
                       (dateFilter === 'aujourd\'hui' && consultation.date === today) ||
                       (dateFilter === 'futures' && consultation.date >= today) ||
                       (dateFilter === 'passees' && consultation.date < today);
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const getStatusBadge = (status) => {
    switch(status) {
      case 'terminée':
        return 'bg-green-100 text-green-800';
      case 'planifiée':
        return 'bg-blue-100 text-blue-800';
      case 'annulée':
        return 'bg-red-100 text-red-800';
      case 'en cours':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'terminée':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'planifiée':
        return <ClockIconSolid className="h-5 w-5 text-blue-500" />;
      case 'annulée':
        return <XCircleIcon className="h-5 w-5 text-red-500" />;
      case 'en cours':
        return <ClockIcon className="h-5 w-5 text-yellow-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Consultations</h1>
            <p className="mt-1 text-sm text-gray-500">
              Gérez vos consultations passées et à venir
            </p>
          </div>
          <div className="flex space-x-3">
            <Link
              to="/medecin/consultations/nouvelle"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
              Nouvelle consultation
            </Link>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white shadow sm:rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="search" className="block text-sm font-medium text-gray-700">
                Rechercher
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
                  placeholder="Nom du patient ou notes"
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
                <option value="planifiée">Planifiées</option>
                <option value="en cours">En cours</option>
                <option value="terminée">Terminées</option>
                <option value="annulée">Annulées</option>
              </select>
            </div>
            <div>
              <label htmlFor="date-filter" className="block text-sm font-medium text-gray-700">
                Période
              </label>
              <select
                id="date-filter"
                name="date-filter"
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
              >
                <option value="toutes">Toutes les dates</option>
                <option value="aujourd'hui">Aujourd'hui</option>
                <option value="futures">À venir</option>
                <option value="passees">Passées</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Liste des consultations */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {filteredConsultations.length > 0 ? (
            filteredConsultations.map((consultation) => (
              <li key={consultation.id} className="hover:bg-gray-50">
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <UserCircleIcon className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {consultation.patient}
                        </div>
                        <div className="text-sm text-gray-500">
                          {consultation.type}
                        </div>
                      </div>
                    </div>
                    <div className="ml-4 flex-shrink-0 flex flex-col items-end">
                      <div className="text-sm text-gray-900">
                        {new Date(consultation.date).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })}
                        <span className="text-gray-500"> à {consultation.time.split(' - ')[0]}</span>
                      </div>
                      <div className="mt-1 flex items-center">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(consultation.status)}`}>
                          {getStatusIcon(consultation.status)}
                          <span className="ml-1">{consultation.status}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <div className="flex items-center text-sm text-gray-500">
                        <ClockIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                        {consultation.duration}
                      </div>
                      {consultation.type === 'Téléconsultation' && (
                        <div className="mt-2 flex items-center text-sm text-blue-600 sm:mt-0 sm:ml-6">
                          <VideoCameraIcon className="flex-shrink-0 mr-1.5 h-4 w-4" />
                          Visioconférence
                        </div>
                      )}
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                      <CalendarIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                      Créée le {new Date(consultation.date).toLocaleDateString('fr-FR')}
                    </div>
                  </div>
                  {consultation.notes && (
                    <div className="mt-2">
                      <div className="text-sm text-gray-500 line-clamp-2">
                        {consultation.notes}
                      </div>
                    </div>
                  )}
                  <div className="mt-3 flex justify-end space-x-3">
                    {consultation.status === 'planifiée' && (
                      <>
                        <button
                          type="button"
                          className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                          <VideoCameraIcon className="-ml-1 mr-1 h-3 w-3" />
                          Démarrer
                        </button>
                        <button
                          type="button"
                          className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                          <CalendarIcon className="-ml-1 mr-1 h-3 w-3" />
                          Reporter
                        </button>
                      </>
                    )}
                    <Link
                      to={`/medecin/consultations/${consultation.id}`}
                      className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      Voir les détails
                    </Link>
                  </div>
                </div>
              </li>
            ))
          ) : (
            <div className="text-center py-12">
              <VideoCameraIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune consultation</h3>
              <p className="mt-1 text-sm text-gray-500">
                Aucune consultation ne correspond à vos critères de recherche.
              </p>
              <div className="mt-6">
                <Link
                  to="/medecin/consultations/nouvelle"
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
                  Nouvelle consultation
                </Link>
              </div>
            </div>
          )}
        </ul>
      </div>
    </div>
  );
};

export default ConsultationsDoctor;
