import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  StarIcon,
  BuildingOfficeIcon,
  UserGroupIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  CalendarIcon,
  GlobeAltIcon,
  ShieldCheckIcon,
  HeartIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

const hospitals = [
  {
    id: 1,
    name: 'Hôpital Central Yaoundé',
    type: 'Hôpital public',
    address: 'Avenue Charles Atangana, Yaoundé',
    phone: '+237 222 231 400',
    emergency: '+237 222 231 401',
    rating: 4.6,
    reviews: 342,
    specialties: ['Cardiologie', 'Pédiatrie', 'Urgences', 'Maternité', 'Chirurgie'],
    services: ['Urgences 24/7', 'Laboratoire', 'Imagerie médicale', 'Pharmacie', 'Ambulance'],
    doctors: 156,
    beds: 450,
    established: '1952',
    website: 'www.hopitalcentral.cm',
    email: 'contact@hopitalcentral.cm',
    coordinates: { lat: 3.8480, lng: 11.5021 },
    distance: '2.3 km',
    estimatedTime: '8 min',
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600'
  },
  {
    id: 2,
    name: 'Hôpital Laquintinie Douala',
    type: 'Hôpital public',
    address: 'Boulevard de la Liberté, Douala',
    phone: '+237 243 851 500',
    emergency: '+237 243 851 501',
    rating: 4.4,
    reviews: 289,
    specialties: ['Traumatologie', 'Cardiologie', 'Neurologie', 'Pédiatrie'],
    services: ['Urgences 24/7', 'Scanner', 'IRM', 'Dialyse', 'Réanimation'],
    doctors: 134,
    beds: 380,
    established: '1912',
    website: 'www.laquintinie.cm',
    email: 'info@laquintinie.cm',
    coordinates: { lat: 4.0483, lng: 9.7043 },
    distance: '5.1 km',
    estimatedTime: '15 min',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600'
  },
  {
    id: 3,
    name: 'Clinique des Basseurs Douala',
    type: 'Clinique privée',
    address: 'Rue des Basseurs, Bonanjo, Douala',
    phone: '+237 243 422 111',
    emergency: '+237 243 422 112',
    rating: 4.7,
    reviews: 198,
    specialties: ['Dermatologie', 'Ophtalmologie', 'ORL', 'Gynécologie'],
    services: ['Consultations', 'Chirurgie ambulatoire', 'Laboratoire', 'Imagerie'],
    doctors: 45,
    beds: 120,
    established: '1985',
    website: 'www.cliniquebasseurs.cm',
    email: 'contact@cliniquebasseurs.cm',
    coordinates: { lat: 4.0581, lng: 9.6956 },
    distance: '3.8 km',
    estimatedTime: '12 min',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600'
  },
  {
    id: 4,
    name: 'Hôpital Mother & Child Yaoundé',
    type: 'Spécialisé',
    address: 'Bastos, Yaoundé',
    phone: '+237 222 205 000',
    emergency: '+237 222 205 001',
    rating: 4.8,
    reviews: 412,
    specialties: ['Pédiatrie', 'Gynécologie', 'Obstétrique', 'Néonatalogie'],
    services: ['Maternité', 'Néonatalogie', 'Pédiatrie', 'Vaccination', 'Planning familial'],
    doctors: 67,
    beds: 200,
    established: '1998',
    website: 'www.motherchild.cm',
    email: 'info@motherchild.cm',
    coordinates: { lat: 3.8720, lng: 11.5120 },
    distance: '4.2 km',
    estimatedTime: '10 min',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600'
  }
];

const HospitalDetail = () => {
  const { hospitalId } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  
  // Debug: Log the hospitalId
  console.log('HospitalDetail - hospitalId:', hospitalId);
  
  // Find hospital by ID
  const hospital = hospitals.find(h => h.id.toString() === hospitalId);
  
  // Debug: Log the found hospital
  console.log('HospitalDetail - found hospital:', hospital);

  const tabs = [
    { id: 'overview', name: 'Aperçu', icon: BuildingOfficeIcon },
    { id: 'services', name: 'Services', icon: HeartIcon },
    { id: 'specialties', name: 'Spécialités', icon: UserGroupIcon },
    { id: 'contact', name: 'Contact', icon: PhoneIcon }
  ];

  // If hospital not found, show error message
  if (!hospital) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Hôpital non trouvé</h1>
          <p className="text-gray-600 mb-8">L'hôpital que vous recherchez n'existe pas.</p>
          <Link
            to="/patient/recherche-hopitaux"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors"
          >
            Retour à la recherche
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link
                to="/patient/recherche-hopitaux"
                className="inline-flex items-center text-gray-500 hover:text-gray-700 transition-colors"
              >
                <ArrowRightIcon className="h-5 w-5 mr-2 rotate-180" />
                Retour aux hôpitaux
              </Link>
            </div>
            <h1 className="text-xl font-semibold text-gray-900">{hospital.name}</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative h-64 md:h-80">
        <img
          src={hospital.image}
          alt={hospital.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center space-x-2 mb-2">
              <span className="px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-full">
                {hospital.type}
              </span>
              <div className="flex items-center">
                <StarIcon className="h-5 w-5 text-yellow-400" />
                <span className="ml-1 text-sm font-medium">{hospital.rating}</span>
                <span className="ml-1 text-sm text-gray-300">({hospital.reviews} avis)</span>
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{hospital.name}</h1>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center">
                <MapPinIcon className="h-4 w-4 mr-1" />
                {hospital.address}
              </div>
              <div className="flex items-center">
                <ClockIcon className="h-4 w-4 mr-1" />
                {hospital.estimatedTime}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <button className="flex items-center justify-center px-4 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors">
            <HeartIcon className="h-5 w-5 mr-2" />
            Urgences
          </button>
          <Link
            to="/patient/rendez-vous/nouveau"
            className="flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
          >
            <CalendarIcon className="h-5 w-5 mr-2" />
            Prendre RDV
          </Link>

          <a
            href={`tel:${hospital.phone}`}
            className="flex items-center justify-center px-4 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors"
          >
            <PhoneIcon className="h-5 w-5 mr-2" />
            Appeler
          </a>
          <a
            href={`https://maps.google.com/?q=${hospital.coordinates.lat},${hospital.coordinates.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center px-4 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors"
          >
            <MapPinIcon className="h-5 w-5 mr-2" />
            Itinéraire
          </a>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className={`h-5 w-5 mr-2 ${
                  activeTab === tab.id ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'
                }`} />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">À propos</h2>
                  <p className="text-gray-600 leading-relaxed">
                    {hospital.name} est un {hospital.type.toLowerCase()} de référence au Cameroun. 
                    Établi en {hospital.established}, notre établissement met à votre disposition 
                    {hospital.beds} lits et une équipe de {hospital.doctors} professionnels de santé 
                    dévoués pour vous offrir les meilleurs soins médicaux.
                  </p>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Statistiques</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-xl">
                      <UserGroupIcon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-gray-900">{hospital.doctors}</div>
                      <div className="text-sm text-gray-600">Médecins</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-xl">
                      <BuildingOfficeIcon className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-gray-900">{hospital.beds}</div>
                      <div className="text-sm text-gray-600">Lits</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-xl">
                      <StarIcon className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-gray-900">{hospital.rating}</div>
                      <div className="text-sm text-gray-600">Note</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-xl">
                      <ClockIcon className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-gray-900">{hospital.established}</div>
                      <div className="text-sm text-gray-600">Depuis</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'services' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Nos services</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {hospital.services.map((service, index) => (
                    <div key={index} className="flex items-center p-4 bg-gray-50 rounded-xl">
                      <CheckCircleIcon className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'specialties' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Spécialités médicales</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {hospital.specialties.map((specialty, index) => (
                    <div key={index} className="flex items-center p-4 bg-blue-50 rounded-xl">
                      <HeartIcon className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{specialty}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Informations de contact</h2>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <PhoneIcon className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <div className="font-medium text-gray-900">Téléphone principal</div>
                        <div className="text-gray-600">{hospital.phone}</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <HeartIcon className="h-5 w-5 text-red-500 mr-3" />
                      <div>
                        <div className="font-medium text-gray-900">Urgences</div>
                        <div className="text-red-600 font-semibold">{hospital.emergency}</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <MapPinIcon className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <div className="font-medium text-gray-900">Adresse</div>
                        <div className="text-gray-600">{hospital.address}</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <GlobeAltIcon className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <div className="font-medium text-gray-900">Site web</div>
                        <a href={`http://${hospital.website}`} className="text-blue-600 hover:underline">
                          {hospital.website}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Heures d'ouverture</h2>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Lundi - Vendredi</span>
                      <span className="font-medium">24h/24</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Samedi</span>
                      <span className="font-medium">24h/24</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Dimanche</span>
                      <span className="font-medium">24h/24</span>
                    </div>
                    <div className="mt-4 p-3 bg-red-50 rounded-xl">
                      <div className="flex items-center text-red-800">
                        <HeartIcon className="h-5 w-5 mr-2" />
                        <span className="font-medium">Service d'urgence disponible 24h/24 et 7j/7</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
              <div className="space-y-3">
                <Link
                  to="/patient/rendez-vous/nouveau"
                  className="block w-full text-center px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Prendre rendez-vous
                </Link>
                <a
                  href={`tel:${hospital.phone}`}
                  className="block w-full text-center px-4 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors"
                >
                  Appeler maintenant
                </a>
                <a
                  href={`https://maps.google.com/?q=${hospital.coordinates.lat},${hospital.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center px-4 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors"
                >
                  Voir l'itinéraire
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Distance et temps</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Distance</span>
                  <span className="font-medium">{hospital.distance}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Temps estimé</span>
                  <span className="font-medium">{hospital.estimatedTime}</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <div className="flex items-start space-x-3">
                <ShieldCheckIcon className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-medium text-blue-900 mb-2">Certifié et accrédité</h4>
                  <p className="text-sm text-blue-800">
                    Cet hôpital est agréé par le Ministère de la Santé du Cameroun 
                    et respecte les normes internationales de qualité.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HospitalDetail;
