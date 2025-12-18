import React, { useEffect, useRef } from 'react';
import { 
  FaUsers, 
  FaChartLine, 
  FaHandHoldingHeart, 
  FaStethoscope,
  FaHeartbeat,
  FaShieldAlt,
  FaCalendarCheck,
  FaStar,
  FaQuoteLeft,
  FaArrowRight
} from 'react-icons/fa';
import { motion, useInView, useAnimation } from 'framer-motion';
import Button from '../../components/common/Button';

const APropos = () => {
  const statsRef = useRef(null);
  const isStatsInView = useInView(statsRef, { once: true, amount: 0.3 });
  const controls = useAnimation();

  useEffect(() => {
    if (isStatsInView) {
      controls.start("visible");
    }
  }, [controls, isStatsInView]);

  const stats = [
    { 
      id: 1, 
      name: 'Patients satisfaits', 
      value: '10,000+', 
      icon: FaUsers,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50'
    },
    { 
      id: 2, 
      name: 'Médecins qualifiés', 
      value: '200+', 
      icon: FaStethoscope,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-50'
    },
    { 
      id: 3, 
      name: 'Années d\'expérience', 
      value: '5+', 
      icon: FaChartLine,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50'
    },
    { 
      id: 4, 
      name: 'Disponibilité 24/7', 
      value: 'Toujours', 
      icon: FaHandHoldingHeart,
      color: 'text-rose-500',
      bgColor: 'bg-rose-50'
    }
  ];

  const valeurs = [
    {
      title: 'Excellence Médicale',
      description: 'Des professionnels de santé triés sur le volet avec vérification rigoureuse des qualifications.',
      icon: FaHeartbeat,
      color: 'text-red-500'
    },
    {
      title: 'Confidentialité Totale',
      description: 'Vos données de santé sont protégées avec un chiffrement de niveau bancaire.',
      icon: FaShieldAlt,
      color: 'text-blue-500'
    },
    {
      title: 'Accessibilité',
      description: 'Des consultations accessibles à tous, partout en France, sans délai d\'attente.',
      icon: FaCalendarCheck,
      color: 'text-emerald-500'
    },
    {
      title: 'Satisfaction Patient',
      description: '98% de nos patients recommandent notre plateforme à leurs proches.',
      icon: FaStar,
      color: 'text-amber-500'
    }
  ];

  const team = [
    {
      name: 'Dr. Jean Dupont',
      role: 'Médecin généraliste',
      imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
      bio: 'Spécialisé en médecine générale avec plus de 15 ans d\'expérience. Passionné par la médecine préventive.',
      specialties: ['Médecine générale', 'Prévention', 'Nutrition'],
      rating: 4.9
    },
    {
      name: 'Dr. Marie Martin',
      role: 'Pédiatre',
      imageUrl: 'https://images.unsplash.com/photo-1594824489292-2f22b42b6d95?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
      bio: 'Passionnée par la santé des enfants et des adolescents. Approche douce et rassurante.',
      specialties: ['Pédiatrie', 'Vaccination', 'Développement'],
      rating: 4.8
    },
    {
      name: 'Dr. Pierre Durand',
      role: 'Cardiologue',
      imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
      bio: 'Expert en santé cardiovasculaire et prévention. Ancien interne des Hôpitaux de Paris.',
      specialties: ['Cardiologie', 'Prévention', 'Réadaptation'],
      rating: 4.9
    }
  ];

  const testimonials = [
    {
      name: 'Sophie L.',
      role: 'Patient régulière',
      content: 'Une révolution dans l\'accès aux soins. Rapide, efficace et des médecins à l\'écoute.',
      rating: 5
    },
    {
      name: 'Marc T.',
      role: 'Patient depuis 2 ans',
      content: 'La qualité des consultations est exceptionnelle. Je recommande à toute ma famille.',
      rating: 5
    },
    {
      name: 'Isabelle R.',
      role: 'Mère de famille',
      content: 'Parfait pour les urgences pédiatriques en pleine nuit. Une équipe disponible et compétente.',
      rating: 4
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section avec gradient moderne */}
      <div className="relative bg-gradient-to-br from-white via-blue-50 to-emerald-50 overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center lg:text-left lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-2 animate-pulse"></span>
                Plateforme certifiée HAS
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <span className="block">Redéfinir</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">
                  les soins de santé
                </span>
                <span className="block">numériques</span>
              </h1>
              
              <p className="mt-6 text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl">
                Nous innovons dans l'accès aux soins avec une plateforme médicale 
                <span className="font-semibold text-blue-600"> certifiée, sécurisée </span>
                et centrée sur le patient. Notre mission : des soins de qualité accessibles à tous.
              </p>
              
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Button 
                  variant="primary" 
                  size="lg"
                  className="group"
                >
                  Prendre rendez-vous
                  <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                >
                  Découvrir notre équipe
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-12 lg:mt-0"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-2xl blur-xl opacity-20"></div>
                <div className="relative bg-white rounded-xl shadow-2xl p-8">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FaUsers className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Communauté grandissante</h3>
                        <p className="text-sm text-gray-500">Rejoignez des milliers de patients satisfaits</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-blue-50 rounded-lg p-4">
                        <div className="text-2xl font-bold text-blue-600">15min</div>
                        <div className="text-sm text-gray-600">Délai moyen de réponse</div>
                      </div>
                      <div className="bg-emerald-50 rounded-lg p-4">
                        <div className="text-2xl font-bold text-emerald-600">98%</div>
                        <div className="text-sm text-gray-600">Taux de satisfaction</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats Section avec animations */}
      <div ref={statsRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={controls}
            variants={{
              visible: { opacity: 1, y: 0 },
              hidden: { opacity: 0, y: 20 }
            }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Notre impact en chiffres
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Des résultats concrets qui démontrent notre engagement envers l'excellence médicale
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 30 }}
                animate={controls}
                variants={{
                  visible: { 
                    opacity: 1, 
                    y: 0,
                    transition: { delay: index * 0.1 }
                  }
                }}
                whileHover={{ y: -5 }}
                className="relative group"
              >
                <div className={`${stat.bgColor} rounded-2xl p-8 text-center transition-all duration-300 group-hover:shadow-xl`}>
                  <div className={`inline-flex items-center justify-center w-16 h-16 ${stat.bgColor} ${stat.color} rounded-full mb-6`}>
                    <stat.icon className="w-8 h-8" />
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.name}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Valeurs Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nos valeurs fondamentales
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Les principes qui guident chaque aspect de notre plateforme
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {valeurs.map((valeur, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 ${valeur.color} bg-opacity-10 rounded-lg mb-4`}>
                  <valeur.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{valeur.title}</h3>
                <p className="text-gray-600">{valeur.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section améliorée */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Notre équipe d'experts
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Des professionnels de santé passionnés et expérimentés à votre service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="p-8">
                  <div className="flex items-center space-x-6">
                    <img
                      className="w-20 h-20 rounded-full ring-4 ring-blue-50"
                      src={person.imageUrl}
                      alt={person.name}
                    />
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{person.name}</h3>
                      <p className="text-blue-600 font-medium">{person.role}</p>
                      <div className="flex items-center mt-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar 
                            key={i} 
                            className={`w-4 h-4 ${i < Math.floor(person.rating) ? 'text-amber-400' : 'text-gray-300'}`}
                          />
                        ))}
                        <span className="ml-2 text-sm text-gray-600">{person.rating}/5</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="mt-6 text-gray-600">{person.bio}</p>
                  
                  <div className="mt-6">
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      Spécialités
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {person.specialties.map((specialty) => (
                        <span
                          key={specialty}
                          className="px-3 py-1 bg-blue-50 text-blue-600 text-sm rounded-full"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="px-8 py-4 bg-gray-50 border-t border-gray-100">
                  <Button variant="ghost" size="sm" fullWidth>
                    Voir le profil complet
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Témoignages Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ils nous font confiance
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Découvrez les retours de nos patients satisfaits
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-8 border border-gray-200 hover:border-blue-200 transition-colors duration-300"
              >
                <div className="flex items-center mb-6">
                  <FaQuoteLeft className="w-8 h-8 text-blue-100" />
                  <div className="flex items-center ml-4">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={`w-5 h-5 ${i < testimonial.rating ? 'text-amber-400' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                </div>
                
                <p className="text-gray-700 text-lg italic mb-6">"{testimonial.content}"</p>
                
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-r from-blue-600 to-emerald-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Prêt à prendre soin de votre santé ?
            </h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              Rejoignez notre communauté et bénéficiez de soins médicaux de qualité, 
              accessibles depuis chez vous.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="secondary" 
                size="lg"
                className="bg-white text-blue-600 hover:bg-gray-100"
              >
                Commencer maintenant
              </Button>
              <Button 
                variant="ghost" 
                size="lg"
                className="text-white border-white hover:bg-white/10"
              >
                Nous contacter
              </Button>
            </div>
            
            <p className="mt-8 text-sm text-blue-100">
              Premier rendez-vous offert • Sans engagement • Confidentialité garantie
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default APropos;