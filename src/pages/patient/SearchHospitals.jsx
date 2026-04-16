import React, { useState, useEffect } from 'react';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  MapPinIcon,
  StarIcon,
  PhoneIcon,
  ClockIcon,
  BuildingOfficeIcon,
  UserGroupIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  TruckIcon,
  HeartIcon,
  CalendarIcon,
  GlobeAltIcon,
  CurrencyEuroIcon
} from '@heroicons/react/24/outline';

const hospitals = [
  {
    id: 1,
    name: 'Hôpital Pitié-Salpêtrière',
    type: 'Centre Hospitalier Universitaire',
    address: '47-83 Boulevard de l\'Hôpital, 75013 Paris',
    distance: '3.2 km',
    rating: 4.5,
    reviews: 342,
    phone: '+33 1 42 16 00 00',
    website: 'http://www.aphp.fr/hopital/pitie-salpetriere',
    emergency: true,
    specialties: ['Cardiologie', 'Neurologie', 'Oncologie', 'Urgences', 'Chirurgie', 'Médecine interne'],
    services: ['Urgences 24/7', 'Imagerie médicale', 'Laboratoire', 'Pharmacie', 'Restaurant'],
    capacity: 1850,
    emergencyWaitTime: '45 min',
    image: '/api/placeholder/400/250',
    coordinates: { lat: 48.8365, lng: 2.3645 },
    public: true,
    parking: true,
    accessibility: true
  },
  {
    id: 2,
    name: 'Hôpital Saint-Louis',
    type: 'Centre Hospitalier Universitaire',
    address: '1 Avenue Claude Vellefaux, 75010 Paris',
    distance: '4.8 km',
    rating: 4.3,
    reviews: 256,
    phone: '+33 1 42 49 99 99',
    website: 'http://www.aphp.fr/hopital/saint-louis',
    emergency: true,
    specialties: ['Dermatologie', 'Hématologie', 'Cancérologie', 'Maladies infectieuses'],
    services: ['Urgences 24/7', 'Imagerie médicale', 'Laboratoire', 'Pharmacie'],
    capacity: 650,
    emergencyWaitTime: '30 min',
    image: '/api/placeholder/400/250',
    coordinates: { lat: 48.8769, lng: 2.3639 },
    public: true,
    parking: true,
    accessibility: true
  },
  {
    id: 3,
    name: 'Clinique du Parc Monceau',
    type: 'Clinique privée',
    address: '21 Rue de Chazelles, 75017 Paris',
    distance: '5.5 km',
    rating: 4.7,
    reviews: 189,
    phone: '+33 1 40 53 88 88',
    website: 'https://www.cliniqueduparcmonceau.fr',
    emergency: false,
    specialties: ['Chirurgie', 'Gynécologie', 'Ophtalmologie', 'ORL', 'Cardiologie'],
    services: ['Imagerie médicale', 'Laboratoire', 'Pharmacie', 'Restaurant', 'Parking'],
    capacity: 200,
    emergencyWaitTime: 'N/A',
    image: '/api/placeholder/400/250',
    coordinates: { lat: 48.8827, lng: 2.3075 },
    public: false,
    parking: true,
    accessibility: true
  },
  {
    id: 4,
    name: 'Hôpital Necker-Enfants Malades',
    type: 'Centre Hospitalier Universitaire',
    address: '149 Rue de Sèvres, 75015 Paris',
    distance: '6.2 km',
    rating: 4.6,
    reviews: 298,
    phone: '+33 1 44 49 40 00',
    website: 'http://www.aphp.fr/hopital/necker',
    emergency: true,
    specialties: ['Pédiatrie', 'Néphrologie', 'Génétique', 'Chirurgie pédiatrique'],
    services: ['Urgences pédiatriques 24/7', 'Imagerie médicale', 'Laboratoire', 'Pharmacie'],
    capacity: 400,
    emergencyWaitTime: '60 min',
    image: '/api/placeholder/400/250',
    coordinates: { lat: 48.8496, lng: 2.3136 },
    public: true,
    parking: true,
    accessibility: true
  }
];

const specialtiesList = [
  'Cardiologie',
  'Neurologie',
  'Oncologie',
  'Urgences',
  'Chirurgie',
  'Médecine interne',
  'Dermatologie',
  'Hématologie',
  'Cancérologie',
  'Maladies infectieuses',
  'Pédiatrie',
  'Néphrologie',
  'Gynécologie',
  'Ophtalmologie',
  'ORL'
];

export default function SearchHospitals() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [hospitalType, setHospitalType] = useState('');
  const [emergencyOnly, setEmergencyOnly] = useState(false);
  const [sortBy, setSortBy] = useState('distance');
  const [showFilters, setShowFilters] = useState(false);
  const [userLocation, setUserLocation] = useState({ lat: 48.8566, lng: 2.3522 }); // Paris par défaut
  const [filteredHospitals, setFilteredHospitals] = useState(hospitals);

  useEffect(() => {
    // Obtenir la position de l'utilisateur
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.log('Erreur de géolocalisation:', error);
        }
      );
    }
  }, []);

  useEffect(() => {
    let filtered = hospitals;

    // Filtrer par terme de recherche
    if (searchTerm) {
      filtered = filtered.filter(hospital =>
        hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.specialties.some(spec => spec.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Filtrer par spécialité
    if (selectedSpecialty) {
      filtered = filtered.filter(hospital =>
        hospital.specialties.includes(selectedSpecialty)
      );
    }

    // Filtrer par type d'hôpital
    if (hospitalType) {
      filtered = filtered.filter(hospital => {
        if (hospitalType === 'public') return hospital.public;
        if (hospitalType === 'private') return !hospital.public;
        return true;
      });
    }

    // Filtrer par urgences
    if (emergencyOnly) {
      filtered = filtered.filter(hospital => hospital.emergency);
    }

    // Trier
    switch (sortBy) {
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'distance':
        filtered.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    setFilteredHospitals(filtered);
  }, [searchTerm, selectedSpecialty, hospitalType, emergencyOnly, sortBy]);

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Rayon de la Terre en km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Rechercher un hôpital
        </h1>
        <p className="text-gray-600">
          Trouvez rapidement un établissement de santé près de vous
        </p>
      </div>

      {/* Barre de recherche principale */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par nom, adresse, spécialité..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={selectedSpecialty}
            onChange={(e) => setSelectedSpecialty(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Toutes les spécialités</option>
            {specialtiesList.map(specialty => (
              <option key={specialty} value={specialty}>{specialty}</option>
            ))}
          </select>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <FunnelIcon className="h-5 w-5" />
            Filtres
          </button>
        </div>

        {/* Filtres avancés */}
        {showFilters && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type d'établissement
                </label>
                <select
                  value={hospitalType}
                  onChange={(e) => setHospitalType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Tous les types</option>
                  <option value="public">Public</option>
                  <option value="private">Privé</option>
                </select>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="emergency"
                  checked={emergencyOnly}
                  onChange={(e) => setEmergencyOnly(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="emergency" className="ml-2 text-sm text-gray-700">
                  Urgences disponibles
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Trier par
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="distance">Distance</option>
                  <option value="rating">Meilleures notes</option>
                  <option value="name">Nom</option>
                </select>
              </div>

              <div className="flex items-center text-sm text-gray-600">
                <MapPinIcon className="h-4 w-4 mr-1" />
                Position actuelle utilisée
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Résultats */}
      <div className="mb-4 flex justify-between items-center">
        <p className="text-gray-600">
          {filteredHospitals.length} hôpital{filteredHospitals.length > 1 ? 'x' : ''} trouvé{filteredHospitals.length > 1 ? 's' : ''}
        </p>
      </div>

      <div className="space-y-6">
        {filteredHospitals.map(hospital => (
          <div key={hospital.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            {/* Image header */}
            <div className="relative h-48 bg-gray-200">
              <img
                src={hospital.image}
                alt={hospital.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  hospital.public ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                }`}>
                  <BuildingOfficeIcon className="h-4 w-4 mr-1" />
                  {hospital.type}
                </span>
              </div>
              {hospital.emergency && (
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                    <ShieldCheckIcon className="h-4 w-4 mr-1" />
                    Urgences 24/7
                  </span>
                </div>
              )}
            </div>

            <div className="p-6">
              <div className="flex flex-col lg:flex-row lg:justify-between gap-6">
                {/* Informations principales */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">{hospital.name}</h3>
                      <div className="flex items-center gap-3 text-sm text-gray-600 mb-2">
                        <div className="flex items-center gap-1">
                          <StarIcon className="h-4 w-4 text-yellow-400" />
                          <span className="font-medium text-gray-900">{hospital.rating}</span>
                          <span>({hospital.reviews} avis)</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPinIcon className="h-4 w-4" />
                          {hospital.distance}
                        </div>
                        <div className="flex items-center gap-1">
                          <UserGroupIcon className="h-4 w-4" />
                          {hospital.capacity} lits
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <MapPinIcon className="h-4 w-4" />
                      <span>{hospital.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <PhoneIcon className="h-4 w-4" />
                      <span>{hospital.phone}</span>
                    </div>
                    {hospital.emergency && (
                      <div className="flex items-center gap-2">
                        <ClockIcon className="h-4 w-4 text-red-500" />
                        <span>Temps d'attente urgences: {hospital.emergencyWaitTime}</span>
                      </div>
                    )}
                  </div>

                  {/* Services */}
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Services principaux</h4>
                    <div className="flex flex-wrap gap-2">
                      {hospital.services.slice(0, 4).map(service => (
                        <span key={service} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                          {service === 'Urgences 24/7' && <ShieldCheckIcon className="h-3 w-3 mr-1" />}
                          {service === 'Imagerie médicale' && <HeartIcon className="h-3 w-3 mr-1" />}
                          {service === 'Parking' && <TruckIcon className="h-3 w-3 mr-1" />}
                          {service}
                        </span>
                      ))}
                      {hospital.services.length > 4 && (
                        <span className="text-xs text-gray-500">+{hospital.services.length - 4} autres</span>
                      )}
                    </div>
                  </div>

                  {/* Spécialités */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Spécialités</h4>
                    <div className="flex flex-wrap gap-2">
                      {hospital.specialties.slice(0, 5).map(specialty => (
                        <span key={specialty} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                          {specialty}
                        </span>
                      ))}
                      {hospital.specialties.length > 5 && (
                        <span className="text-xs text-gray-500">+{hospital.specialties.length - 5} autres</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 lg:ml-4 lg:w-48">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-center">
                    <MapPinIcon className="h-4 w-4 inline mr-1" />
                    Voir sur la carte
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-center">
                    <PhoneIcon className="h-4 w-4 inline mr-1" />
                    Appeler
                  </button>
                  <a
                    href={hospital.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-center"
                  >
                    <GlobeAltIcon className="h-4 w-4 inline mr-1" />
                    Site web
                  </a>
                  {hospital.emergency && (
                    <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-center font-medium">
                      <ShieldCheckIcon className="h-4 w-4 inline mr-1" />
                      Urgences
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredHospitals.length === 0 && (
        <div className="text-center py-12">
          <BuildingOfficeIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Aucun hôpital trouvé
          </h3>
          <p className="text-gray-600">
            Essayez de modifier vos critères de recherche
          </p>
        </div>
      )}
    </div>
  );
}
