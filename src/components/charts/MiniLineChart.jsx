import React, { memo } from 'react';

const MiniLineChart = memo(function MiniLineChart({
  color = 'var(--tw-color-brand-green, #0D652D)',
  strokeColor,
  width = 200,
  height = 40,
  points = '0,35 25,30 50,22 75,26 100,17 125,10 150,18 175,14 200,12',
}) {
  const stroke = strokeColor || color;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      style={{ width: '100%', height }}
    >
      <polyline
        points={points}
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export default MiniLineChart;
