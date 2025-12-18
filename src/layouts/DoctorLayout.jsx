import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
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
  ClockIcon
} from '@heroicons/react/24/outline';

const DoctorLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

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

      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-20 bg-white shadow-sm">
        <div className="flex items-center justify-between h-16 px-4">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="text-gray-500 hover:text-gray-600"
          >
            <span className="sr-only">Ouvrir le menu</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="text-lg font-semibold text-gray-900">Tableau de bord</div>
          <div className="w-6"></div>
        </div>
      </div>

      {/* Main content */}
      <div className="md:pl-64 pt-16 md:pt-0">
        <main className="p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DoctorLayout;
