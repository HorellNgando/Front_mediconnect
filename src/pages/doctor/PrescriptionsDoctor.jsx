import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  DocumentTextIcon,
  UserCircleIcon,
  CalendarIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  PrinterIcon,
  EnvelopeIcon,
  CheckCircleIcon,
  XCircleIcon,
  PencilIcon,
  TrashIcon,
  ArrowDownTrayIcon
} from '@heroicons/react/24/outline';

const prescriptions = [
  {
    id: 1,
    patientId: 1,
    patientName: 'Jean Martin',
    date: '2023-06-10',
    status: 'active',
    medications: [
      { id: 1, name: 'Amlodipine 10mg', dosage: '1 comprimé', frequency: '1 fois par jour', duration: '30 jours' },
      { id: 2, name: 'Atorvastatine 20mg', dosage: '1 comprimé', frequency: 'Le soir au coucher', duration: '30 jours' }
    ],
    notes: 'À prendre le matin. Contrôle tensionnel dans 1 mois.'
  },
  {
    id: 2,
    patientId: 2,
    patientName: 'Marie Dubois',
    date: '2023-06-08',
    status: 'expired',
    medications: [
      { id: 3, name: 'Paracétamol 1g', dosage: '1 comprimé', frequency: 'Toutes les 6 heures si douleur', duration: '5 jours' },
      { id: 4, name: 'Ibuprofène 400mg', dosage: '1 comprimé', frequency: 'Toutes les 8 heures si douleur', duration: '5 jours' }
    ],
    notes: 'Ne pas dépasser 3g de paracétamol par jour. Prendre avec de la nourriture.'
  },
  {
    id: 3,
    patientId: 1,
    patientName: 'Jean Martin',
    date: '2023-03-15',
    status: 'expired',
    medications: [
      { id: 5, name: 'Amlodipine 5mg', dosage: '1 comprimé', frequency: '1 fois par jour', duration: '30 jours' }
    ],
    notes: 'Contrôle tensionnel dans 1 mois. Augmentation possible de la posologie si nécessaire.'
  },
  {
    id: 4,
    patientId: 4,
    patientName: 'Sophie Lambert',
    date: '2023-06-12',
    status: 'active',
    medications: [
      { id: 6, name: 'Oméprazole 20mg', dosage: '1 gélule', frequency: '1 fois par jour', duration: '14 jours' },
      { id: 7, name: 'Gaviscon', dosage: '10-20ml', frequency: 'Après les repas et au coucher', duration: '14 jours' }
    ],
    notes: 'Prendre l\'oméprazole le matin à jeun. Consultation de suivi dans 2 semaines.'
  },
  {
    id: 5,
    patientId: 5,
    patientName: 'Thomas Leroy',
    date: '2023-05-20',
    status: 'active',
    medications: [
      { id: 8, name: 'Metformine 1000mg', dosage: '1 comprimé', frequency: '2 fois par jour', duration: '90 jours' },
      { id: 9, name: 'Gliclazide 60mg', dosage: '1 comprimé', frequency: '1 fois par jour', duration: '90 jours' },
      { id: 10, name: 'Atorvastatine 40mg', dosage: '1 comprimé', frequency: 'Le soir au coucher', duration: '90 jours' }
    ],
    notes: 'Contrôle glycémique à jeun dans 1 mois. Bilan lipidique dans 3 mois.'
  }
];

const PrescriptionsDoctor = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedPatient, setSelectedPatient] = useState('all');

  // Liste des patients uniques pour le filtre
  const patients = [...new Set(prescriptions.map(p => p.patientId))].map(id => {
    const p = prescriptions.find(pr => pr.patientId === id);
    return { id: p.patientId, name: p.patientName };
  });

  const filteredPrescriptions = prescriptions.filter(prescription => {
    const matchesSearch = prescription.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        prescription.notes.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        prescription.medications.some(med => 
                          med.name.toLowerCase().includes(searchTerm.toLowerCase())
                        );
    
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'active' && prescription.status === 'active') ||
                         (statusFilter === 'expired' && prescription.status === 'expired');
    
    const matchesPatient = selectedPatient === 'all' || 
                          prescription.patientId === parseInt(selectedPatient);
    
    return matchesSearch && matchesStatus && matchesPatient;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    if (status === 'active') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          <CheckCircleIcon className="-ml-0.5 mr-1.5 h-3.5 w-3.5 text-green-500" />
          En cours
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
          <XCircleIcon className="-ml-0.5 mr-1.5 h-3.5 w-3.5 text-gray-500" />
          Expirée
        </span>
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Ordonnances</h1>
            <p className="mt-1 text-sm text-gray-500">
              Gérez et créez des ordonnances pour vos patients
            </p>
          </div>
          <div className="flex space-x-3">
            <Link
              to="/medecin/prescriptions/nouvelle"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
              Nouvelle ordonnance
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
                  placeholder="Patient ou médicament"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label htmlFor="patient-filter" className="block text-sm font-medium text-gray-700">
                Patient
              </label>
              <select
                id="patient-filter"
                name="patient-filter"
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                value={selectedPatient}
                onChange={(e) => setSelectedPatient(e.target.value)}
              >
                <option value="all">Tous les patients</option>
                {patients.map(patient => (
                  <option key={patient.id} value={patient.id}>
                    {patient.name}
                  </option>
                ))}
              </select>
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
                <option value="all">Tous les statuts</option>
                <option value="active">En cours</option>
                <option value="expired">Expirées</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Liste des ordonnances */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        {filteredPrescriptions.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {filteredPrescriptions.map((prescription) => (
              <li key={prescription.id} className="hover:bg-gray-50">
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <UserCircleIcon className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="ml-4">
                        <h3 className="text-lg font-medium text-gray-900">{prescription.patientName}</h3>
                        <div className="flex items-center mt-1">
                          <CalendarIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-500">
                            {formatDate(prescription.date)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="ml-4 flex-shrink-0">
                      {getStatusBadge(prescription.status)}
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-700">Médicaments prescrits :</h4>
                    <ul className="mt-2 border border-gray-200 rounded-md divide-y divide-gray-200">
                      {prescription.medications.map((medication) => (
                        <li key={medication.id} className="pl-3 pr-4 py-3 flex items-center justify-between text-sm">
                          <div className="w-0 flex-1 flex items-center">
                            <DocumentTextIcon className="flex-shrink-0 h-5 w-5 text-gray-400" />
                            <span className="ml-2 flex-1 w-0 truncate">
                              <span className="font-medium">{medication.name}</span>
                              <span className="text-gray-500 ml-2">{medication.dosage}</span>
                            </span>
                          </div>
                          <div className="ml-4 flex-shrink-0">
                            <span className="text-gray-500">
                              {medication.frequency} • {medication.duration}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {prescription.notes && (
                    <div className="mt-4">
                      <h4 className="text-sm font-medium text-gray-700">Instructions :</h4>
                      <p className="mt-1 text-sm text-gray-600">{prescription.notes}</p>
                    </div>
                  )}
                  
                  <div className="mt-4 flex justify-end space-x-3">
                    <button
                      type="button"
                      className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      <PrinterIcon className="-ml-0.5 mr-1.5 h-4 w-4" />
                      Imprimer
                    </button>
                    <button
                      type="button"
                      className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      <EnvelopeIcon className="-ml-0.5 mr-1.5 h-4 w-4" />
                      Envoyer
                    </button>
                    <button
                      type="button"
                      className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      <ArrowDownTrayIcon className="-ml-0.5 mr-1.5 h-4 w-4" />
                      Télécharger
                    </button>
                    <Link
                      to={`/medecin/prescriptions/modifier/${prescription.id}`}
                      className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      <PencilIcon className="-ml-0.5 mr-1.5 h-4 w-4" />
                      Modifier
                    </Link>
                    <button
                      type="button"
                      className="inline-flex items-center px-3 py-1.5 border border-red-300 shadow-sm text-xs font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                      <TrashIcon className="-ml-0.5 mr-1.5 h-4 w-4" />
                      Supprimer
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center py-12">
            <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune ordonnance</h3>
            <p className="mt-1 text-sm text-gray-500">
              Aucune ordonnance ne correspond à vos critères de recherche.
            </p>
            <div className="mt-6">
              <Link
                to="/medecin/prescriptions/nouvelle"
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
                Nouvelle ordonnance
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PrescriptionsDoctor;
