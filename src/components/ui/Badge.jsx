import React from 'react';
import { cn } from '@/utils/helpers.js';
import { BADGE_VARIANTS } from '@/constants/tokens.js';

/**
 * Badge — pill-shaped label with semantic color variants.
 * variant: 'stable' | 'drift' | 'alert' | 'info' | 'neutral' | 'high' | 'medium' | 'low'
 */
const Badge = React.memo(function Badge({ variant = 'neutral', className, children, style }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-[11.5px] font-medium tracking-[0.01em]',
        BADGE_VARIANTS[variant] ?? BADGE_VARIANTS.neutral,
        className
      )}
      style={style}
    >
      {children}
    </span>
  );
});

export default Badge;
