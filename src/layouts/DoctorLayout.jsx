import React, { useState, useRef, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  CalendarIcon,
  VideoCameraIcon,
  FolderIcon,
  DocumentTextIcon,
  BellIcon,
  ChatBubbleLeftRightIcon,
  ChartBarIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  ArrowLeftOnRectangleIcon,
  ClipboardDocumentCheckIcon,
  ChartPieIcon,
  HomeIcon,
  UserGroupIcon,
  ClockIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  ChevronDownIcon,
  QuestionMarkCircleIcon,
  EnvelopeIcon,
  XMarkIcon,
  UserIcon
} from '@heroicons/react/24/outline';

const DoctorLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notificationsRef = useRef(null);
  const profileRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  // Données factices pour les notifications
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Nouvelle demande de consultation',
      message: 'M. Martin souhaite prendre rendez-vous',
      time: 'Il y a 5 minutes',
      read: false,
      icon: CalendarIcon,
      iconColor: 'text-blue-500',
      bgColor: 'bg-blue-50'
    },
    {
      id: 2,
      title: 'Message non lu',
      message: 'Vous avez un nouveau message du patient Dupont',
      time: 'Il y a 1 heure',
      read: true,
      icon: ChatBubbleLeftRightIcon,
      iconColor: 'text-green-500',
      bgColor: 'bg-green-50'
    },
    {
      id: 3,
      title: 'Document signé',
      message: 'Le patient Martin a signé son consentement',
      time: 'Il y a 1 jour',
      read: true,
      icon: DocumentTextIcon,
      iconColor: 'text-purple-500',
      bgColor: 'bg-purple-50'
    }
  ]);

  // Fermer les menus déroulants quand on clique à l'extérieur
  useEffect(() => {
    function handleClickOutside(event) {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navigation = [
    { name: 'Tableau de bord', href: '/medecin', icon: HomeIcon, current: location.pathname === '/medecin' },
    { name: 'Agenda', href: '/medecin/agenda', icon: CalendarIcon, current: location.pathname.includes('agenda') },
    { name: 'Consultations', href: '/medecin/consultations', icon: VideoCameraIcon, current: location.pathname.includes('consultations') },
    { name: 'Dossiers patients', href: '/medecin/dossiers', icon: FolderIcon, current: location.pathname.includes('dossiers') },
    { name: 'Comptes-rendus', href: '/medecin/comptes-rendus', icon: DocumentTextIcon, current: location.pathname.includes('comptes-rendus') },
    { name: 'Prescriptions', href: '/medecin/prescriptions', icon: ClipboardDocumentCheckIcon, current: location.pathname.includes('prescriptions') },
    { name: 'Messagerie', href: '/medecin/messagerie', icon: ChatBubbleLeftRightIcon, current: location.pathname.includes('messagerie') },
    { name: 'Statistiques', href: '/medecin/statistiques', icon: ChartPieIcon, current: location.pathname.includes('statistiques') },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 z-30 w-64 bg-white shadow-lg transition duration-200 ease-in-out`}>
        <div className="flex flex-col h-full">
          {/* Logo et titre */}
          <div className="flex items-center justify-between h-16 px-4 bg-blue-600 text-white">
            <div className="flex items-center">
              <UserGroupIcon className="h-8 w-8 mr-2" />
              <span className="text-xl font-semibold">Espace Médecin</span>
            </div>
            <button 
              className="md:hidden text-white"
              onClick={() => setSidebarOpen(false)}
            >
              <ArrowLeftOnRectangleIcon className="h-6 w-6" />
            </button>
          </div>
          
          {/* Navigation */}
          <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors duration-200 ${
                  item.current
                    ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon 
                  className={`mr-3 flex-shrink-0 h-5 w-5 ${
                    item.current ? 'text-blue-500' : 'text-gray-400'
                  }`} 
                  aria-hidden="true" 
                />
                {item.name}
                {item.name === 'Messagerie' && (
                  <span className="ml-auto inline-flex items-center justify-center px-2 py-0.5 text-xs font-medium bg-red-100 text-red-800 rounded-full">
                    5
                  </span>
                )}
              </Link>
            ))}
          </nav>
          
          {/* Profil */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <UserCircleIcon className="h-10 w-10 text-gray-400" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-700">Dr. Dupont</p>
                <p className="text-xs text-gray-500">Cardiologue</p>
              </div>
              <div className="ml-auto">
                <Link to="/medecin/parametres" className="text-gray-400 hover:text-gray-500">
                  <Cog6ToothIcon className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Navigation Bar */}
      <div className="fixed right-0 left-0 md:left-64 top-0 z-10 bg-white border-b border-gray-200">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          {/* Mobile menu button */}
          <div className="flex items-center">
            <button
              type="button"
              className="md:hidden text-gray-500 hover:text-gray-600"
              onClick={() => setSidebarOpen(true)}
            >
              <span className="sr-only">Ouvrir le menu</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            
            {/* Page title */}
            <h1 className="ml-4 text-lg font-medium text-gray-900">
              {navigation.find(item => item.current)?.name || 'Tableau de bord'}
            </h1>
          </div>
          
          {/* Search bar */}
          <div className="flex-1 max-w-xl px-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Rechercher un patient, un document..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          {/* Right side icons */}
          <div className="flex items-center space-x-4">
            {/* New Appointment Button */}
          
            
            {/* Notifications */}
            <div className="relative" ref={notificationsRef}>
              <button
                type="button"
                className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
              >
                <span className="sr-only">Voir les notifications</span>
                <BellIcon className="h-6 w-6" aria-hidden="true" />
                {notifications.some(n => !n.read) && (
                  <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white">
                    <span className="sr-only">Notifications non lues</span>
                  </span>
                )}
              </button>
              
              {/* Notifications dropdown */}
              {notificationsOpen && (
                <div className="origin-top-right absolute right-0 mt-2 w-80 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-20">
                  <div className="py-1">
                    <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200">
                      <h3 className="text-base font-medium text-gray-900">Notifications</h3>
                      <button
                        type="button"
                        onClick={() => setNotificationsOpen(false)}
                        className="text-gray-400 hover:text-gray-500"
                      >
                        <span className="sr-only">Fermer</span>
                        <XMarkIcon className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`px-4 py-3 hover:bg-gray-50 cursor-pointer ${
                            !notification.read ? 'bg-blue-50' : ''
                          }`}
                          onClick={() => {
                            // Navigate based on notification type
                            if (notification.title.includes('demande')) {
                              navigate('/medecin/agenda');
                            } else if (notification.title.includes('message')) {
                              navigate('/medecin/messagerie');
                            }
                            setNotifications(notifications.map(n => 
                              n.id === notification.id ? { ...n, read: true } : n
                            ));
                            setNotificationsOpen(false);
                          }}
                        >
                          <div className="flex">
                            <div className="flex-shrink-0">
                              <notification.icon
                                className={`h-5 w-5 ${notification.iconColor}`}
                                aria-hidden="true"
                              />
                            </div>
                            <div className="ml-3">
                              <p className="text-sm font-medium text-gray-900">
                                {notification.title}
                              </p>
                              <p className="text-sm text-gray-500">
                                {notification.message}
                              </p>
                              <p className="text-xs text-gray-400 mt-1">
                                {notification.time}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                      {notifications.length === 0 && (
                        <div className="px-4 py-3 text-center text-sm text-gray-500">
                          Aucune notification
                        </div>
                      )}
                    </div>
                    {notifications.some(n => !n.read) && (
                      <div className="border-t border-gray-200 px-4 py-2">
                        <button
                          type="button"
                          className="w-full text-center text-sm font-medium text-blue-600 hover:text-blue-800"
                          onClick={() => {
                            setNotifications(notifications.map(n => ({ ...n, read: true })));
                          }}
                        >
                          Tout marquer comme lu
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            {/* Profile dropdown */}
            <div className="relative ml-4" ref={profileRef}>
              <button
                type="button"
                className="flex items-center max-w-xs rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                id="user-menu"
                onClick={() => setProfileOpen(!profileOpen)}
              >
                <span className="sr-only">Ouvrir le menu utilisateur</span>
                <UserCircleIcon className="h-8 w-8 text-gray-400" />
                <ChevronDownIcon className="ml-1 h-4 w-4 text-gray-500" />
              </button>
              
              {/* Profile dropdown menu */}
              {/* {profileOpen && (
                <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-20">
                  <div className="py-1">
                    <div className="px-4 py-2 border-b border-gray-200">
                      <p className="text-sm font-medium text-gray-900">Dr. Dupont</p>
                      <p className="text-xs text-gray-500">Cardiologue</p>
                    </div>
                    <Link
                      to="/medecin/parametres"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setProfileOpen(false)}
                    >
                      Paramètres
                    </Link>
                    <Link
                      to="/medecin/profil"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setProfileOpen(false)}
                    >
                      Mon profil
                    </Link>
                    <Link
                      to="/aide"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setProfileOpen(false)}
                    >
                      Aide et support
                    </Link>
                    <div className="border-t border-gray-200">
                      <Link
                        to="/connexion"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => {
                          // Handle logout
                          setProfileOpen(false);
                        }}
                      >
                        Déconnexion
                      </Link>
                    </div>
                  </div>
                </div>
              )} */}
              {profileOpen && (
                                <div className="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
                                  <div className="py-1" role="none">
                                    <div className="px-4 py-2 border-b border-gray-100">
                                      <p className="text-sm font-medium text-gray-900">Dr DUPONT</p>
                                      <p className="text-sm font-medium text-gray-900">Cardiologue</p>
                                      <p className="text-xs text-gray-500 truncate">dupont.rob@example.com</p>
                                    </div>
                                    <Link
                                      to="/medecin/parametres"
                                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                      onClick={() => setProfileOpen(false)}
                                    >
                                      <UserIcon className="mr-3 h-5 w-5 text-gray-400" />
                                      Mon profil
                                    </Link>
                                    {/* <Link
                                      to="/patient/parametres"
                                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                      onClick={() => setProfileOpen(false)}
                                    >
                                      <Cog6ToothIcon className="mr-3 h-5 w-5 text-gray-400" />
                                      Paramètres
                                    </Link>
                                    <div className="border-t border-gray-100 my-1"></div>
                                    <Link
                                      to="/aide"
                                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                      onClick={() => setProfileOpen(false)}
                                    >
                                      <QuestionMarkCircleIcon className="mr-3 h-5 w-5 text-gray-400" />
                                      Aide & Support
                                    </Link> */}
                                    <div className="border-t border-gray-100 my-1"></div>
                                    <button
                                      onClick={() => {
                                        // Logique de déconnexion
                                        console.log('Déconnexion');
                                        // Rediriger vers la page de connexion
                                        navigate('/connexion');
                                      }}
                                      className="w-full text-left flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                                    >
                                      <ArrowLeftOnRectangleIcon className="mr-3 h-5 w-5 text-red-500" />
                                      Déconnexion
                                    </button>
                                  </div>
                                </div>
                              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="md:pl-64 pt-16">
        <main className="py-6 px-4 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DoctorLayout;
