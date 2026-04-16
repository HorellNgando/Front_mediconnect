import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeftIcon,
  CalendarIcon,
  ClockIcon,
  UserCircleIcon,
  VideoCameraIcon,
  PhoneIcon,
  MapPinIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  InformationCircleIcon,
  StarIcon,
  CurrencyDollarIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

const doctors = [
  { 
    id: 1, 
    name: 'Dr. Martin Tchinda', 
    specialty: 'Médecin généraliste', 
    available: ['Lun', 'Mar', 'Jeu', 'Ven'],
    rating: 4.8,
    experience: '12 ans',
    nextAvailable: 'Demain 10:30',
    phone: '+237 699 123 456',
    hospital: 'Hôpital Central Yaoundé',
    consultationFee: '5000 XAF',
    languages: ['Français', 'Anglais']
  },
  { 
    id: 2, 
    name: 'Dr. Sophie Mballa', 
    specialty: 'Cardiologue', 
    available: ['Mar', 'Mer', 'Ven'],
    rating: 4.9,
    experience: '15 ans',
    nextAvailable: 'Mercredi 14:00',
    phone: '+237 677 234 567',
    hospital: 'Hôpital Laquintinie Douala',
    consultationFee: '10000 XAF',
    languages: ['Français', 'Anglais']
  },
  { 
    id: 3, 
    name: 'Dr. Jean Nkoulou', 
    specialty: 'Dermatologue', 
    available: ['Lun', 'Mer', 'Jeu'],
    rating: 4.7,
    experience: '8 ans',
    nextAvailable: 'Lundi 09:00',
    phone: '+237 698 345 678',
    hospital: 'Clinique des Basseurs Douala',
    consultationFee: '7500 XAF',
    languages: ['Français']
  },
  { 
    id: 4, 
    name: 'Dr. Marie Essomba', 
    specialty: 'Pédiatre', 
    available: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'],
    rating: 4.9,
    experience: '10 ans',
    nextAvailable: 'Aujourd\'hui 15:30',
    phone: '+237 696 456 789',
    hospital: 'Hôpital Mother & Child Yaoundé',
    consultationFee: '6000 XAF',
    languages: ['Français', 'Anglais']
  },
];

const timeSlots = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
];

const NewAppointment = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [appointmentType, setAppointmentType] = useState('');
  const [reason, setReason] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      doctor: selectedDoctor,
      date: selectedDate,
      time: selectedTime,
      type: appointmentType,
      reason
    });
    navigate('/patient/rendez-vous');
  };

  const getStepIcon = (stepNumber) => {
    const icons = {
      1: <UserCircleIcon className="h-4 w-4" />,
      2: <CalendarIcon className="h-4 w-4" />,
      3: <CheckCircleIcon className="h-4 w-4" />
    };
    return icons[stepNumber];
  };

  const getStepTitle = (stepNumber) => {
    const titles = {
      1: 'Choix du médecin',
      2: 'Date et type',
      3: 'Confirmation'
    };
    return titles[stepNumber];
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-emerald-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link
                to="/patient/rendez-vous"
                className="inline-flex items-center text-gray-500 hover:text-gray-700 transition-colors"
              >
                <ArrowLeftIcon className="h-5 w-5 mr-2" />
                Retour
              </Link>
            </div>
            <h1 className="text-xl font-semibold text-gray-900">Nouveau rendez-vous</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                    step >= stepNumber
                      ? 'bg-teal-600 border-teal-600 text-white'
                      : 'bg-white border-gray-300 text-gray-500'
                  }`}
                >
                  {getStepIcon(stepNumber)}
                </div>
                <div className="ml-3 hidden sm:block">
                  <p className={`text-sm font-medium ${
                    step >= stepNumber ? 'text-teal-600' : 'text-gray-500'
                  }`}>
                    {getStepTitle(stepNumber)}
                  </p>
                </div>
                {stepNumber < 3 && (
                  <div className={`flex-1 h-0.5 mx-4 transition-colors duration-200 ${
                    step > stepNumber ? 'bg-teal-600' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Doctor Selection */}
        {step === 1 && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900">Choisir un médecin</h2>
              <p className="mt-2 text-gray-600">Sélectionnez le professionnel de santé pour votre consultation</p>
            </div>
            
            <div className="p-6">
              <div className="grid gap-6">
                {doctors.map((doctor) => (
                  <div
                    key={doctor.id}
                    className={`border-2 rounded-xl p-6 cursor-pointer transition-all duration-200 hover:shadow-md ${
                      selectedDoctor?.id === doctor.id
                        ? 'border-teal-500 bg-teal-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedDoctor(doctor)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-full flex items-center justify-center">
                          <UserCircleIcon className="h-8 w-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900">{doctor.name}</h3>
                          <p className="text-gray-600">{doctor.specialty}</p>
                          
                          <div className="mt-3 flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center">
                              <StarIcon className="h-4 w-4 text-yellow-400 mr-1" />
                              <span>{doctor.rating}</span>
                            </div>
                            <div className="flex items-center">
                              <ClockIcon className="h-4 w-4 mr-1" />
                              <span>{doctor.experience}</span>
                            </div>
                            <div className="flex items-center">
                              <CurrencyDollarIcon className="h-4 w-4 mr-1" />
                              <span>{doctor.consultationFee}</span>
                            </div>
                          </div>
                          
                          <div className="mt-3 flex items-center space-x-4 text-sm">
                            <div className="flex items-center text-gray-500">
                              <MapPinIcon className="h-4 w-4 mr-1" />
                              <span>{doctor.hospital}</span>
                            </div>
                            <div className="flex items-center text-gray-500">
                              <PhoneIcon className="h-4 w-4 mr-1" />
                              <span>{doctor.phone}</span>
                            </div>
                          </div>
                          
                          <div className="mt-3 flex items-center space-x-2">
                            {doctor.languages.map((lang, index) => (
                              <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                <GlobeAltIcon className="h-3 w-3 mr-1" />
                                {lang}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-sm text-gray-500">Prochaine disponibilité</div>
                        <div className="text-sm font-medium text-teal-600">{doctor.nextAvailable}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  disabled={!selectedDoctor}
                  className="px-6 py-3 bg-teal-600 text-white font-medium rounded-xl hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  Continuer
                  <ChevronRightIcon className="h-5 w-5 ml-2 inline" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Date and Time Selection */}
        {step === 2 && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900">Date et type de consultation</h2>
              <p className="mt-2 text-gray-600">Choisissez la date, l'heure et le type de consultation</p>
            </div>
            
            <div className="p-6">
              {/* Selected Doctor Summary */}
              {selectedDoctor && (
                <div className="mb-6 p-4 bg-teal-50 rounded-xl border border-teal-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-full flex items-center justify-center">
                        <UserCircleIcon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{selectedDoctor.name}</h3>
                        <p className="text-sm text-gray-600">{selectedDoctor.specialty}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setStep(1)}
                      className="text-teal-600 hover:text-teal-700 text-sm font-medium"
                    >
                      Modifier
                    </button>
                  </div>
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Date Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date du rendez-vous
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
                
                {/* Time Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Heure du rendez-vous
                  </label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  >
                    <option value="">Sélectionner une heure</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              {/* Appointment Type */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type de consultation
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="relative flex items-center p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-teal-300 transition-colors">
                    <input
                      type="radio"
                      value="presentiel"
                      checked={appointmentType === 'presentiel'}
                      onChange={(e) => setAppointmentType(e.target.value)}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 rounded-full border-2 mr-3 ${
                      appointmentType === 'presentiel' ? 'border-teal-600 bg-teal-600' : 'border-gray-300'
                    }`}>
                      {appointmentType === 'presentiel' && (
                        <div className="w-full h-full rounded-full bg-white scale-50"></div>
                      )}
                    </div>
                    <div className="flex items-center">
                      <UserCircleIcon className="h-5 w-5 text-gray-600 mr-2" />
                      <span className="font-medium">Présentiel</span>
                    </div>
                  </label>
                  
                  <label className="relative flex items-center p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-teal-300 transition-colors">
                    <input
                      type="radio"
                      value="video"
                      checked={appointmentType === 'video'}
                      onChange={(e) => setAppointmentType(e.target.value)}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 rounded-full border-2 mr-3 ${
                      appointmentType === 'video' ? 'border-teal-600 bg-teal-600' : 'border-gray-300'
                    }`}>
                      {appointmentType === 'video' && (
                        <div className="w-full h-full rounded-full bg-white scale-50"></div>
                      )}
                    </div>
                    <div className="flex items-center">
                      <VideoCameraIcon className="h-5 w-5 text-gray-600 mr-2" />
                      <span className="font-medium">Visioconférence</span>
                    </div>
                  </label>
                </div>
              </div>
              
              {/* Reason */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Motif de consultation (optionnel)
                </label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="Décrivez brièvement le motif de votre consultation..."
                />
              </div>
              
              <div className="mt-8 flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-3 text-gray-600 font-medium rounded-xl hover:bg-gray-100 transition-colors duration-200"
                >
                  Précédent
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!selectedDate || !selectedTime || !appointmentType}
                  className="px-6 py-3 bg-teal-600 text-white font-medium rounded-xl hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  Continuer
                  <ChevronRightIcon className="h-5 w-5 ml-2 inline" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900">Confirmation du rendez-vous</h2>
              <p className="mt-2 text-gray-600">Vérifiez les informations avant de confirmer</p>
            </div>
            
            <div className="p-6">
              <div className="space-y-6">
                {/* Doctor Info */}
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-full flex items-center justify-center">
                    <UserCircleIcon className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{selectedDoctor?.name}</h3>
                    <p className="text-gray-600">{selectedDoctor?.specialty}</p>
                    <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                      <span>{selectedDoctor?.hospital}</span>
                      <span>#{selectedDoctor?.phone}</span>
                    </div>
                  </div>
                </div>
                
                {/* Appointment Details */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-medium text-gray-900 mb-3">Détails du rendez-vous</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Date</span>
                      <span className="font-medium">{formatDate(selectedDate)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Heure</span>
                      <span className="font-medium">{selectedTime}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Type</span>
                      <span className="font-medium">
                        {appointmentType === 'video' ? 'Visioconférence' : 'Présentiel'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Frais de consultation</span>
                      <span className="font-medium text-teal-600">{selectedDoctor?.consultationFee}</span>
                    </div>
                  </div>
                </div>
                
                {reason && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Motif de consultation</h4>
                    <p className="text-gray-600 bg-gray-50 rounded-xl p-4">{reason}</p>
                  </div>
                )}
                
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <div className="flex items-start space-x-3">
                    <InformationCircleIcon className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div className="text-sm text-blue-800">
                      <p className="font-medium mb-1">Informations importantes</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Arrivez 15 minutes en avance pour un rendez-vous présentiel</li>
                        <li>Préparez vos pièces d'identité et documents médicaux</li>
                        <li>Le paiement peut être effectué sur place ou en ligne</li>
                        <li>Un SMS de confirmation sera envoyé au {selectedDoctor?.phone}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex justify-between">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 text-gray-600 font-medium rounded-xl hover:bg-gray-100 transition-colors duration-200"
                >
                  Précédent
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-6 py-3 bg-teal-600 text-white font-medium rounded-xl hover:bg-teal-700 transition-colors duration-200"
                >
                  Confirmer le rendez-vous
                  <CheckCircleIcon className="h-5 w-5 ml-2 inline" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewAppointment;
