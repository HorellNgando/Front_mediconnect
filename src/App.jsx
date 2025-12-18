/** @jsxImportSource react */
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Layout from './components/layout/Layout';
import PrivateRoute from './components/auth/PrivateRoute';

// Import des pages publiques
import Home from './pages/public/Home';
import Services from './pages/public/Services';
import Tarifs from './pages/public/Tarifs';
import APropos from './pages/public/APropos';
import Contact from './pages/public/Contact';
import Connexion from './pages/public/Connexion';
import Inscription from './pages/public/Inscription';
import NotFound from './pages/public/NotFound';

// Layouts
import PatientLayout from './layouts/PatientLayout';

// Pages patient
import Dashboard from './pages/patient/Dashboard';
import Appointments from './pages/patient/Appointments';
import NewAppointment from './pages/patient/NewAppointment';
import MedicalRecords from './pages/patient/MedicalRecords';
import VideoConsultation from './pages/patient/VideoConsultation';
import Documents from './pages/patient/Documents';
import Messages from './pages/patient/Messages';
import Insurance from './pages/patient/Insurance';
import NewInsurancePolicy from './pages/patient/insurance/NewInsurancePolicy';
import UploadDocuments from './pages/patient/insurance/UploadDocuments';
import Invoices from './pages/patient/insurance/Invoices';
import Refunds from './pages/patient/insurance/Refunds';
import EditInsurance from './pages/patient/insurance/EditInsurance';
import InsurancePayment from './pages/patient/insurance/InsurancePayment';
import Contrats from './pages/patient/insurance/Contrats';
import ContractDetails from './pages/patient/insurance/ContractDetails';
import NewDocument from './pages/patient/NewDocument';
import Profile from './pages/patient/Profile';
import Settings from './pages/patient/Settings';
import HelpSupport from './pages/patient/HelpSupport';

// Layout et pages médecin
import DoctorLayout from './layouts/DoctorLayout';
import DashboardDoctor from './pages/doctor/DashboardDoctor';
import AgendaDoctor from './pages/doctor/AgendaDoctor';
import ConsultationsDoctor from './pages/doctor/ConsultationsDoctor';
import DossiersDoctor from './pages/doctor/DossiersDoctor';
import VoirDossier from './pages/doctor/dossiers/VoirDossier';
import NouveauDossier from './pages/doctor/dossiers/NouveauDossier';
import ComptesRendusDoctor from './pages/doctor/ComptesRendusDoctor';
import VoirCompteRendu from './pages/doctor/comptes-rendus/VoirCompteRendu';
import NouveauCompteRendu from './pages/doctor/comptes-rendus/NouveauCompteRendu';
import ModifierCompteRendu from './pages/doctor/comptes-rendus/ModifierCompteRendu';
import PrescriptionsDoctor from './pages/doctor/PrescriptionsDoctor';
import NouvelleOrdonnance from './pages/doctor/prescriptions/NouvelleOrdonnance';
import ModifierOrdonnance from './pages/doctor/prescriptions/ModifierOrdonnance';
import MessagerieDoctor from './pages/doctor/MessagerieDoctor';
import StatistiquesDoctor from './pages/doctor/StatistiquesDoctor';
import ParametresDoctor from './pages/doctor/ParametresDoctor';
import NouvelleConsultation from './pages/doctor/consultations/NouvelleConsultation';
import ConsultationDetail from './pages/doctor/consultations/ConsultationDetail';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            {/* Routes publiques */}
            <Route index element={<Home />} />
            <Route path="services" element={<Services />} />
            <Route path="tarifs" element={<Tarifs />} />
            <Route path="a-propos" element={<APropos />} />
            <Route path="contact" element={<Contact />} />
            <Route path="connexion" element={<Connexion />} />
            <Route path="inscription" element={<Inscription />} />
            <Route path="aide" element={<HelpSupport />} />
            
            {/* Route 404 */}
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Routes protégées - Espace patient */}
          <Route path="/patient" element={
            // <PrivateRoute>
              <PatientLayout />
            // </PrivateRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="rendez-vous" element={<Appointments />} />
            <Route path="rendez-vous/nouveau" element={<NewAppointment />} />
            <Route path="dossiers-medicaux" element={<MedicalRecords />} />
            <Route path="documents" element={<Documents />} />
            <Route path="consultation-video" element={<VideoConsultation />} />
            <Route path="messages" element={<Messages />} />
            <Route path="messages/:conversationId" element={<Messages />} />
            <Route path="assurance" element={<Insurance />} />
            <Route path="assurance/nouveau" element={<NewInsurancePolicy />} />
            <Route path="assurance/upload" element={<UploadDocuments />} />
            <Route path="assurance/factures" element={<Invoices />} />
            <Route path="assurance/remboursements" element={<Refunds />} />
            <Route path="assurance/contrats" element={<Contrats />} />
            <Route path="assurance/contrat/:id" element={<ContractDetails />} />
            <Route path="assurance/modifier/:id" element={<EditInsurance />} />
            <Route path="assurance/paiement/:id" element={<InsurancePayment />} />
            <Route path="documents/nouveau" element={<NewDocument />} />
            <Route path="profil" element={<Profile />} />
            {/* <Route path="parametres" element={<Settings />} />
            <Route path="aide" element={<HelpSupport />} /> */}
          </Route>

          {/* Routes protégées - Espace médecin */}
          <Route path="/medecin" element={
            // <PrivateRoute allowedRoles={['doctor']}>
              <DoctorLayout />
            // </PrivateRoute>
          }>
            <Route index element={<DashboardDoctor />} />
            <Route path="agenda" element={<AgendaDoctor />} />
            <Route path="consultations" element={<ConsultationsDoctor />} />
            <Route path="consultations/nouvelle" element={<NouvelleConsultation />} />
            <Route path="consultations/:id" element={<ConsultationDetail />} />
            <Route path="dossiers" element={<DossiersDoctor />} />
            <Route path="dossiers/nouveau" element={<NouveauDossier />} />
            <Route path="dossiers/:id" element={<VoirDossier />} />
            <Route path="comptes-rendus" element={<ComptesRendusDoctor />} />
            <Route path="comptes-rendus/nouveau" element={<NouveauCompteRendu />} />
            <Route path="comptes-rendus/:id" element={<VoirCompteRendu />} />
            <Route path="comptes-rendus/modifier/:id" element={<ModifierCompteRendu />} />
            <Route path="prescriptions" element={<PrescriptionsDoctor />} />
            <Route path="prescriptions/nouvelle" element={<NouvelleOrdonnance />} />
            <Route path="prescriptions/modifier/:id" element={<ModifierOrdonnance />} />
            <Route path="messagerie" element={<MessagerieDoctor />} />
            <Route path="statistiques" element={<StatistiquesDoctor />} />
            <Route path="parametres" element={<ParametresDoctor />} />
          </Route>
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;