import React from 'react';
import { cn } from '@/utils/helpers.js';
import { progressFillClass } from '@/utils/helpers.js';

/**
 * ProgressBar — thin horizontal bar.
 * colorClass: explicit Tailwind bg class, or pass `value` to auto-derive.
 */
const ProgressBar = React.memo(function ProgressBar({ value, colorClass, className, fillClassName }) {
  const fill = fillClassName || colorClass || progressFillClass(value);
  return (
    <div className={cn('h-1 bg-gray-200 rounded-full overflow-hidden', className)}>
      <div
        className={cn('h-full rounded-full transition-all duration-700', fill)}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
});

export default ProgressBar;
