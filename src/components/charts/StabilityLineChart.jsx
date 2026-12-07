import React, { memo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { CHART_COLORS } from '@/constants/tokens.js';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-gray-800 text-white text-[12px] px-3 py-2 rounded-lg shadow-lg">
      <div className="font-medium mb-1">{label}</div>
      <div className="flex items-center gap-2">
        <span style={{ color: CHART_COLORS.blue }}>●</span>
        <span className="text-gray-300">Stability:</span>
        <span className="font-medium">{payload[0]?.value}%</span>
      </div>
    </div>
  );
};

const StabilityLineChart = memo(function StabilityLineChart({ data, height = 130 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="stabGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={CHART_COLORS.blue} stopOpacity={0.12} />
            <stop offset="100%" stopColor={CHART_COLORS.blue} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
        <XAxis
          dataKey="t"
          tick={{ fontSize: 10.5, fill: '#9CA3AF', fontFamily: 'IBM Plex Sans' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          domain={[75, 100]}
          tick={{ fontSize: 10.5, fill: '#9CA3AF', fontFamily: 'IBM Plex Sans' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={v => `${v}%`}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ stroke: CHART_COLORS.blue, strokeWidth: 1, strokeDasharray: '4 4' }} />
        <Area
          type="monotone"
          dataKey="stability"
          stroke={CHART_COLORS.blue}
          strokeWidth={2.5}
          fill="url(#stabGrad)"
          dot={{ r: 4, fill: CHART_COLORS.blue, strokeWidth: 0 }}
          activeDot={{ r: 5, fill: CHART_COLORS.blue }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
});

export default StabilityLineChart;
