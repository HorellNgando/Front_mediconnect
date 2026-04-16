import React, { useState, useEffect } from 'react';
import { 
  CalendarIcon,
  ClockIcon,
  UserGroupIcon,
  VideoCameraIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  StarIcon,
  DocumentTextIcon,
  BellIcon,
  TrendingUpIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ArrowRightIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';

export default function DoctorDashboard() {
  const [stats, setStats] = useState({
    todayAppointments: 8,
    weekAppointments: 24,
    totalPatients: 156,
    pendingReviews: 3,
    monthlyRevenue: 850000,
    averageRating: 4.8,
    completedConsultations: 12,
    upcomingConsultations: 5
  });

  const [recentAppointments, setRecentAppointments] = useState([
    {
      id: 1,
      patientName: 'Marie Kengne',
      time: '09:00',
      type: 'presentiel',
      status: 'confirmed',
      specialty: 'Cardiologie'
    },
    {
      id: 2,
      patientName: 'Jean Mballa',
      time: '10:30',
      type: 'video',
      status: 'confirmed',
      specialty: 'Médecine générale'
    },
    {
      id: 3,
      patientName: 'Sophie Ngo',
      time: '14:00',
      type: 'presentiel',
      status: 'pending',
      specialty: 'Cardiologie'
    }
  ]);

  const [recentReviews, setRecentReviews] = useState([
    {
      id: 1,
      patientName: 'Thomas Fotsing',
      rating: 5,
      comment: 'Excellent médecin, très professionnel',
      date: '2024-12-15'
    },
    {
      id: 2,
      patientName: 'Marie Kengne',
      rating: 4,
      comment: 'Bonne consultation, à l\'écoute',
      date: '2024-12-14'
    }
  ]);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Nouveau rendez-vous',
      message: 'M. Martin souhaite prendre rendez-vous',
      time: 'Il y a 5 minutes',
      type: 'appointment'
    },
    {
      id: 2,
      title: 'Message non lu',
      message: 'Vous avez un nouveau message',
      time: 'Il y a 1 heure',
      type: 'message'
    }
  ]);

  const [weeklyData, setWeeklyData] = useState([
    { day: 'Lun', appointments: 4, consultations: 3 },
    { day: 'Mar', appointments: 6, consultations: 5 },
    { day: 'Mer', appointments: 8, consultations: 7 },
    { day: 'Jeu', appointments: 5, consultations: 4 },
    { day: 'Ven', appointments: 7, consultations: 6 },
    { day: 'Sam', appointments: 3, consultations: 2 },
    { day: 'Dim', appointments: 2, consultations: 1 }
  ]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
          <p className="text-gray-600 mt-2">Bienvenue, Dr. Dupont. Voici un aperçu de votre activité.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <CalendarIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{stats.todayAppointments}</p>
                <p className="text-sm text-gray-600">Rendez-vous aujourd'hui</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <UserGroupIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{stats.totalPatients}</p>
                <p className="text-sm text-gray-600">Patients total</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <CurrencyDollarIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{(stats.monthlyRevenue / 1000).toFixed(0)}k</p>
                <p className="text-sm text-gray-600">XAF ce mois</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <StarIcon className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-bold text-gray-900">{stats.averageRating}</p>
                <p className="text-sm text-gray-600">Note moyenne</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Today's Appointments */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Rendez-vous du jour</h2>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  Voir tout
                </button>
              </div>

              <div className="space-y-4">
                {recentAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className={`p-2 rounded-lg ${
                          appointment.type === 'video' ? 'bg-blue-100' : 'bg-green-100'
                        }`}>
                          {appointment.type === 'video' ? (
                            <VideoCameraIcon className="h-5 w-5 text-blue-600" />
                          ) : (
                            <UserGroupIcon className="h-5 w-5 text-green-600" />
                          )}
                        </div>
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-900">{appointment.patientName}</p>
                        <p className="text-sm text-gray-500">{appointment.time} - {appointment.specialty}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        appointment.status === 'confirmed' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {appointment.status === 'confirmed' ? 'Confirmé' : 'En attente'}
                      </span>
                      <button className="p-2 text-gray-400 hover:text-gray-600">
                        <ArrowRightIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Activity Chart */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Activité hebdomadaire</h2>
              <div className="space-y-4">
                {weeklyData.map((day, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-12 text-sm font-medium text-gray-600">{day.day}</div>
                    <div className="flex-1 mx-4">
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                          <div 
                            className="bg-blue-500 h-6 rounded-full flex items-center justify-end pr-2"
                            style={{ width: `${(day.appointments / 10) * 100}%` }}
                          >
                            <span className="text-xs text-white font-medium">{day.appointments}</span>
                          </div>
                        </div>
                        <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                          <div 
                            className="bg-green-500 h-6 rounded-full flex items-center justify-end pr-2"
                            style={{ width: `${(day.consultations / 10) * 100}%` }}
                          >
                            <span className="text-xs text-white font-medium">{day.consultations}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="flex items-center justify-center space-x-6 mt-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                    <span className="text-sm text-gray-600">Rendez-vous</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm text-gray-600">Consultations</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">
            {/* Recent Reviews */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Avis récents</h2>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  Voir tout
                </button>
              </div>

              <div className="space-y-4">
                {recentReviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-gray-900">{review.patientName}</p>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <StarIcon
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{review.comment}</p>
                    <p className="text-xs text-gray-500 mt-1">{new Date(review.date).toLocaleDateString('fr-FR')}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
                <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
                  {notifications.length}
                </span>
              </div>

              <div className="space-y-4">
                {notifications.map((notification) => (
                  <div key={notification.id} className="flex items-start">
                    <div className={`p-2 rounded-lg mr-3 ${
                      notification.type === 'appointment' ? 'bg-blue-100' : 'bg-green-100'
                    }`}>
                      {notification.type === 'appointment' ? (
                        <CalendarIcon className="h-4 w-4 text-blue-600" />
                      ) : (
                        <BellIcon className="h-4 w-4 text-green-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                      <p className="text-sm text-gray-600">{notification.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Actions rapides</h2>
              <div className="space-y-3">
                <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  Nouveau rendez-vous
                </button>
                <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center">
                  <UserGroupIcon className="h-4 w-4 mr-2" />
                  Nouveau patient
                </button>
                <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center">
                  <DocumentTextIcon className="h-4 w-4 mr-2" />
                  Nouvelle ordonnance
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
