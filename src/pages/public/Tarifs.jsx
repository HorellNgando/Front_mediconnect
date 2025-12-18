import React, { useState } from 'react';
import { FaCheck, FaTimes, FaCrown, FaUsers, FaStar } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/common/Button'; // Utilisation du composant Button fourni

const Tarifs = () => {
  const [billingPeriod, setBillingPeriod] = useState('monthly'); // 'monthly' ou 'yearly'
  const [hoveredPlan, setHoveredPlan] = useState(null);

  const plans = [
    {
      id: 1,
      name: 'Basique',
      icon: <FaStar className="w-6 h-6" />,
      monthlyPrice: '9.99',
      yearlyPrice: '99.99',
      period: '/mois',
      yearlyPeriod: '/an',
      description: 'Parfait pour les besoins courants',
      features: [
        { name: 'Consultation en ligne illimitée', included: true },
        { name: 'Accès 24/7 aux médecins', included: true },
        { name: 'Médecin généraliste', included: true },
        { name: 'Spécialistes (3 consultations/mois)', included: false },
        { name: 'Ordonnances électroniques', included: true },
        { name: 'Suivi médical personnalisé', included: false },
        { name: 'Historique médical sécurisé', included: false }
      ],
      popular: false,
      color: 'blue'
    },
    {
      id: 2,
      name: 'Premium',
      icon: <FaCrown className="w-6 h-6" />,
      monthlyPrice: '19.99',
      yearlyPrice: '199.99',
      period: '/mois',
      yearlyPeriod: '/an',
      description: 'Idéal pour une couverture complète',
      features: [
        { name: 'Consultation en ligne illimitée', included: true },
        { name: 'Accès 24/7 aux médecins', included: true },
        { name: 'Médecin généraliste', included: true },
        { name: 'Spécialistes illimités', included: true },
        { name: 'Ordonnances électroniques', included: true },
        { name: 'Suivi médical personnalisé', included: true },
        { name: 'Historique médical sécurisé', included: true },
        { name: 'Téléconsultation vidéo HD', included: true }
      ],
      popular: true,
      color: 'primary'
    },
    {
      id: 3,
      name: 'Famille',
      icon: <FaUsers className="w-6 h-6" />,
      monthlyPrice: '29.99',
      yearlyPrice: '299.99',
      period: '/mois',
      yearlyPeriod: '/an',
      description: 'Pour toute la famille',
      features: [
        { name: 'Consultation en ligne illimitée', included: true },
        { name: 'Accès 24/7 aux médecins', included: true },
        { name: 'Médecin généraliste', included: true },
        { name: 'Spécialistes illimités', included: true },
        { name: 'Ordonnances électroniques', included: true },
        { name: 'Suivi médical personnalisé', included: true },
        { name: 'Historique médical sécurisé', included: true },
        { name: 'Jusqu\'à 5 membres inclus', included: true },
        { name: 'Profils médicaux individuels', included: true }
      ],
      popular: false,
      color: 'green'
    }
  ];

  const getPrice = (plan) => {
    return billingPeriod === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
  };

  const getPeriod = (plan) => {
    return billingPeriod === 'yearly' ? plan.yearlyPeriod : plan.period;
  };

  const calculateSavings = (monthlyPrice, yearlyPrice) => {
    const monthly = parseFloat(monthlyPrice);
    const yearly = parseFloat(yearlyPrice);
    const monthlyTotal = monthly * 12;
    const savings = ((monthlyTotal - yearly) / monthlyTotal) * 100;
    return Math.round(savings);
  };

  return (
    <div className="relative bg-gradient-to-b from-gray-50 to-white py-16 md:py-24 overflow-hidden">
      {/* Éléments décoratifs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold tracking-wide uppercase mb-4">
            Tarifs Transparents
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            <span className="block">Choisissez Votre</span>
            <span className="block text-primary-600">Formule Santé</span>
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Accédez à des soins de qualité avec des formules adaptées à vos besoins.
            <span className="block text-sm text-gray-500 mt-2">
              Pas d'engagement • Annulation à tout moment • Support 24/7
            </span>
          </p>
        </motion.div>

        {/* Sélecteur de période de facturation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-12 flex flex-col items-center"
        >
          <div className="flex items-center space-x-4">
            <span className={`text-lg font-medium ${billingPeriod === 'monthly' ? 'text-gray-900' : 'text-gray-500'}`}>
              Mensuel
            </span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
              className="relative inline-flex h-7 w-14 items-center rounded-full bg-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              aria-label={`Basculer vers facturation ${billingPeriod === 'monthly' ? 'annuelle' : 'mensuelle'}`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                  billingPeriod === 'yearly' ? 'translate-x-8' : 'translate-x-1'
                }`}
              />
            </button>
            <div className="flex items-center">
              <span className={`text-lg font-medium ${billingPeriod === 'yearly' ? 'text-gray-900' : 'text-gray-500'}`}>
                Annuel
              </span>
              {billingPeriod === 'yearly' && (
                <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs font-bold rounded-full">
                  Économisez jusqu'à 20%
                </span>
              )}
            </div>
          </div>
        </motion.div>

        {/* Grille des offres */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-16 lg:mt-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6">
            <AnimatePresence>
              {plans.map((plan, index) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  onMouseEnter={() => setHoveredPlan(plan.id)}
                  onMouseLeave={() => setHoveredPlan(null)}
                  className={`relative group ${
                    plan.popular ? 'lg:-mt-4 lg:mb-4' : ''
                  }`}
                >
                  {/* Carte */}
                  <div
                    className={`h-full rounded-3xl p-8 transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-br from-primary-50 to-white border-2 border-primary-300 shadow-2xl'
                        : 'bg-white border border-gray-200 shadow-lg'
                    } ${hoveredPlan === plan.id ? 'shadow-xl ring-2 ring-primary-200' : ''}`}
                  >
                    {/* Badge populaire */}
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <div className="flex items-center px-6 py-2 bg-gradient-to-r from-primary-600 to-primary-500 rounded-full shadow-lg">
                          <FaCrown className="w-4 h-4 text-yellow-300 mr-2" />
                          <span className="text-white font-bold text-sm tracking-wide">
                            Le Plus Populaire
                          </span>
                        </div>
                      </div>
                    )}

                    {/* En-tête */}
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <div className="flex items-center mb-2">
                          <div className={`p-3 rounded-xl ${
                            plan.color === 'primary' ? 'bg-primary-100 text-primary-600' :
                            plan.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                            'bg-green-100 text-green-600'
                          }`}>
                            {plan.icon}
                          </div>
                          <h3 className="ml-4 text-2xl font-bold text-gray-900">
                            {plan.name}
                          </h3>
                        </div>
                        <p className="text-gray-600 mt-2 leading-relaxed">
                          {plan.description}
                        </p>
                      </div>
                    </div>

                    {/* Prix */}
                    <div className="mb-8">
                      <div className="flex items-baseline">
                        <span className="text-5xl font-extrabold text-gray-900">
                          {getPrice(plan)}€
                        </span>
                        <span className="ml-2 text-xl font-semibold text-gray-600">
                          {getPeriod(plan)}
                        </span>
                      </div>
                      {billingPeriod === 'yearly' && (
                        <div className="mt-2">
                          <p className="text-sm text-green-600 font-semibold">
                            Économisez {calculateSavings(plan.monthlyPrice, plan.yearlyPrice)}%
                            <span className="text-gray-500 ml-1 font-normal">
                              par rapport au mensuel
                            </span>
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Soit {(parseFloat(plan.yearlyPrice) / 12).toFixed(2)}€/mois
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Liste des fonctionnalités */}
                    <ul className="space-y-4 mb-8">
                      {plan.features.map((feature, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * idx }}
                          className="flex items-start"
                        >
                          {feature.included ? (
                            <FaCheck className={`flex-shrink-0 mt-1 ${
                              plan.popular ? 'text-primary-500' : 'text-green-500'
                            }`} />
                          ) : (
                            <FaTimes className="flex-shrink-0 mt-1 text-gray-300" />
                          )}
                          <span className={`ml-3 ${
                            feature.included 
                              ? plan.popular 
                                ? 'text-gray-800 font-medium' 
                                : 'text-gray-700'
                              : 'text-gray-400 line-through'
                          }`}>
                            {feature.name}
                          </span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Bouton d'action */}
                    <div className="mt-auto pt-6 border-t border-gray-100">
                      <Button
                        variant={plan.popular ? 'primary' : 'outline'}
                        size="lg"
                        fullWidth
                        className={`${plan.popular ? 'shadow-md hover:shadow-lg' : ''}`}
                        onClick={() => console.log(`Sélectionné: ${plan.name}`)}
                      >
                        <span className="flex items-center justify-center">
                          Choisir {plan.name}
                          <svg 
                            className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </span>
                      </Button>
                      <p className="mt-3 text-center text-xs text-gray-500">
                        Sans engagement • 30 jours satisfait ou remboursé
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Note de bas de page */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 pt-8 border-t border-gray-200"
        >
          <div className="text-center">
            <p className="text-gray-600">
              <span className="font-semibold">Toutes nos formules incluent :</span>
              <span className="block text-sm text-gray-500 mt-2">
                ✓ Consultation sécurisée &amp; confidentielle • ✓ Certifié RGPD • ✓ Assistance technique 24/7
              </span>
            </p>
            <p className="mt-4 text-sm text-gray-500">
              Des questions sur nos offres ?{' '}
              <a href="#" className="text-primary-600 font-semibold hover:text-primary-700 underline">
                Contactez notre équipe
              </a>
            </p>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};

export default Tarifs;