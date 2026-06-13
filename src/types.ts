export type VitalType = 'heart_rate' | 'blood_pressure' | 'glucose' | 'temperature' | 'oxygen';

export interface VitalReading {
  id: string;
  type: VitalType;
  value: number;
  valueSecondary?: number; // For blood pressure (systolic/diastolic)
  unit: string;
  timestamp: string;
  status: 'normal' | 'warning' | 'critical';
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  condition: string;
  lastUpdate: string;
  vitals: VitalReading[];
}
