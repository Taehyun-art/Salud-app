import type { Patient } from './types';
import { subHours, formatISO } from 'date-fns';

const generateVitals = (baseValue: number, variance: number, count: number, type: any, unit: string) => {
  return Array.from({ length: count }).map((_, i) => {
    const value = baseValue + (Math.random() - 0.5) * variance;
    let status: 'normal' | 'warning' | 'critical' = 'normal';

    if (value > baseValue + variance * 0.4) status = 'warning';
    if (value > baseValue + variance * 0.45) status = 'critical';

    return {
      id: Math.random().toString(36).substr(2, 9),
      type,
      value: Math.round(value),
      unit,
      timestamp: formatISO(subHours(new Date(), i * 2)),
      status
    };
  });
};

export const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'Juan Pérez',
    age: 65,
    condition: 'Hipertensión',
    lastUpdate: formatISO(new Date()),
    vitals: [
      ...generateVitals(75, 20, 10, 'heart_rate', 'bpm'),
      {
        id: 'bp-1',
        type: 'blood_pressure',
        value: 140,
        valueSecondary: 90,
        unit: 'mmHg',
        timestamp: formatISO(new Date()),
        status: 'warning'
      }
    ]
  },
  {
    id: '2',
    name: 'María García',
    age: 72,
    condition: 'Diabetes Tipo 2',
    lastUpdate: formatISO(new Date()),
    vitals: [
      ...generateVitals(110, 40, 10, 'glucose', 'mg/dL'),
      ...generateVitals(70, 15, 10, 'heart_rate', 'bpm')
    ]
  },
  {
    id: '3',
    name: 'Carlos Rodríguez',
    age: 58,
    condition: 'EPOC',
    lastUpdate: formatISO(new Date()),
    vitals: [
      ...generateVitals(95, 10, 10, 'oxygen', '%'),
      ...generateVitals(36.6, 1.5, 10, 'temperature', '°C')
    ]
  }
];
