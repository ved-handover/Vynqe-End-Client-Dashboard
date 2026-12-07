import React, { memo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import { CHART_COLORS } from '@/constants/tokens.js';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-gray-800 text-white text-[12px] px-3 py-2 rounded-lg shadow-lg">
      <div className="font-medium mb-1">{label}</div>
      {payload.map(p => (
        <div key={p.dataKey} className="flex items-center gap-2">
          <span style={{ color: p.color }}>●</span>
          <span className="text-gray-300">{p.name}:</span>
          <span className="font-medium">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const DecisionBarChart = memo(function DecisionBarChart({ data, height = 200 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} barSize={10} barGap={2} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
        <XAxis
          dataKey="t"
          tick={{ fontSize: 10.5, fill: '#9CA3AF', fontFamily: 'IBM Plex Sans' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 10.5, fill: '#9CA3AF', fontFamily: 'IBM Plex Sans' }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.04)' }} />
        <Bar dataKey="approved"  name="Approved"  fill={CHART_COLORS.approved}  radius={[3,3,0,0]} />
        <Bar dataKey="rejected"  name="Exited"    fill={CHART_COLORS.exited}    radius={[3,3,0,0]} />
        <Bar dataKey="escalated" name="Escalated" fill={CHART_COLORS.escalated} radius={[3,3,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  );
});

export default DecisionBarChart;
