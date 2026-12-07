import React from 'react';
import { cn } from '@/utils/helpers.js';
import { SEV_DOT_COLORS } from '@/constants/tokens.js';

const SeverityDot = React.memo(function SeverityDot({ level, className }) {
  const key = (level || '').toLowerCase();
  return (
    <span
      className={cn(
        'w-2 h-2 rounded-full flex-shrink-0',
        SEV_DOT_COLORS[key] ?? 'bg-gray-400',
        className
      )}
    />
  );
});

export default SeverityDot;
