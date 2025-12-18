import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  CreditCardIcon,
  BanknotesIcon,
  InformationCircleIcon,
  XCircleIcon,
  UserIcon,
  HomeIcon,
  UserGroupIcon,
  CalendarIcon,
  CheckBadgeIcon,
  PlusIcon,
  MinusIcon
} from '@heroicons/react/24/outline';
import { 
  insuranceTypes, 
  ageRates, 
  familyDiscounts, 
  optionalCoverages 
} from '../../../constants/insuranceConstants';

const InsurancePayment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // État pour les détails de la carte de crédit
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  // Fonction de formatage du numéro de carte
  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    
    return parts.length ? parts.join(' ') : '';
  };

  // Fonction de formatage de la date d'expiration
  const formatExpiry = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    
    return v;
  };

  // Gestionnaire de changement pour les champs de la carte
  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    setCardDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // État du formulaire
  const [formData, setFormData] = useState({
    // Étape 1: Choix de l'assurance
    insuranceType: '',
    
    // Étape 2: Informations personnelles
    personalInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      birthDate: '',
      address: '',
      postalCode: '',
      city: ''
    },
    
    // Étape 3: Situation familiale
    familySituation: {
      status: 'single', // single, couple, family
      hasChildren: false,
      childrenCount: 0,
      partnerAge: '',
      childrenAges: []
    },
    
    // Options supplémentaires
    options: {
      dental: false,
      optical: false,
      alternative: false,
      hospital: false
    },
    
    // Paiement
    payment: {
      method: 'creditCard',
      cardNumber: '',
      expiry: '',
      cvv: '',
      cardName: ''
    },
    
    // Calcul du prix
    calculation: {
      basePrice: 0,
      ageFactor: 1,
      familyDiscount: 0,
      optionsTotal: 0,
      totalPrice: 0
    }
  });

  // Calcul du prix en fonction des données du formulaire
  useEffect(() => {
    if (!formData.insuranceType) return;
    
    const selectedInsurance = insuranceTypes.find(t => t.id === formData.insuranceType);
    if (!selectedInsurance) return;
    
    let basePrice = selectedInsurance.basePrice;
    let ageFactor = 1;
    let familyDiscount = 0;
    let optionsTotal = 0;
    
    // Calcul du facteur d'âge
    if (formData.personalInfo.birthDate) {
      const birthDate = new Date(formData.personalInfo.birthDate);
      const age = new Date().getFullYear() - birthDate.getFullYear();
      const ageRate = ageRates.find(rate => age >= rate.min && age <= rate.max);
      ageFactor = ageRate ? ageRate.factor : 1;
    }
    
    // Calcul de la réduction familiale
    if (formData.familySituation.status === 'couple') {
      familyDiscount = familyDiscounts.couple;
    } else if (formData.familySituation.status === 'family') {
      familyDiscount = familyDiscounts.family;
    }
    
    // Calcul des options
    Object.entries(formData.options).forEach(([key, value]) => {
      if (value) {
        const option = optionalCoverages.find(o => o.id === key);
        if (option) optionsTotal += option.price;
      }
    });
    
    // Calcul du prix total
    const totalPrice = (basePrice * ageFactor * (1 - familyDiscount)) + optionsTotal;
    
    setFormData(prev => ({
      ...prev,
      calculation: {
        basePrice,
        ageFactor,
        familyDiscount: familyDiscount * 100, // en pourcentage
        optionsTotal,
        totalPrice: parseFloat(totalPrice.toFixed(2))
      }
    }));
  }, [
    formData.insuranceType, 
    formData.personalInfo.birthDate, 
    formData.familySituation.status,
    formData.options
  ]);

  // Gestion des changements dans les champs du formulaire
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'checkbox' ? checked : value
        }
      }));
    } else if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        options: {
          ...prev.options,
          [name]: checked
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Mise à jour des informations personnelles
  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [name]: value
      }
    }));
  };

  // Mise à jour de la situation familiale
  const handleFamilySituationChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name === 'hasChildren') {
      setFormData(prev => ({
        ...prev,
        familySituation: {
          ...prev.familySituation,
          hasChildren: checked,
          childrenCount: checked ? 1 : 0,
          childrenAges: checked ? [''] : []
        }
      }));
    } else if (name.startsWith('childAge-')) {
      const index = parseInt(name.split('-')[1]);
      const newAges = [...formData.familySituation.childrenAges];
      newAges[index] = value;
      
      setFormData(prev => ({
        ...prev,
        familySituation: {
          ...prev.familySituation,
          childrenAges: newAges
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        familySituation: {
          ...prev.familySituation,
          [name]: type === 'checkbox' ? checked : value
        }
      }));
    }
  };

  // Ajout d'un enfant
  const addChild = () => {
    setFormData(prev => ({
      ...prev,
      familySituation: {
        ...prev.familySituation,
        childrenCount: prev.familySituation.childrenCount + 1,
        childrenAges: [...prev.familySituation.childrenAges, '']
      }
    }));
  };

  // Suppression d'un enfant
  const removeChild = (index) => {
    const newAges = [...formData.familySituation.childrenAges];
    newAges.splice(index, 1);
    
    setFormData(prev => ({
      ...prev,
      familySituation: {
        ...prev.familySituation,
        childrenCount: Math.max(0, prev.familySituation.childrenCount - 1),
        childrenAges: newAges
      }
    }));
  };

  // Les fonctions formatCardNumber et formatExpiry sont déjà définies plus haut

  // Vérification si on peut passer à l'étape suivante
  const canProceed = () => {
    switch(step) {
      case 1:
        return !!formData.insuranceType;
      case 2:
        return (
          formData.personalInfo.firstName &&
          formData.personalInfo.lastName &&
          formData.personalInfo.email &&
          formData.personalInfo.birthDate
        );
      case 3:
        return true; // La situation familiale est optionnelle
      case 4:
        return (
          formData.payment.method === 'bankTransfer' || 
          (formData.payment.cardNumber.replace(/\s/g, '').length === 16 &&
           formData.payment.expiry.length === 5 &&
           formData.payment.cvv.length >= 3 &&
           formData.payment.cardName)
        );
      default:
        return false;
    }
  };

  // Retour à l'étape précédente
  const goBack = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo(0, 0);
    } else {
      navigate(-1);
    }
  };

  // Gestion de la soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (step < 4) {
      setStep(step + 1);
      window.scrollTo(0, 0);
      return;
    }
    
    // Si c'est la dernière étape (paiement)
    setIsProcessing(true);
    
    // Simulation de traitement de paiement
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      // Redirection après 3 secondes
      setTimeout(() => {
        navigate('/patient/assurance');
      }, 3000);
    }, 2000);
  };
  
  // Rendu de l'étape 1 : Choix du type d'assurance
  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Choisissez votre formule d'assurance</h2>
        <p className="mt-1 text-sm text-gray-500">Sélectionnez la formule qui correspond le mieux à vos besoins</p>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {insuranceTypes.map((insurance) => (
          <div 
            key={insurance.id}
            onClick={() => setFormData(prev => ({ ...prev, insuranceType: insurance.id }))}
            className={`relative rounded-lg border-2 p-6 cursor-pointer transition-all duration-200 ${
              formData.insuranceType === insurance.id 
                ? 'border-primary-500 bg-primary-50' 
                : 'border-gray-200 hover:border-primary-300'
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{insurance.name}</h3>
                <p className="text-sm text-gray-600 mt-1">{insurance.description}</p>
                
                <ul className="mt-4 space-y-2">
                  {insurance.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900">
                  {insurance.basePrice}€<span className="text-sm font-normal text-gray-500">/mois</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">Prix de base</div>
              </div>
              
              {formData.insuranceType === insurance.id && (
                <div className="absolute top-2 right-2">
                  <div className="h-6 w-6 rounded-full bg-primary-600 flex items-center justify-center">
                    <CheckCircleIcon className="h-4 w-4 text-white" />
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      
      {formData.insuranceType && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <div className="flex">
            <InformationCircleIcon className="h-5 w-5 text-blue-400 mr-2 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-blue-700">
              Le prix final sera calculé en fonction de votre âge et de votre situation familiale.
            </p>
          </div>
        </div>
      )}
    </div>
  );
  
  // Rendu de l'étape 2 : Informations personnelles
  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Informations personnelles</h2>
        <p className="mt-1 text-sm text-gray-500">Renseignez vos coordonnées pour continuer</p>
      </div>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
            Prénom <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.personalInfo.firstName}
            onChange={handlePersonalInfoChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
            required
          />
        </div>
        
        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
            Nom <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.personalInfo.lastName}
            onChange={handlePersonalInfoChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
            required
          />
        </div>
        
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.personalInfo.email}
            onChange={handlePersonalInfoChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
            required
          />
        </div>
        
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
            Téléphone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.personalInfo.phone}
            onChange={handlePersonalInfoChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          />
        </div>
        
        <div>
          <label htmlFor="birthDate" className="block text-sm font-medium text-gray-700">
            Date de naissance <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            id="birthDate"
            name="birthDate"
            value={formData.personalInfo.birthDate}
            onChange={handlePersonalInfoChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
            required
          />
        </div>
        
        <div className="sm:col-span-2">
          <label htmlFor="address" className="block text-sm font-medium text-gray-700">
            Adresse
          </label>
          <input
            type="text"
            id="address"
            name="address"
            value={formData.personalInfo.address}
            onChange={handlePersonalInfoChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          />
        </div>
        
        <div>
          <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700">
            Code postal
          </label>
          <input
            type="text"
            id="postalCode"
            name="postalCode"
            value={formData.personalInfo.postalCode}
            onChange={handlePersonalInfoChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          />
        </div>
        
        <div>
          <label htmlFor="city" className="block text-sm font-medium text-gray-700">
            Ville
          </label>
          <input
            type="text"
            id="city"
            name="city"
            value={formData.personalInfo.city}
            onChange={handlePersonalInfoChange}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          />
        </div>
      </div>
    </div>
  );
  
  // Rendu de l'étape 3 : Situation familiale
  const renderStep3 = () => {
    const selectedInsurance = insuranceTypes.find(t => t.id === formData.insuranceType);
    
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Situation familiale</h2>
          <p className="mt-1 text-sm text-gray-500">Ces informations nous permettront de calculer votre tarif personnalisé</p>
        </div>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Situation familiale
            </label>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { value: 'single', label: 'Célibataire', icon: UserIcon },
                { value: 'couple', label: 'En couple', icon: UserGroupIcon },
                { value: 'family', label: 'Famille', icon: HomeIcon }
              ].map((item) => (
                <div 
                  key={item.value}
                  onClick={() => setFormData(prev => ({
                    ...prev,
                    familySituation: {
                      ...prev.familySituation,
                      status: item.value,
                      hasChildren: item.value === 'family' || prev.familySituation.hasChildren
                    }
                  }))}
                  className={`relative rounded-lg border-2 p-4 cursor-pointer transition-colors ${
                    formData.familySituation.status === item.value 
                      ? 'border-primary-500 bg-primary-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <item.icon className="h-6 w-6 text-gray-700 mb-2" />
                  <span className="block text-sm font-medium">{item.label}</span>
                  {formData.familySituation.status === item.value && (
                    <div className="absolute top-2 right-2">
                      <div className="h-5 w-5 rounded-full bg-primary-600 flex items-center justify-center">
                        <CheckCircleIcon className="h-3 w-3 text-white" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {(formData.familySituation.status === 'couple' || formData.familySituation.status === 'family') && (
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-md font-medium text-gray-900 mb-4">Informations sur le conjoint</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="partnerAge" className="block text-sm font-medium text-gray-700">
                    Âge du conjoint
                  </label>
                  <input
                    type="number"
                    id="partnerAge"
                    name="partnerAge"
                    value={formData.familySituation.partnerAge}
                    onChange={handleFamilySituationChange}
                    min="18"
                    max="120"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  />
                </div>
              </div>
            </div>
          )}
          
          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-md font-medium text-gray-900">Enfants à charge</h3>
              <div className="flex items-center">
                <input
                  id="hasChildren"
                  name="hasChildren"
                  type="checkbox"
                  checked={formData.familySituation.hasChildren}
                  onChange={handleFamilySituationChange}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="hasChildren" className="ml-2 block text-sm text-gray-700">
                  J'ai des enfants à charge
                </label>
              </div>
            </div>
            
            {formData.familySituation.hasChildren && (
              <div className="space-y-4">
                {Array.from({ length: formData.familySituation.childrenCount }).map((_, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700">
                        Âge de l'enfant {index + 1}
                      </label>
                      <input
                        type="number"
                        name={`childAge-${index}`}
                        value={formData.familySituation.childrenAges[index] || ''}
                        onChange={handleFamilySituationChange}
                        min="0"
                        max="25"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                        placeholder="Âge"
                      />
                    </div>
                    {index > 0 && (
                      <button
                        type="button"
                        onClick={() => removeChild(index)}
                        className="mt-6 inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-full text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                      >
                        Supprimer
                      </button>
                    )}
                  </div>
                ))}
                
                <div>
                  <button
                    type="button"
                    onClick={addChild}
                    className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  >
                    <PlusIcon className="-ml-0.5 mr-1.5 h-4 w-4" />
                    Ajouter un enfant
                  </button>
                </div>
              </div>
            )}
          </div>
          
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-md font-medium text-gray-900 mb-4">Options complémentaires</h3>
            <div className="space-y-3">
              {optionalCoverages.map((option) => (
                <div key={option.id} className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      id={option.id}
                      name={option.id}
                      type="checkbox"
                      checked={formData.options[option.id] || false}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor={option.id} className="font-medium text-gray-700">
                      {option.name} <span className="text-primary-600">+{option.price}€/mois</span>
                    </label>
                    <p className="text-gray-500">{option.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex">
              <InformationCircleIcon className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div className="ml-3">
                <h4 className="text-sm font-medium text-blue-800">Votre estimation de prix</h4>
                <div className="mt-1 text-sm text-blue-700">
                  <p>Formule {selectedInsurance?.name}: {selectedInsurance?.basePrice}€/mois</p>
                  {formData.calculation.familyDiscount > 0 && (
                    <p>Réduction familiale: -{formData.calculation.familyDiscount}%</p>
                  )}
                  {formData.calculation.optionsTotal > 0 && (
                    <p>Options: +{formData.calculation.optionsTotal}€/mois</p>
                  )}
                  <p className="font-bold mt-1">Total estimé: {formData.calculation.totalPrice}€/mois</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  // Rendu de l'étape 4 : Paiement
  const renderStep4 = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Paiement</h2>
        <p className="mt-1 text-sm text-gray-500">Renseignez vos informations de paiement</p>
      </div>
      
      <div className="bg-white shadow rounded-lg p-6">
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Récapitulatif de votre commande</h3>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-gray-600">Formule {formData.insuranceType?.charAt(0).toUpperCase() + formData.insuranceType?.slice(1)}</span>
              <span className="font-medium">{formData.calculation.basePrice}€/mois</span>
            </div>
            
            {formData.calculation.familyDiscount > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Réduction familiale ({formData.calculation.familyDiscount}%)</span>
                <span className="text-green-600 font-medium">-{formData.calculation.basePrice * (formData.calculation.familyDiscount / 100)}€</span>
              </div>
            )}
            
            {formData.calculation.optionsTotal > 0 && (
              <div className="py-2 border-b border-gray-200">
                <p className="text-gray-600 mb-2">Options :</p>
                {Object.entries(formData.options).map(([key, value]) => {
                  if (!value) return null;
                  const option = optionalCoverages.find(o => o.id === key);
                  return (
                    <div key={key} className="flex justify-between pl-4 mb-1">
                      <span className="text-sm text-gray-600">{option.name}</span>
                      <span className="text-sm font-medium">+{option.price}€/mois</span>
                    </div>
                  );
                })}
              </div>
            )}
            
            <div className="flex justify-between pt-3 font-bold text-lg">
              <span>Total mensuel</span>
              <span>{formData.calculation.totalPrice}€</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => setFormData(prev => ({
                ...prev,
                payment: { ...prev.payment, method: 'creditCard' }
              }))}
              className={`flex-1 py-2 px-4 border rounded-md text-sm font-medium ${
                formData.payment.method === 'creditCard'
                  ? 'bg-primary-50 border-primary-500 text-primary-700'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              Carte de crédit
            </button>
            <button
              type="button"
              onClick={() => setFormData(prev => ({
                ...prev,
                payment: { ...prev.payment, method: 'bankTransfer' }
              }))}
              className={`flex-1 py-2 px-4 border rounded-md text-sm font-medium ${
                formData.payment.method === 'bankTransfer'
                  ? 'bg-primary-50 border-primary-500 text-primary-700'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              Virement bancaire
            </button>
          </div>
          
          {formData.payment.method === 'creditCard' ? (
            <div className="space-y-4">
              <div>
                <label htmlFor="cardName" className="block text-sm font-medium text-gray-700">
                  Nom sur la carte <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="cardName"
                  name="payment.cardName"
                  value={formData.payment.cardName}
                  onChange={handleInputChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700">
                  Numéro de carte <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="cardNumber"
                  name="payment.cardNumber"
                  value={formData.payment.cardNumber}
                  onChange={(e) => {
                    const formatted = formatCardNumber(e.target.value);
                    setFormData(prev => ({
                      ...prev,
                      payment: {
                        ...prev.payment,
                        cardNumber: formatted
                      }
                    }));
                  }}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="expiry" className="block text-sm font-medium text-gray-700">
                    Date d'expiration <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="expiry"
                    name="payment.expiry"
                    value={formData.payment.expiry}
                    onChange={(e) => {
                      const formatted = formatExpiry(e.target.value);
                      setFormData(prev => ({
                        ...prev,
                        payment: {
                          ...prev.payment,
                          expiry: formatted
                        }
                      }));
                    }}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                    placeholder="MM/AA"
                    maxLength="5"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="cvv" className="block text-sm font-medium text-gray-700">
                    CVV <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="cvv"
                    name="payment.cvv"
                    value={formData.payment.cvv}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                    placeholder="123"
                    maxLength="4"
                    required
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <InformationCircleIcon className="h-5 w-5 text-yellow-400" aria-hidden="true" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-yellow-700">
                    Vous recevrez les coordonnées bancaires pour effectuer le virement après validation de votre commande.
                    Votre contrat ne sera actif qu'après réception du paiement.
                  </p>
                </div>
              </div>
            </div>
          )}
          
          <div className="mt-6">
            <div className="flex items-center">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                required
              />
              <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                J'accepte les <a href="/conditions-generales" className="text-primary-600 hover:text-primary-500">conditions générales</a> et la 
                <a href="/politique-confidentialite" className="text-primary-600 hover:text-primary-500"> politique de confidentialité</a>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  
  // Rendu de la confirmation de commande
  const renderConfirmation = () => (
    <div className="text-center py-16">
      <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
        <CheckCircleIcon className="h-8 w-8 text-green-600" aria-hidden="true" />
      </div>
      <h2 className="mt-3 text-2xl font-bold text-gray-900">Paiement réussi !</h2>
      <p className="mt-2 text-gray-600">
        Votre contrat d'assurance a été souscrit avec succès. Un email de confirmation vous a été envoyé.
      </p>
      <div className="mt-8">
        <button
          type="button"
          onClick={() => navigate('/patient/assurance')}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          Retour à mon espace
        </button>
      </div>
    </div>
  );

  // Rendu du chargement
  if (isProcessing) {
    return (
      <div className="text-center py-16">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500 mx-auto"></div>
        <p className="mt-4 text-gray-600">Traitement de votre paiement en cours...</p>
      </div>
    );
  }
  
  // Rendu de la barre de progression
  const renderProgressSteps = () => {
    const steps = [
      { id: 1, name: 'Formule', status: step > 1 ? 'complete' : step === 1 ? 'current' : 'upcoming' },
      { id: 2, name: 'Informations', status: step > 2 ? 'complete' : step === 2 ? 'current' : 'upcoming' },
      { id: 3, name: 'Situation', status: step > 3 ? 'complete' : step === 3 ? 'current' : 'upcoming' },
      { id: 4, name: 'Paiement', status: step > 4 ? 'complete' : step === 4 ? 'current' : 'upcoming' },
    ];

    return (
      <nav aria-label="Progress" className="mb-8">
        <ol className="flex items-center">
          {steps.map((stepItem, stepIdx) => (
            <li key={stepItem.name} className={`${stepIdx !== steps.length - 1 ? 'flex-1' : ''} relative`}>
              {stepItem.status === 'complete' ? (
                <>
                  <div className="flex items-center">
                    <span className="h-9 flex items-center">
                      <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-primary-600">
                        <CheckCircleIcon className="h-5 w-5 text-white" aria-hidden="true" />
                      </span>
                    </span>
                    <span className="ml-4 text-sm font-medium text-gray-900">{stepItem.name}</span>
                  </div>
                </>
              ) : stepItem.status === 'current' ? (
                <div className="flex items-center">
                  <span className="h-9 flex items-center">
                    <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary-600 bg-white">
                      <span className="h-2.5 w-2.5 rounded-full bg-primary-600" />
                    </span>
                  </span>
                  <span className="ml-4 text-sm font-medium text-primary-600">{stepItem.name}</span>
                </div>
              ) : (
                <div className="flex items-center">
                  <span className="h-9 flex items-center">
                    <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-300 bg-white group-hover:border-gray-400">
                      <span className="h-2.5 w-2.5 rounded-full bg-transparent group-hover:bg-gray-300" />
                    </span>
                  </span>
                  <span className="ml-4 text-sm font-medium text-gray-500">{stepItem.name}</span>
                </div>
              )}
              
              {stepIdx !== steps.length - 1 && (
                <div className="absolute top-4 right-0 h-0.5 w-full -translate-y-1/2 transform bg-gray-200" aria-hidden="true">
                  <div 
                    className={`h-full ${
                      step > stepItem.id ? 'w-full bg-primary-600' : 'w-0 bg-gray-200'
                    } transition-all duration-300`}
                  />
                </div>
              )}
            </li>
          ))}
        </ol>
      </nav>
    );
  };

  // Rendu principal
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <button
            onClick={goBack}
            className="inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-500"
          >
            <ArrowLeftIcon className="mr-1 h-5 w-5" />
            Retour
          </button>
          <h1 className="mt-2 text-2xl font-bold text-gray-900">Souscription à une assurance santé</h1>
        </div>
        
        {renderProgressSteps()}
        
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="p-6">
            {isSuccess ? (
              renderConfirmation()
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Étape 1 : Choix de la formule */}
                {step === 1 && renderStep1()}
                
                {/* Étape 2 : Informations personnelles */}
                {step === 2 && renderStep2()}
                
                {/* Étape 3 : Situation familiale */}
                {step === 3 && renderStep3()}
                
                {/* Étape 4 : Paiement */}
                {step === 4 && renderStep4()}
                
                <div className="flex justify-between pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={goBack}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  >
                    {step === 1 ? 'Annuler' : 'Précédent'}
                  </button>
                  
                  <button
                    type="submit"
                    disabled={!canProceed()}
                    className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${
                      canProceed()
                        ? 'bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500'
                        : 'bg-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {step === 4 ? 'Payer maintenant' : 'Continuer'}
                    {step < 4 && <ArrowRightIcon className="ml-1 h-4 w-4" />}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
        
        {/* Pied de page avec mentions légales */}
        <div className="mt-8 text-center text-xs text-gray-500">
          <p>En continuant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.</p>
          <p className="mt-1">© {new Date().getFullYear()} MonAssurance. Tous droits réservés.</p>
        </div>
      </div>
    </div>
  );
};

export default InsurancePayment;
