import React from 'react';
import { Heart, Activity, Thermometer, Droplets, Wind, AlertCircle } from 'lucide-react';
import type { VitalReading, VitalType } from '../types';

interface VitalCardProps {
  reading: VitalReading;
}

const getIcon = (type: VitalType) => {
  switch (type) {
    case 'heart_rate': return <Heart className="text-red-500" />;
    case 'blood_pressure': return <Activity className="text-blue-500" />;
    case 'glucose': return <Droplets className="text-orange-500" />;
    case 'temperature': return <Thermometer className="text-yellow-500" />;
    case 'oxygen': return <Wind className="text-cyan-500" />;
    default: return <Activity className="text-gray-500" />;
  }
};

const getLabel = (type: VitalType) => {
  switch (type) {
    case 'heart_rate': return 'Frecuencia Cardíaca';
    case 'blood_pressure': return 'Presión Arterial';
    case 'glucose': return 'Glucosa';
    case 'temperature': return 'Temperatura';
    case 'oxygen': return 'Oxígeno';
    default: return type;
  }
};

const VitalCard: React.FC<VitalCardProps> = ({ reading }) => {
  const statusColors = {
    normal: 'bg-green-50 border-green-200 text-green-700',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-700',
    critical: 'bg-red-50 border-red-200 text-red-700'
  };

  return (
    <div className={`p-4 rounded-xl border-2 transition-all hover:shadow-md ${statusColors[reading.status]}`}>
      <div className="flex justify-between items-start mb-2">
        <div className="p-2 bg-white rounded-lg shadow-sm">
          {getIcon(reading.type)}
        </div>
        {reading.status !== 'normal' && (
          <AlertCircle size={18} className="animate-pulse" />
        )}
      </div>
      <div>
        <p className="text-sm font-medium opacity-80">{getLabel(reading.type)}</p>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold">
            {reading.value}
            {reading.valueSecondary && `/${reading.valueSecondary}`}
          </span>
          <span className="text-xs font-semibold uppercase">{reading.unit}</span>
        </div>
      </div>
    </div>
  );
};

export default VitalCard;
