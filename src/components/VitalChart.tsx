import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { VitalReading } from '../types';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface VitalChartProps {
  data: VitalReading[];
  color?: string;
}

const VitalChart: React.FC<VitalChartProps> = ({ data, color = '#3b82f6' }) => {
  const chartData = [...data].reverse().map(r => ({
    time: format(new Date(r.timestamp), 'HH:mm', { locale: es }),
    value: r.value,
    secondary: r.valueSecondary
  }));

  return (
    <div className="h-64 w-full bg-white p-4 rounded-xl border border-gray-200">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis
            dataKey="time"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#94a3b8' }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#94a3b8' }}
          />
          <Tooltip
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={3}
            dot={{ r: 4, fill: color }}
            activeDot={{ r: 6, strokeWidth: 0 }}
          />
          {chartData[0]?.secondary && (
            <Line
              type="monotone"
              dataKey="secondary"
              stroke="#ef4444"
              strokeWidth={3}
              dot={{ r: 4, fill: '#ef4444' }}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default VitalChart;
