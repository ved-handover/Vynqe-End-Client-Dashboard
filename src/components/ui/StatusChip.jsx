import React from 'react';
import { cn } from '@/utils/helpers.js';
import { STATUS_CHIP_VARIANTS } from '@/constants/tokens.js';

/**
 * StatusChip — inline status with colored dot.
 * variant: 'verified' | 'incomplete' | 'interrupted'
 */
const StatusChip = React.memo(function StatusChip({ variant, label, className }) {
  const key = (variant || label || '').toLowerCase();
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11.5px] font-medium',
        STATUS_CHIP_VARIANTS[key] ?? 'bg-gray-100 text-gray-500',
        className
      )}
    >
      <span className="w-[5px] h-[5px] rounded-full bg-current" />
      {label}
    </span>
  );
});

export default StatusChip;
