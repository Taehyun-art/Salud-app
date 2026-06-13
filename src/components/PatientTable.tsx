import React from 'react';
import type { Patient } from '../types';
import { ChevronRight, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

interface PatientTableProps {
  patients: Patient[];
  onSelectPatient: (patient: Patient) => void;
}

const PatientTable: React.FC<PatientTableProps> = ({ patients, onSelectPatient }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <table className="w-full text-left">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600">Paciente</th>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600">Condición</th>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600">Última Actualización</th>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600">Estado Vitals</th>
            <th className="px-6 py-4 text-sm font-semibold text-gray-600"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {patients.map((patient) => (
            <tr
              key={patient.id}
              onClick={() => onSelectPatient(patient)}
              className="hover:bg-blue-50/50 cursor-pointer transition-colors group"
            >
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-bold">
                    {patient.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{patient.name}</div>
                    <div className="text-sm text-gray-500">{patient.age} años</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                  {patient.condition}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Clock size={14} className="text-gray-400" />
                  {formatDistanceToNow(new Date(patient.lastUpdate), { addSuffix: true, locale: es })}
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex gap-1">
                  {patient.vitals.slice(0, 3).map((v, i) => (
                    <div
                      key={i}
                      className={`w-3 h-3 rounded-full ${
                        v.status === 'critical' ? 'bg-red-500' :
                        v.status === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                    />
                  ))}
                </div>
              </td>
              <td className="px-6 py-4 text-right">
                <ChevronRight size={20} className="text-gray-300 group-hover:text-blue-500 transition-colors" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientTable;
