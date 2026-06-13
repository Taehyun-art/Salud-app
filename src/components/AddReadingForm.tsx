import React, { useState } from 'react';
import type { VitalType, VitalReading } from '../types';
import { X, Save } from 'lucide-react';

interface AddReadingFormProps {
  onClose: () => void;
  onSubmit: (reading: Omit<VitalReading, 'id' | 'timestamp' | 'status'>) => void;
}

const AddReadingForm: React.FC<AddReadingFormProps> = ({ onClose, onSubmit }) => {
  const [type, setType] = useState<VitalType>('heart_rate');
  const [value, setValue] = useState('');
  const [valueSecondary, setValueSecondary] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      type,
      value: Number(value),
      valueSecondary: valueSecondary ? Number(valueSecondary) : undefined,
      unit: getUnit(type)
    });
  };

  const getUnit = (t: VitalType) => {
    switch (t) {
      case 'heart_rate': return 'bpm';
      case 'blood_pressure': return 'mmHg';
      case 'glucose': return 'mg/dL';
      case 'temperature': return '°C';
      case 'oxygen': return '%';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800">Nueva Lectura</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Tipo de Medición</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as VitalType)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            >
              <option value="heart_rate">Frecuencia Cardíaca</option>
              <option value="blood_pressure">Presión Arterial</option>
              <option value="glucose">Glucosa</option>
              <option value="temperature">Temperatura</option>
              <option value="oxygen">Oxígeno</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {type === 'blood_pressure' ? 'Sistólica' : 'Valor'}
              </label>
              <input
                type="number"
                required
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="0"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            {type === 'blood_pressure' && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Diastólica</label>
                <input
                  type="number"
                  required
                  value={valueSecondary}
                  onChange={(e) => setValueSecondary(e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            )}
          </div>
          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-md shadow-blue-200"
            >
              <Save size={18} />
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddReadingForm;
