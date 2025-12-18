import React, { useState } from 'react';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaPaperPlane, 
  FaClock,
  FaHeadset,
  FaCheckCircle,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaFacebook 
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    loading: false,
    error: null
  });

  const [formErrors, setFormErrors] = useState({});

  const validateForm = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) errors.name = 'Le nom est requis';
    if (!formData.email.trim()) {
      errors.email = 'L\'email est requis';
    } else if (!emailRegex.test(formData.email)) {
      errors.email = 'Format d\'email invalide';
    }
    if (!formData.subject.trim()) errors.subject = 'Le sujet est requis';
    if (!formData.message.trim()) errors.message = 'Le message est requis';
    if (formData.message.length < 10) errors.message = 'Le message doit contenir au moins 10 caractères';

    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    
    // Clear error for this field when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    const errors = validateForm();
    setFormErrors(prev => ({
      ...prev,
      [name]: errors[name] || ''
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormStatus({ submitted: false, loading: true, error: null });

    // Simulation d'envoi API
    try {
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulation délai réseau
      
      // Ici, vous ajouterez votre logique d'envoi réel
      console.log('Formulaire soumis:', formData);
      
      setFormStatus({ 
        submitted: true, 
        loading: false, 
        error: null 
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setFormErrors({});

      // Auto-reset du message de succès après 5 secondes
      setTimeout(() => {
        setFormStatus(prev => ({ ...prev, submitted: false }));
      }, 5000);

    } catch (error) {
      setFormStatus({ 
        submitted: false, 
        loading: false, 
        error: 'Une erreur est survenue. Veuillez réessayer.' 
      });
    }
  };

  const contactInfo = [
    {
      icon: <FaPhone className="h-6 w-6" />,
      title: "Téléphone",
      content: "+33 1 23 45 67 89",
      subContent: "Lun-Ven, 9h-18h",
      color: "bg-blue-500",
      delay: 0.1
    },
    {
      icon: <FaEnvelope className="h-6 w-6" />,
      title: "Email",
      content: "contact@monsite.com",
      subContent: "Réponse sous 24h",
      color: "bg-emerald-500",
      delay: 0.2
    },
    {
      icon: <FaMapMarkerAlt className="h-6 w-6" />,
      title: "Adresse",
      content: "123 Rue de la Santé",
      subContent: "75000 Paris, France",
      color: "bg-purple-500",
      delay: 0.3
    },
    {
      icon: <FaHeadset className="h-6 w-6" />,
      title: "Support",
      content: "Assistance 24/7",
      subContent: "Chat en direct disponible",
      color: "bg-amber-500",
      delay: 0.4
    }
  ];

  const socialLinks = [
    { icon: <FaInstagram />, label: "Instagram", color: "hover:bg-pink-500" },
    { icon: <FaTwitter />, label: "Twitter", color: "hover:bg-sky-500" },
    { icon: <FaLinkedin />, label: "LinkedIn", color: "hover:bg-blue-600" },
    { icon: <FaFacebook />, label: "Facebook", color: "hover:bg-blue-700" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">


      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-16 pb-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-block mb-6"
            >
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-primary-100 text-primary-700">
                <FaCheckCircle className="mr-2" />
                Support 24/7 disponible
              </span>
            </motion.div>
            
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Parlons de votre <span className="text-primary-600">projet</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Notre équipe d'experts est prête à vous accompagner. 
              Discutons de vos besoins et trouvons ensemble la meilleure solution.
            </p>
          </div>

          {/* Cartes de contact */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: info.delay }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className={`${info.color} w-14 h-14 rounded-xl flex items-center justify-center text-white mb-4 shadow-md`}>
                  {info.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {info.title}
                </h3>
                <p className="text-gray-700 font-medium mb-1">
                  {info.content}
                </p>
                <p className="text-sm text-gray-500">
                  {info.subContent}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Formulaire et Carte */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Carte de localisation */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Notre bureau
                </h2>
                
                <div className="mb-8">
                  <div className="h-64 rounded-xl bg-gradient-to-br from-gray-200 to-gray-300 mb-4 flex items-center justify-center">
                    <FaMapMarkerAlt className="h-16 w-16 text-gray-400" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center text-gray-600">
                      <FaClock className="mr-3 text-primary-500" />
                      <span>Lun-Ven: 9h-18h | Sam: 10h-14h</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <FaHeadset className="mr-3 text-primary-500" />
                      <span>Support: contact@monsite.com</span>
                    </div>
                  </div>
                </div>

                {/* Réseaux sociaux */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Suivez-nous
                  </h3>
                  <div className="flex space-x-3">
                    {socialLinks.map((social) => (
                      <motion.a
                        key={social.label}
                        href="#"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className={`${social.color} w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 transition-all duration-300 hover:text-white`}
                        aria-label={social.label}
                      >
                        {social.icon}
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Formulaire */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2"
            >
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">
                    Envoyez-nous un message
                  </h2>
                  <p className="text-gray-600">
                    Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.
                  </p>
                </div>

                {formStatus.submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <FaCheckCircle className="h-10 w-10 text-emerald-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      Message envoyé !
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Merci pour votre message. Nous vous répondrons dans les 24 heures.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setFormStatus({ submitted: false, loading: false, error: null })}
                    >
                      Envoyer un nouveau message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        id="name"
                        label="Nom complet"
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={formErrors.name}
                        required
                        startIcon={<span className="text-gray-400">👤</span>}
                      />
                      
                      <Input
                        id="email"
                        label="Adresse email"
                        type="email"
                        placeholder="john@exemple.com"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={formErrors.email}
                        required
                        startIcon={<FaEnvelope className="text-gray-400" />}
                      />
                    </div>

                    <Input
                      id="subject"
                      label="Sujet"
                      type="text"
                      placeholder="Comment pouvons-nous vous aider ?"
                      value={formData.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={formErrors.subject}
                      required
                      startIcon={<span className="text-gray-400">💭</span>}
                    />

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={`w-full px-4 py-3 rounded-lg border ${
                          formErrors.message 
                            ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
                            : 'border-gray-300 focus:border-primary-500 focus:ring-primary-500'
                        } focus:ring-2 focus:ring-opacity-50 transition-all duration-200 resize-none`}
                        placeholder="Décrivez-nous votre projet en détail..."
                      />
                      {formErrors.message && (
                        <p className="mt-2 text-sm text-red-600">{formErrors.message}</p>
                      )}
                      <div className="flex justify-between items-center mt-2">
                        <span className={`text-sm ${formData.message.length < 10 ? 'text-red-500' : 'text-gray-500'}`}>
                          {formData.message.length}/10 caractères minimum
                        </span>
                        <span className="text-sm text-gray-500">
                          {formData.message.length}/500
                        </span>
                      </div>
                    </div>

                    {formStatus.error && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-red-50 border border-red-200 rounded-lg"
                      >
                        <p className="text-red-700">{formStatus.error}</p>
                      </motion.div>
                    )}

                    <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                      <div className="text-sm text-gray-500">
                        En soumettant ce formulaire, vous acceptez notre{' '}
                        <a href="#" className="text-primary-600 hover:text-primary-700 font-medium">
                          politique de confidentialité
                        </a>
                      </div>
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        loading={formStatus.loading}
                        fullWidth={false}
                        className="min-w-[200px]"
                      >
                        <FaPaperPlane className="mr-2" />
                        {formStatus.loading ? 'Envoi en cours...' : 'Envoyer le message'}
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Prenez rendez-vous pour une consultation gratuite avec notre équipe d'experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="secondary"
              size="lg"
              className="bg-white text-primary-700 hover:bg-gray-100"
            >
              <FaPhone className="mr-2" />
              Appeler maintenant
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white/10"
            >
              <FaClock className="mr-2" />
              Prendre rendez-vous
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;