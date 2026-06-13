import { useState } from 'react';
import Layout from './components/Layout';
import PatientTable from './components/PatientTable';
import VitalCard from './components/VitalCard';
import VitalChart from './components/VitalChart';
import AddReadingForm from './components/AddReadingForm';
import { mockPatients } from './mockData';
import type { Patient, VitalReading } from './types';
import { Plus, ArrowLeft, TrendingUp, Users } from 'lucide-react';

function App() {
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [activeView, setActiveView] = useState<'dashboard' | 'patients'>('dashboard');
  const [isAddingReading, setIsAddingReading] = useState(false);

  const handleAddReading = (newReading: Omit<VitalReading, 'id' | 'timestamp' | 'status'>) => {
    if (!selectedPatient) return;

    const reading: VitalReading = {
      ...newReading,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      status: 'normal' // Simple logic for demo
    };

    const updatedPatients = patients.map(p => {
      if (p.id === selectedPatient.id) {
        const updatedPatient = {
          ...p,
          lastUpdate: reading.timestamp,
          vitals: [reading, ...p.vitals]
        };
        setSelectedPatient(updatedPatient);
        return updatedPatient;
      }
      return p;
    });

    setPatients(updatedPatients);
    setIsAddingReading(false);
  };

  const getLatestVitals = (patient: Patient) => {
    const types = ['heart_rate', 'blood_pressure', 'glucose', 'temperature', 'oxygen'];
    return types
      .map(type => patient.vitals.find(v => v.type === type))
      .filter((v): v is VitalReading => !!v);
  };

  return (
    <Layout
      onNavigate={(view) => {
        setActiveView(view);
        setSelectedPatient(null);
      }}
      activeView={activeView}
    >
      {selectedPatient ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSelectedPatient(null)}
              className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              <ArrowLeft size={20} />
              Volver a la lista
            </button>
            <button
              onClick={() => setIsAddingReading(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-700 shadow-md transition-all"
            >
              <Plus size={20} />
              Registrar Signos
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">{selectedPatient.name}</h2>
              <p className="text-gray-500 font-medium">{selectedPatient.condition} • {selectedPatient.age} años</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">ID Paciente</p>
              <p className="text-sm font-mono font-medium text-gray-600">#PAT-{selectedPatient.id.padStart(4, '0')}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {getLatestVitals(selectedPatient).map(vital => (
              <VitalCard key={vital.id} reading={vital} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <TrendingUp size={20} className="text-blue-500" />
                Historial Frecuencia Cardíaca
              </h3>
              <VitalChart
                data={selectedPatient.vitals.filter(v => v.type === 'heart_rate')}
                color="#ef4444"
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <TrendingUp size={20} className="text-blue-500" />
                Historial de Glucosa
              </h3>
              <VitalChart
                data={selectedPatient.vitals.filter(v => v.type === 'glucose')}
                color="#f59e0b"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                {activeView === 'dashboard' ? 'Panel de Control' : 'Directorio de Pacientes'}
              </h2>
              <p className="text-gray-500 font-medium">Monitoreo en tiempo real de pacientes crónicos</p>
            </div>
            <div className="flex bg-white rounded-lg p-1 border border-gray-200 shadow-sm">
              <div className="px-4 py-2 bg-blue-50 text-blue-700 rounded-md font-semibold text-sm flex items-center gap-2">
                <Users size={16} />
                {patients.length} Pacientes Activos
              </div>
            </div>
          </div>

          {activeView === 'dashboard' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl text-white shadow-lg shadow-blue-200">
                <div className="text-blue-100 text-sm font-bold uppercase tracking-wider mb-2">Alertas Críticas</div>
                <div className="text-4xl font-black">2</div>
                <div className="mt-4 text-sm bg-white/20 inline-block px-2 py-1 rounded">Revisión inmediata</div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <div className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-2">Estables</div>
                <div className="text-4xl font-black text-gray-800">12</div>
                <div className="mt-4 text-green-500 text-sm font-bold flex items-center gap-1">
                  <span>+3 hoy</span>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <div className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-2">Lecturas Hoy</div>
                <div className="text-4xl font-black text-gray-800">142</div>
                <div className="mt-4 text-blue-500 text-sm font-bold flex items-center gap-1">
                  <span>Sincronizado</span>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-800">
              {activeView === 'dashboard' ? 'Pacientes con Alertas' : 'Todos los Pacientes'}
            </h3>
            <PatientTable
              patients={activeView === 'dashboard' ? patients.filter(p => p.vitals.some(v => v.status !== 'normal')) : patients}
              onSelectPatient={setSelectedPatient}
            />
          </div>
        </div>
      )}

      {isAddingReading && (
        <AddReadingForm
          onClose={() => setIsAddingReading(false)}
          onSubmit={handleAddReading}
        />
      )}
    </Layout>
  );
}

export default App;
