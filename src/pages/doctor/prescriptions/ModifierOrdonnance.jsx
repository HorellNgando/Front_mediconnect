import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeftIcon, PlusIcon, XMarkIcon } from '@heroicons/react/24/outline';

// Données factices pour la démo
const ordonnanceData = {
  id: '1',
  patient: 'Jean Dupont',
  date: '2023-12-15',
  medicaments: [
    { id: '1', nom: 'Doliprane 1000mg', posologie: '1 comprimé toutes les 6h', duree: '5 jours' },
    { id: '2', nom: 'Spasfon', posologie: '1 comprimé 3 fois par jour', duree: '7 jours' },
  ],
  instructions: 'Prendre les médicaments au cours des repas. En cas de fièvre persistante, consulter un médecin.'
};

const ModifierOrdonnance = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [medicaments, setMedicaments] = useState([]);
  const [patient, setPatient] = useState('');
  const [date, setDate] = useState('');
  const [instructions, setInstructions] = useState('');

  useEffect(() => {
    // Dans une application réelle, on récupérerait les données de l'API
    // fetch(`/api/ordonnances/${id}`).then(...)
    
    // Simulation de chargement des données
    const timer = setTimeout(() => {
      setPatient(ordonnanceData.patient);
      setDate(ordonnanceData.date);
      setMedicaments(ordonnanceData.medicaments);
      setInstructions(ordonnanceData.instructions);
    }, 500);

    return () => clearTimeout(timer);
  }, [id]);

  const handleAddMedicament = () => {
    setMedicaments([...medicaments, { id: Date.now().toString(), nom: '', posologie: '', duree: '' }]);
  };

  const handleRemoveMedicament = (index) => {
    const newMedicaments = [...medicaments];
    newMedicaments.splice(index, 1);
    setMedicaments(newMedicaments);
  };

  const handleMedicamentChange = (index, field, value) => {
    const newMedicaments = [...medicaments];
    newMedicaments[index][field] = value;
    setMedicaments(newMedicaments);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logique de mise à jour ici
    console.log({ id, patient, date, medicaments, instructions });
    // Redirection après mise à jour
    navigate('/medecin/prescriptions');
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800 mb-4"
        >
          <ArrowLeftIcon className="h-4 w-4 mr-1" />
          Retour aux prescriptions
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Modifier l'ordonnance</h1>
        <p className="mt-1 text-sm text-gray-500">
          Numéro d'ordonnance: {id}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white shadow overflow-hidden sm:rounded-lg p-6">
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
            <div className="sm:col-span-4">
              <label htmlFor="patient" className="block text-sm font-medium text-gray-700">
                Patient
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  id="patient"
                  value={patient}
                  onChange={(e) => setPatient(e.target.value)}
                  className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  required
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                Date
              </label>
              <div className="mt-1">
                <input
                  type="date"
                  id="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  required
                />
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">Médicaments</h3>
              <button
                type="button"
                onClick={handleAddMedicament}
                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <PlusIcon className="h-4 w-4 mr-1" />
                Ajouter un médicament
              </button>
            </div>

            <div className="space-y-4">
              {medicaments.map((med, index) => (
                <div key={med.id} className="grid grid-cols-1 gap-y-4 gap-x-4 sm:grid-cols-12 border border-gray-200 rounded-md p-4">
                  <div className="sm:col-span-5">
                    <label htmlFor={`medicament-${index}`} className="block text-sm font-medium text-gray-700">
                      Médicament
                    </label>
                    <input
                      type="text"
                      id={`medicament-${index}`}
                      value={med.nom}
                      onChange={(e) => handleMedicamentChange(index, 'nom', e.target.value)}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      required
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label htmlFor={`posologie-${index}`} className="block text-sm font-medium text-gray-700">
                      Posologie
                    </label>
                    <input
                      type="text"
                      id={`posologie-${index}`}
                      value={med.posologie}
                      onChange={(e) => handleMedicamentChange(index, 'posologie', e.target.value)}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      placeholder="Ex: 1 comprimé matin et soir"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor={`duree-${index}`} className="block text-sm font-medium text-gray-700">
                      Durée
                    </label>
                    <input
                      type="text"
                      id={`duree-${index}`}
                      value={med.duree}
                      onChange={(e) => handleMedicamentChange(index, 'duree', e.target.value)}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      placeholder="Ex: 7 jours"
                      required
                    />
                  </div>
                  <div className="sm:col-span-1 flex items-end">
                    <button
                      type="button"
                      onClick={() => handleRemoveMedicament(index)}
                      className="inline-flex items-center p-1.5 border border-transparent rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                      <XMarkIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <label htmlFor="instructions" className="block text-sm font-medium text-gray-700">
              Instructions supplémentaires
            </label>
            <div className="mt-1">
              <textarea
                id="instructions"
                rows={4}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border border-gray-300 rounded-md"
                placeholder="Instructions particulières pour le patient..."
              />
            </div>
          </div>
        </div>

        <div className="flex justify-between">
          <button
            type="button"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            onClick={() => {
              if (window.confirm('Êtes-vous sûr de vouloir supprimer cette ordonnance ?')) {
                // Logique de suppression ici
                navigate('/medecin/prescriptions');
              }
            }}
          >
            Supprimer l'ordonnance
          </button>
          
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={() => navigate('/medecin/prescriptions')}
              className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Enregistrer les modifications
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ModifierOrdonnance;
