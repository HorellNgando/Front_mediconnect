import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaUserMd, 
  FaCalendarAlt, 
  FaClinicMedical, 
  FaShieldAlt, 
  FaArrowRight,
  FaStar,
  FaCheckCircle,
  FaPlay,
  FaClock,
  FaHeadset,
  FaShieldVirus
} from 'react-icons/fa';
import { 
  MdHealthAndSafety, 
  MdAccessTimeFilled,
  MdSecurity,
  MdVerified
} from 'react-icons/md';
import Button from '../../components/common/Button';

// Composant amélioré avec animations et accessibilité
const ServiceCard = ({ icon, title, description, link, linkText, delay }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Élément décoratif */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-primary-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
      
      <div className="p-8 relative">
        {/* Icône avec animation */}
        <div className="relative mb-6">
          <div className={`flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 text-primary-600 transition-all duration-500 ${isHovered ? 'scale-110 rotate-3' : ''}`}>
            <div className="text-2xl">
              {icon}
            </div>
          </div>
          <div className="absolute -top-2 -right-2 h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
            <FaCheckCircle className="h-4 w-4 text-primary-600" />
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-700 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          {description}
        </p>
        
        <Link 
          to={link} 
          className="inline-flex items-center text-primary-600 hover:text-primary-800 font-semibold group/link"
          aria-label={`Accéder à ${title}`}
        >
          <span className="relative overflow-hidden">
            <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1">
              {linkText}
            </span>
            <span className="absolute inset-y-0 left-0 w-full border-b-2 border-primary-600 transform -translate-x-full group-hover/link:translate-x-0 transition-transform duration-300"></span>
          </span>
          <FaArrowRight className={`ml-2 transition-all duration-300 ${isHovered ? 'translate-x-2' : ''}`} />
        </Link>
      </div>
    </div>
  );
};

// Composant d'étape amélioré avec animations
const Step = ({ number, title, description, delay }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className={`flex transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
      <div className="flex flex-col items-center mr-6">
        <div className="relative">
          <div className="flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-white font-bold text-lg shadow-lg">
            {number}
          </div>
          <div className="absolute -inset-2 border-2 border-primary-200 rounded-full animate-ping opacity-0"></div>
        </div>
        <div className="w-1 h-full bg-gradient-to-b from-primary-300 to-transparent mt-2"></div>
      </div>
      <div className="pb-12">
        <h4 className="font-bold text-gray-900 text-lg mb-2">{title}</h4>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

// Témoignage amélioré avec rating
const TestimonialCard = ({ name, role, content, avatar, rating, delay }) => {
  return (
    <div 
      className="relative bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Élément décoratif */}
      <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4">
        <div className="h-16 w-16 bg-primary-50 rounded-full opacity-50"></div>
      </div>
      
      {/* Évaluation par étoiles */}
      <div className="flex mb-4">
        {[...Array(5)].map((_, i) => (
          <FaStar 
            key={i} 
            className={`h-5 w-5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
          />
        ))}
      </div>
      
      <p className="text-gray-700 text-lg italic mb-8 relative">
        <span className="absolute -top-4 -left-2 text-4xl text-primary-200">"</span>
        {content}
      </p>
      
      <div className="flex items-center">
        <div className="relative">
          <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-xl shadow-lg">
            {name.charAt(0)}
          </div>
          <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-green-400 rounded-full border-2 border-white flex items-center justify-center">
            <MdVerified className="h-3 w-3 text-white" />
          </div>
        </div>
        <div className="ml-4">
          <h5 className="font-bold text-gray-900">{name}</h5>
          <p className="text-sm text-gray-500">{role}</p>
        </div>
      </div>
    </div>
  );
};

// Nouveau composant pour les statistiques
const StatCard = ({ icon, value, label, delay }) => (
  <div 
    className="text-center p-6 transition-all duration-500 hover:scale-105"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="inline-flex items-center justify-center h-20 w-20 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 text-primary-600 mb-4">
      {icon}
    </div>
    <div className="text-4xl font-bold text-gray-900 mb-2">{value}</div>
    <p className="text-gray-600 font-medium">{label}</p>
  </div>
);

const Home = () => {
  const [isHeroLoaded, setIsHeroLoaded] = useState(false);

  useEffect(() => {
    setIsHeroLoaded(true);
  }, []);

  // Données améliorées des services
  const services = [
    {
      icon: <FaUserMd />,
      title: 'Consultation vidéo',
      description: 'Consultez un médecin certifié depuis votre domicile, disponible 24h/24 et 7j/7.',
      link: '/services/consultation-en-ligne',
      linkText: 'Prendre RDV',
      delay: 100
    },
    {
      icon: <FaCalendarAlt />,
      title: 'RDV en cabinet',
      description: 'Trouvez et réservez avec des professionnels de santé qualifiés près de chez vous.',
      link: '/trouver-un-medecin',
      linkText: 'Trouver un médecin',
      delay: 200
    },
    {
      icon: <MdHealthAndSafety />,
      title: 'Médecine préventive',
      description: 'Bilans santé personnalisés pour une prévention optimale de votre capital santé.',
      link: '/services/bilans-sante',
      linkText: 'En savoir plus',
      delay: 300
    },
    {
      icon: <FaShieldVirus />,
      title: 'Assurance santé',
      description: 'Solutions d\'assurance adaptées à vos besoins avec des garanties complètes.',
      link: '/assurances',
      linkText: 'Découvrir nos offres',
      delay: 400
    },
  ];

  // Étapes améliorées
  const steps = [
    {
      number: 1,
      title: 'Inscription simple',
      description: 'Créez votre compte sécurisé en moins de 2 minutes avec vérification instantanée.',
      delay: 300
    },
    {
      number: 2,
      title: 'Choix du professionnel',
      description: 'Parcourez notre réseau de médecins certifiés et lisez leurs avis patients.',
      delay: 500
    },
    {
      number: 3,
      title: 'Réservation flexible',
      description: 'Réservez un créneau adapté à votre emploi du temps en quelques clics.',
      delay: 700
    },
    {
      number: 4,
      title: 'Consultation HD',
      description: 'Discutez en vidéo haute définition avec votre médecin depuis n\'importe où.',
      delay: 900
    },
  ];

  // Témoignages améliorés
  const testimonials = [
    {
      name: 'Marie Dubois',
      role: 'Patient régulier',
      content: 'Un service exceptionnel ! La qualité des consultations en ligne rivalise avec les rendez-vous en cabinet. Je recommande vivement.',
      rating: 5,
      delay: 100
    },
    {
      name: 'Dr. Jean Martin',
      role: 'Médecin partenaire',
      content: 'Cette plateforme a révolutionné ma pratique. Je peux maintenant offrir un suivi continu à mes patients, même à distance.',
      rating: 5,
      delay: 200
    },
    {
      name: 'Sophie Laurent',
      role: 'Mère de famille',
      content: 'Incontournable pour les urgences pédiatriques ! Rapide, efficace et rassurant. Les médecins sont très à l\'écoute.',
      rating: 5,
      delay: 300
    },
  ];

  // Statistiques
  const stats = [
    {
      icon: <FaUserMd className="h-8 w-8" />,
      value: '500+',
      label: 'Médecins certifiés',
      delay: 100
    },
    {
      icon: <FaClock className="h-8 w-8" />,
      value: '15 min',
      label: 'Délai moyen de réponse',
      delay: 200
    },
    {
      icon: <MdSecurity className="h-8 w-8" />,
      value: '100%',
      label: 'Consultations sécurisées',
      delay: 300
    },
    {
      icon: <FaHeadset className="h-8 w-8" />,
      value: '24/7',
      label: 'Support disponible',
      delay: 400
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section améliorée */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '30px'
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div className={`lg:pr-12 transition-all duration-1000 ${isHeroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm mb-6">
                <span className="flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative h-2 w-2 rounded-full bg-green-500"></span>
                </span>
                <span className="text-sm font-medium">Service disponible 24h/24</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
                Votre santé,
                <span className="block text-primary-200">simplifiée.</span>
              </h1>
              
              <p className="text-xl text-primary-100 mb-8 leading-relaxed">
                Accédez à des soins médicaux de qualité depuis chez vous. 
                Notre réseau de professionnels certifiés est à votre écoute, 
                où que vous soyez, quand vous en avez besoin.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link to="/inscription" className="inline-flex">
                  <Button 
                    size="lg"
                    className="rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <span className="flex items-center">
                      Commencer gratuitement
                      <FaArrowRight className="ml-2" />
                    </span>
                  </Button>
                </Link>
                <Link to="/demo" className="inline-flex">
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="rounded-xl border-2 border-white/30 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white"
                  >
                    <span className="flex items-center">
                      <FaPlay className="mr-2" />
                      Voir la démo
                    </span>
                  </Button>
                </Link>
              </div>
              
              <div className="flex items-center text-sm text-primary-200">
                <MdVerified className="h-5 w-5 mr-2" />
                <span>Certifié ANSM • Données 100% chiffrées • Sans engagement</span>
              </div>
            </div>
            
            <div className={`mt-12 lg:mt-0 transition-all duration-1000 ${isHeroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="relative">
                {/* Carte flottante */}
                <div className="absolute -top-6 -left-6 bg-white rounded-2xl shadow-2xl p-6 w-64 z-10 animate-float">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                        <FaUserMd className="h-7 w-7 text-white" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="font-bold text-gray-900">Disponible maintenant</h3>
                      <p className="text-sm text-green-600 font-medium">15 médecins en ligne</p>
                    </div>
                  </div>
                </div>
                
                {/* Image principale */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <div className="aspect-w-16 aspect-h-12">
                    <img
                      className="object-cover w-full h-full"
                      src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                      alt="Consultation médicale en ligne moderne"
                      loading="eager"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/20 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-12 text-gray-50" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 52C120 44 240 28 360 24C480 20 600 28 720 36C840 44 960 52 1080 52C1200 52 1320 44 1380 40L1440 36V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V60Z" fill="currentColor"/>
          </svg>
        </div>
      </section>

      {/* Section Statistiques */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <StatCard key={index} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* Section Services */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 font-medium mb-4">
              Nos services
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Des solutions adaptées à vos besoins
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez notre gamme complète de services médicaux conçus pour votre confort et votre bien-être.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Section Processus améliorée */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 font-medium mb-4">
              Simple et rapide
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comment ça fonctionne ?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Quatre étapes simples pour accéder à des soins de qualité.
            </p>
          </div>

          <div className="relative">
            {/* Ligne de connexion décorative pour desktop */}
            <div className="hidden lg:block absolute top-0 left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary-300 via-primary-400 to-transparent"></div>
            
            <div className="space-y-0 lg:space-y-8">
              <div className="lg:grid lg:grid-cols-2 lg:gap-16">
                {steps.slice(0, 2).map((step, index) => (
                  <div key={index} className={index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8 lg:mt-16'}>
                    <Step {...step} />
                  </div>
                ))}
              </div>
              <div className="lg:grid lg:grid-cols-2 lg:gap-16">
                {steps.slice(2).map((step, index) => (
                  <div key={index} className={index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8 lg:mt-16'}>
                    <Step {...step} delay={step.delay} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link to="/inscription">
              <Button 
                size="lg" 
                className="rounded-xl shadow-lg hover:shadow-xl"
              >
                <span className="flex items-center">
                  Commencer votre parcours santé
                  <FaArrowRight className="ml-2" />
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Section Témoignages */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-yellow-100 text-yellow-700 font-medium mb-4">
              <FaStar className="mr-2" />
              Avis vérifiés
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ils nous font confiance
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Découvrez les expériences de nos patients et partenaires.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section améliorée */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800"></div>
        
        {/* Pattern background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, rgba(255,255,255,0.2) 2%, transparent 0%), radial-gradient(circle at 75px 75px, rgba(255,255,255,0.2) 2%, transparent 0%)`,
            backgroundSize: '100px 100px'
          }}></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-white/10 backdrop-blur-sm mb-8">
            <MdVerified className="h-10 w-10 text-white" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Prêt à prendre soin de vous ?
          </h2>
          
          <p className="text-xl text-primary-200 mb-10 max-w-2xl mx-auto">
            Rejoignez des milliers de patients qui font confiance à notre plateforme pour leur santé.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/inscription" className="inline-flex">
              <Button 
                size="xl"
                className="rounded-xl bg-white text-primary-700 hover:bg-gray-50 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300"
              >
                <span className="flex items-center text-lg">
                  Commencer gratuitement
                  <FaArrowRight className="ml-3" />
                </span>
              </Button>
            </Link>
            
            <Link to="/contact" className="inline-flex">
              <Button 
                variant="outline"
                size="xl"
                className="rounded-xl border-2 border-white/30 bg-transparent hover:bg-white/10 text-white backdrop-blur-sm"
              >
                <span className="flex items-center text-lg">
                  <FaHeadset className="mr-3" />
                  Parler à un conseiller
                </span>
              </Button>
            </Link>
          </div>
          
          <p className="mt-8 text-sm text-primary-300">
            Aucune carte bancaire requise • Essai gratuit de 30 jours • Annulation à tout moment
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;