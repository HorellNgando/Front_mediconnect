import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  CalendarIcon,
  ClockIcon,
  UserCircleIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  CheckCircleIcon,
  XCircleIcon,
  VideoCameraIcon,
  MapPinIcon,
  ClockIcon as ClockIconOutline,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';

// Alias pour la compatibilité
const LocationMarkerIcon = MapPinIcon;

const appointments = [
  {
    id: 1,
    title: 'Consultation de suivi',
    date: '15 Déc 2023',
    time: '09:00 - 09:30',
    doctor: 'Dr. Martin Dupont',
    specialty: 'Médecin généraliste',
    type: 'En ligne',
    status: 'Confirmé',
    notes: 'Préparer les résultats des analyses sanguines.'
  },
  {
    id: 2,
    title: 'Examen annuel',
    date: '20 Déc 2023',
    time: '14:30 - 15:30',
    doctor: 'Dr. Sophie Martin',
    specialty: 'Cardiologie',
    type: 'Présentiel',
    status: 'Confirmé',
    address: '123 Rue de la Santé, 75000 Paris'
  },
  {
    id: 3,
    title: 'Suivi traitement',
    date: '5 Janv 2024',
    time: '11:15 - 11:45',
    doctor: 'Dr. Jean Lefebvre',
    specialty: 'Dermatologie',
    type: 'En ligne',
    status: 'En attente'
  },
];

const Appointments = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const filteredAppointments = appointments.filter(appt => {
    if (activeTab === 'upcoming') {
      return appt.status === 'Confirmé' || appt.status === 'En attente';
    } else {
      return appt.status === 'Terminé' || appt.status === 'Annulé';
    }
  });

  const openModal = (appointment) => {
    setSelectedAppointment(appointment);
    // Ici vous pourriez ouvrir une modale avec plus de détails
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Rendez-vous</h1>
          <p className="mt-1 text-sm text-gray-500">
            Gérez vos rendez-vous passés et à venir
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Link
            to="/patient/rendez-vous/nouveau"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <PlusIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
            Nouveau rendez-vous
          </Link>
        </div>
      </div>

      {/* Search and filter */}
      <div className="bg-white shadow sm:rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex-1">
              <label htmlFor="search" className="sr-only">
                Rechercher
              </label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  type="text"
                  name="search"
                  id="search"
                  className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                  placeholder="Rechercher un rendez-vous..."
                />
              </div>
            </div>
            <div className="flex-shrink-0">
              <select
                id="filter"
                name="filter"
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                defaultValue="all"
              >
                <option value="all">Tous les médecins</option>
                <option value="general">Médecins généralistes</option>
                <option value="specialist">Spécialistes</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`${
              activeTab === 'upcoming'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            À venir
          </button>
          <button
            onClick={() => setActiveTab('past')}
            className={`${
              activeTab === 'past'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Passés
          </button>
        </nav>
      </div>

      {/* Appointments list */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {filteredAppointments.length > 0 ? (
            filteredAppointments.map((appointment) => (
              <li key={appointment.id} className="hover:bg-gray-50">
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <CalendarIcon className="h-6 w-6 text-blue-600" aria-hidden="true" />
                      </div>
                      <div className="ml-4">
                        <div className="flex items-center">
                          <h3 className="text-lg font-medium text-gray-900">{appointment.title}</h3>
                          <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            {appointment.status}
                          </span>
                        </div>
                        <div className="mt-1 text-sm text-gray-500">
                          <div className="flex items-center">
                            <UserCircleIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                            {appointment.doctor} • {appointment.specialty}
                          </div>
                          <div className="flex items-center mt-1">
                            <ClockIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                            {appointment.date} • {appointment.time}
                          </div>
                          <div className="flex items-center mt-1">
                            {appointment.type === 'En ligne' ? (
                              <>
                                <VideoCameraIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                                Consultation en ligne
                              </>
                            ) : (
                              <>
                                <LocationMarkerIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                                {appointment.address}
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => openModal(appointment)}
                        className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                      >
                        <PencilIcon className="-ml-0.5 mr-2 h-4 w-4" aria-hidden="true" />
                        Modifier
                      </button>
                      <button
                        onClick={() => {}}
                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                      >
                        <TrashIcon className="-ml-0.5 mr-2 h-4 w-4" aria-hidden="true" />
                        Annuler
                      </button>
                    </div>
                  </div>
                  {appointment.notes && (
                    <div className="mt-3 text-sm text-gray-500 bg-yellow-50 p-3 rounded-md">
                      <p className="font-medium text-yellow-800">Notes :</p>
                      <p className="mt-1">{appointment.notes}</p>
                    </div>
                  )}
                </div>
              </li>
            ))
          ) : (
            <li className="px-4 py-12 text-center">
              <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun rendez-vous {activeTab === 'upcoming' ? 'à venir' : 'passé'}</h3>
              <p className="mt-1 text-sm text-gray-500">
                {activeTab === 'upcoming' 
                  ? 'Commencez par planifier un nouveau rendez-vous.'
                  : 'Aucun rendez-vous passé pour le moment.'}
              </p>
              {activeTab === 'upcoming' && (
                <div className="mt-6">
                  <Link
                    to="/patient/appointments/new"
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  >
                    <PlusIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                    Nouveau rendez-vous
                  </Link>
                </div>
              )}
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Appointments;
