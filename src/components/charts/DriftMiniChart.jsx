import React, { memo } from 'react';
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';

const DriftMiniChart = memo(function DriftMiniChart({ data, dataKey, color, height = 80 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 4, right: 4, left: 4, bottom: 4 }}>
        <Tooltip
          content={({ active, payload }) =>
            active && payload?.length ? (
              <div className="bg-gray-800 text-white text-[12px] px-2 py-1 rounded-md">
                {payload[0]?.value}
              </div>
            ) : null
          }
        />
        <Line
          type="monotone"
          dataKey={dataKey}
          stroke={color}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 3, fill: color }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
});

export default DriftMiniChart;
