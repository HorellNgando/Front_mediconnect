import React, { useState, useEffect } from 'react';
import { 
  CalendarIcon,
  ClockIcon,
  PlusIcon,
  TrashIcon,
  CheckCircleIcon,
  XMarkIcon,
  PencilIcon,
  BellIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

export default function DoctorAvailability() {
  const [availabilities, setAvailabilities] = useState([
    {
      id: 1,
      day: 'Lundi',
      periods: [
        { start: '08:00', end: '12:00', type: 'consultation' },
        { start: '14:00', end: '18:00', type: 'consultation' }
      ],
      isAvailable: true
    },
    {
      id: 2,
      day: 'Mardi',
      periods: [
        { start: '08:00', end: '12:00', type: 'consultation' },
        { start: '14:00', end: '18:00', type: 'consultation' }
      ],
      isAvailable: true
    },
    {
      id: 3,
      day: 'Mercredi',
      periods: [
        { start: '08:00', end: '12:00', type: 'consultation' },
        { start: '14:00', end: '18:00', type: 'consultation' }
      ],
      isAvailable: true
    },
    {
      id: 4,
      day: 'Jeudi',
      periods: [
        { start: '08:00', end: '12:00', type: 'consultation' },
        { start: '14:00', end: '18:00', type: 'consultation' }
      ],
      isAvailable: true
    },
    {
      id: 5,
      day: 'Vendredi',
      periods: [
        { start: '08:00', end: '12:00', type: 'consultation' },
        { start: '14:00', end: '18:00', type: 'consultation' }
      ],
      isAvailable: true
    },
    {
      id: 6,
      day: 'Samedi',
      periods: [
        { start: '08:00', end: '12:00', type: 'consultation' }
      ],
      isAvailable: true
    },
    {
      id: 7,
      day: 'Dimanche',
      periods: [],
      isAvailable: false
    }
  ]);

  const [editingDay, setEditingDay] = useState(null);
  const [newPeriod, setNewPeriod] = useState({ start: '', end: '', type: 'consultation' });
  const [showAddForm, setShowAddForm] = useState(false);

  const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
  const consultationTypes = [
    { value: 'consultation', label: 'Consultation' },
    { value: 'urgence', label: 'Urgence' },
    { value: 'video', label: 'Visioconférence' },
    { value: 'chirurgie', label: 'Chirurgie' }
  ];

  const handleToggleDay = (dayId) => {
    setAvailabilities(prev => 
      prev.map(day => 
        day.id === dayId 
          ? { ...day, isAvailable: !day.isAvailable, periods: !day.isAvailable ? [] : day.periods }
          : day
      )
    );
  };

  const handleAddPeriod = (dayId) => {
    if (!newPeriod.start || !newPeriod.end) return;

    setAvailabilities(prev => 
      prev.map(day => 
        day.id === dayId 
          ? { ...day, periods: [...day.periods, { ...newPeriod, id: Date.now() }] }
          : day
      )
    );

    setNewPeriod({ start: '', end: '', type: 'consultation' });
    setShowAddForm(false);
  };

  const handleRemovePeriod = (dayId, periodId) => {
    setAvailabilities(prev => 
      prev.map(day => 
        day.id === dayId 
          ? { ...day, periods: day.periods.filter(p => p.id !== periodId) }
          : day
      )
    );
  };

  const handleSaveAll = () => {
    // Simuler la sauvegarde
    console.log('Sauvegarde des disponibilités:', availabilities);
    // Afficher un message de confirmation
    alert('Disponibilités sauvegardées avec succès!');
  };

  const getTotalHours = (periods) => {
    return periods.reduce((total, period) => {
      const start = new Date(`2000-01-01T${period.start}`);
      const end = new Date(`2000-01-01T${period.end}`);
      return total + (end - start) / (1000 * 60 * 60);
    }, 0);
  };

  const getWeeklyStats = () => {
    const availableDays = availabilities.filter(d => d.isAvailable).length;
    const totalPeriods = availabilities.reduce((sum, d) => sum + d.periods.length, 0);
    const totalHours = availabilities.reduce((sum, d) => sum + getTotalHours(d.periods), 0);

    return { availableDays, totalPeriods, totalHours };
  };

  const stats = getWeeklyStats();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Disponibilités</h1>
          <p className="text-gray-600 mt-2">Gérez vos horaires de disponibilité pour les rendez-vous</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <CalendarIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{stats.availableDays}</p>
                <p className="text-sm text-gray-600">Jours disponibles</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <ClockIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{stats.totalHours.toFixed(1)}</p>
                <p className="text-sm text-gray-600">Heures totales</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <CheckCircleIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{stats.totalPeriods}</p>
                <p className="text-sm text-gray-600">Périodes totales</p>
              </div>
            </div>
          </div>
        </div>

        {/* Availability Schedule */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Planning hebdomadaire</h2>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleSaveAll}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
              >
                <CheckCircleIcon className="h-4 w-4 mr-2" />
                Sauvegarder
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {availabilities.map((day) => (
              <div key={day.id} className={`border rounded-lg p-4 ${day.isAvailable ? 'border-gray-200 bg-white' : 'border-gray-100 bg-gray-50'}`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <h3 className="font-medium text-gray-900">{day.day}</h3>
                    {!day.isAvailable && (
                      <span className="ml-2 px-2 py-1 text-xs font-medium text-gray-500 bg-gray-200 rounded-full">
                        Indisponible
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => handleToggleDay(day.id)}
                    className={`px-3 py-1 text-sm font-medium rounded-lg transition-colors ${
                      day.isAvailable 
                        ? 'bg-red-100 text-red-700 hover:bg-red-200' 
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    {day.isAvailable ? 'Marquer indisponible' : 'Marquer disponible'}
                  </button>
                </div>

                {day.isAvailable && (
                  <div className="space-y-2">
                    {day.periods.length === 0 ? (
                      <p className="text-sm text-gray-500 italic">Aucune période définie</p>
                    ) : (
                      day.periods.map((period) => (
                        <div key={period.id} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                          <div className="flex items-center space-x-3">
                            <ClockIcon className="h-4 w-4 text-gray-400" />
                            <span className="text-sm font-medium text-gray-900">
                              {period.start} - {period.end}
                            </span>
                            <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                              {consultationTypes.find(t => t.value === period.type)?.label || period.type}
                            </span>
                          </div>
                          <button
                            onClick={() => handleRemovePeriod(day.id, period.id)}
                            className="p-1 text-red-500 hover:text-red-700"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      ))
                    )}

                    {showAddForm && editingDay === day.id ? (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex items-center space-x-2">
                          <input
                            type="time"
                            value={newPeriod.start}
                            onChange={(e) => setNewPeriod({ ...newPeriod, start: e.target.value })}
                            className="px-2 py-1 border border-gray-300 rounded text-sm"
                            placeholder="Début"
                          />
                          <span className="text-gray-500">à</span>
                          <input
                            type="time"
                            value={newPeriod.end}
                            onChange={(e) => setNewPeriod({ ...newPeriod, end: e.target.value })}
                            className="px-2 py-1 border border-gray-300 rounded text-sm"
                            placeholder="Fin"
                          />
                          <select
                            value={newPeriod.type}
                            onChange={(e) => setNewPeriod({ ...newPeriod, type: e.target.value })}
                            className="px-2 py-1 border border-gray-300 rounded text-sm"
                          >
                            {consultationTypes.map(type => (
                              <option key={type.value} value={type.value}>{type.label}</option>
                            ))}
                          </select>
                          <button
                            onClick={() => handleAddPeriod(day.id)}
                            className="px-2 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                          >
                            Ajouter
                          </button>
                          <button
                            onClick={() => {
                              setShowAddForm(false);
                              setEditingDay(null);
                              setNewPeriod({ start: '', end: '', type: 'consultation' });
                            }}
                            className="px-2 py-1 bg-gray-300 text-gray-700 rounded text-sm hover:bg-gray-400"
                          >
                            Annuler
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingDay(day.id);
                          setShowAddForm(true);
                        }}
                        className="flex items-center text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        <PlusIcon className="h-4 w-4 mr-1" />
                        Ajouter une période
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Templates */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Modèles rapides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
              <h3 className="font-medium text-gray-900 mb-2">Standard</h3>
              <p className="text-sm text-gray-600">Lundi - Vendredi: 8h-12h, 14h-18h</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
              <h3 className="font-medium text-gray-900 mb-2">Demi-journée</h3>
              <p className="text-sm text-gray-600">Lundi - Vendredi: 8h-12h</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
              <h3 className="font-medium text-gray-900 mb-2">Week-end inclus</h3>
              <p className="text-sm text-gray-600">Tous les jours: 8h-12h</p>
            </button>
          </div>
        </div>

        {/* Info Banner */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start">
            <InformationCircleIcon className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
            <div>
              <h3 className="font-medium text-blue-900 mb-1">Conseils de disponibilité</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>Prévoyez des pauses régulières entre les consultations</li>
                <li>Indiquez clairement les types de consultations acceptées</li>
                <li>Mettez à jour vos disponibilités régulièrement</li>
                <li>Les patients peuvent voir vos disponibilités lors de la prise de rendez-vous</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
