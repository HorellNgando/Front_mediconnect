import React, { useState, useEffect, useRef } from 'react';
import { 
  FaUserMd, 
  FaCalendarAlt, 
  FaClinicMedical, 
  FaMobileAlt, 
  FaShieldAlt,
  FaArrowRight,
  FaHeartbeat,
  FaChevronRight,
  FaCheckCircle
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import Button from '../../components/common/Button';

const Services = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [activeService, setActiveService] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0.5]);

  const services = [
    {
      id: 'consultation',
      icon: <FaUserMd />,
      title: "Consultation en ligne",
      description: "Consultez un médecin en vidéo où que vous soyez, 24h/24 et 7j/7.",
      link: "/consultation",
      gradient: "from-blue-500 via-cyan-500 to-blue-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
      iconBg: "bg-blue-100",
      features: ["Visio instantanée", "Prescription numérique", "Suivi continu", "Médecins certifiés"],
      stats: "98% de satisfaction",
      delay: 0
    },
    {
      id: 'rdv',
      icon: <FaCalendarAlt />,
      title: "Prise de rendez-vous",
      description: "Prenez rendez-vous facilement avec un professionnel de santé près de chez vous.",
      link: "/rendez-vous",
      gradient: "from-emerald-500 via-teal-500 to-emerald-600",
      bgColor: "bg-gradient-to-br from-emerald-50 to-teal-50",
      iconBg: "bg-emerald-100",
      features: ["Annulation gratuite", "Rappels automatiques", "Agenda intelligent", "Disponibilité en temps réel"],
      stats: "24h/24",
      delay: 0.1
    },
    {
      id: 'telemedecine',
      icon: <FaClinicMedical />,
      title: "Télémédecine",
      description: "Bénéficiez d'un suivi médical à distance avec nos spécialistes.",
      link: "/telemedecine",
      gradient: "from-violet-500 via-purple-500 to-violet-600",
      bgColor: "bg-gradient-to-br from-violet-50 to-purple-50",
      iconBg: "bg-violet-100",
      features: ["Expertise spécialisée", "Dossier médical sécurisé", "Second avis", "Résultats en ligne"],
      stats: "50+ spécialités",
      delay: 0.2
    },
    {
      id: 'mobile',
      icon: <FaMobileAlt />,
      title: "Application mobile",
      description: "Accédez à vos services médicaux depuis votre smartphone.",
      link: "/app",
      gradient: "from-amber-500 via-orange-500 to-amber-600",
      bgColor: "bg-gradient-to-br from-amber-50 to-orange-50",
      iconBg: "bg-amber-100",
      features: ["Notifications push", "Scan d'ordonnance", "Chat médical", "Symptom checker IA"],
      stats: "4.8/5 sur stores",
      delay: 0.3
    },
    {
      id: 'assurance',
      icon: <FaShieldAlt />,
      title: "Assurance santé",
      description: "Des formules d'assurance adaptées à vos besoins.",
      link: "/assurance",
      gradient: "from-rose-500 via-pink-500 to-rose-600",
      bgColor: "bg-gradient-to-br from-rose-50 to-pink-50",
      iconBg: "bg-rose-100",
      features: ["100% en ligne", "Simulation instantanée", "Garanties étendues", "Remboursement rapide"],
      stats: "100% digital",
      delay: 0.4
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { 
      y: 60, 
      opacity: 0,
      rotateX: 5,
      scale: 0.95
    },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        mass: 0.8
      }
    },
    hover: {
      y: -12,
      scale: 1.02,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25
      }
    }
  };

  const glowVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 0.6, 
      scale: 1,
      transition: { duration: 0.8 }
    }
  };

  return (
    <section 
      ref={ref}
      id="services-section" 
      className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-b from-white via-gray-50/30 to-white"
    >
      {/* Animated background elements */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 -z-10"
      >
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-gradient-to-r from-primary-100/40 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-gradient-to-l from-secondary-100/40 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-100/20 via-purple-100/20 to-pink-100/20 rounded-full blur-[100px]" />
      </motion.div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section - Enhanced */}
        <motion.div 
          initial={{ opacity: 0, y: -40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ 
            duration: 0.8, 
            ease: [0.22, 1, 0.36, 1],
            delay: 0.2 
          }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-gradient-to-r from-primary-50/80 to-secondary-50/80 backdrop-blur-sm border border-white/50 shadow-lg shadow-primary-100/30 mb-6"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 text-white">
              <FaHeartbeat className="text-lg" />
            </div>
            <span className="font-semibold text-gray-800 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Services de santé innovants
            </span>
          </motion.div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-8 tracking-tight">
            Des solutions de santé{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-primary-600 via-secondary-600 to-primary-600 bg-clip-text text-transparent">
                accessibles
              </span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
                className="absolute bottom-2 left-0 w-full h-4 bg-gradient-to-r from-primary-200/60 via-secondary-200/60 to-primary-200/60 -rotate-1 z-0"
              />
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
            Une approche moderne de la santé qui combine{' '}
            <span className="font-semibold text-primary-600">technologie</span> et{' '}
            <span className="font-semibold text-secondary-600">expertise médicale</span>
            {' '}pour vous offrir des soins de qualité, où que vous soyez.
          </p>
        </motion.div>

        {/* Services Grid - Enhanced */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover="hover"
              onMouseEnter={() => {
                setHoveredIndex(index);
                setActiveService(service.id);
              }}
              onMouseLeave={() => {
                setHoveredIndex(null);
                setActiveService(null);
              }}
              custom={service.delay}
              className="relative group cursor-pointer"
            >
              {/* Glow effect */}
              <motion.div
                variants={glowVariants}
                className={`absolute -inset-0.5 rounded-3xl bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-60 blur transition duration-500`}
              />

              {/* Main card */}
              <div className={`
                relative h-full rounded-2xl overflow-hidden
                bg-white/90 backdrop-blur-xl
                border border-gray-200/50
                shadow-xl shadow-gray-200/30
                transition-all duration-500 ease-out
                group-hover:shadow-2xl group-hover:shadow-gray-300/50
                group-hover:border-transparent
                before:absolute before:inset-0 
                before:bg-gradient-to-br before:from-white/80 before:to-gray-50/50
                before:-z-10
              `}>
                
                {/* Animated gradient border */}
                <div className={`absolute inset-0 p-[1px] rounded-2xl bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}>
                  <div className="absolute inset-0 bg-white rounded-2xl" />
                </div>

                {/* Content */}
                <div className="relative p-6 md:p-8">
                  {/* Icon with gradient background */}
                  <div className="relative mb-8">
                    <div className={`
                      relative w-20 h-20 rounded-2xl 
                      flex items-center justify-center
                      transition-all duration-500 ease-out
                      ${service.iconBg}
                      group-hover:scale-110
                      group-hover:shadow-xl
                      overflow-hidden
                    `}>
                      {/* Icon gradient overlay */}
                      <div className={`
                        absolute inset-0 bg-gradient-to-br ${service.gradient} 
                        opacity-0 group-hover:opacity-100
                        transition-opacity duration-500
                      `} />
                      
                      {/* Icon */}
                      <div className="relative z-10 text-3xl text-gray-700 group-hover:text-white transition-colors duration-500">
                        {service.icon}
                      </div>

                      {/* Corner accent */}
                      <div className={`
                        absolute top-0 right-0 w-6 h-6 
                        bg-gradient-to-br ${service.gradient}
                        rounded-bl-2xl opacity-0 group-hover:opacity-100
                        transition-opacity duration-500
                      `} />
                    </div>

                    {/* Stats badge */}
                    <div className="absolute -top-2 -right-2">
                      <div className={`
                        px-3 py-1 rounded-full text-xs font-semibold
                        bg-white border border-gray-200
                        shadow-lg shadow-gray-200/50
                        text-gray-700
                        transition-all duration-300
                        group-hover:scale-110
                        group-hover:shadow-xl
                      `}>
                        {service.stats}
                      </div>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 group-hover:text-gray-900 transition-colors">
                    {service.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-600 mb-6 leading-relaxed font-light">
                    {service.description}
                  </p>

                  {/* Features list */}
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <motion.li 
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + (idx * 0.1) }}
                        className="flex items-center text-sm text-gray-600"
                      >
                        <FaCheckCircle className={`
                          mr-3 flex-shrink-0
                          text-gray-400 group-hover:text-primary-500
                          transition-colors duration-300
                        `} />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <div className="pt-6 border-t border-gray-100/50">
                    <Link to={service.link} className="block">
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`
                          w-full justify-between items-center
                          group/btn px-4 py-3
                          text-gray-600 hover:text-primary-600
                          hover:bg-primary-50/50
                          rounded-xl
                          transition-all duration-300
                          border border-transparent
                          hover:border-primary-100
                        `}
                      >
                        <span className="font-medium">Découvrir</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm opacity-0 group-hover/btn:opacity-100 transition-opacity">
                            Explorer
                          </span>
                          <div className={`
                            w-8 h-8 rounded-full
                            flex items-center justify-center
                            bg-gray-100 group-hover/btn:bg-primary-100
                            transition-all duration-300
                          `}>
                            <FaChevronRight className={`
                              text-gray-500 group-hover/btn:text-primary-600
                              transition-all duration-300
                              group-hover/btn:translate-x-1
                            `} />
                          </div>
                        </div>
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Hover gradient overlay */}
                <div className={`
                  absolute inset-0 pointer-events-none
                  bg-gradient-to-br from-white/0 via-white/0 to-white/0
                  group-hover:via-primary-50/10 group-hover:to-primary-100/5
                  transition-all duration-700
                `} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ 
            delay: 1.2, 
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1]
          }}
          className="mt-24"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-50/60 to-secondary-50/60 backdrop-blur-sm border border-white/50 shadow-2xl shadow-primary-100/20">
            {/* Background pattern */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%239C92AC%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')]" />
            
            <div className="relative p-8 md:p-12">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    Vous avez besoin d'aide pour choisir ?
                  </h3>
                  <p className="text-gray-600 text-lg max-w-2xl">
                    Notre équipe de conseillers experts est disponible pour vous guider 
                    vers le service parfaitement adapté à vos besoins spécifiques.
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  className="group relative overflow-hidden whitespace-nowrap px-8 py-4 rounded-2xl"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Parler à un conseiller
                    <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
                  </span>
                  {/* Button gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;