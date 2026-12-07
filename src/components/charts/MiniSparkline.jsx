import React, { memo } from 'react';
import { cn } from '@/utils/helpers.js';

const SPARK_HEIGHTS = [40, 55, 48, 65, 72, 68, 80, 100];

const MiniSparkline = memo(function MiniSparkline({ values = SPARK_HEIGHTS, className }) {
  return (
    <div className={cn('flex items-end gap-0.5 h-8', className)}>
      {values.map((h, i) => (
        <div
          key={i}
          className={cn(
            'flex-1 rounded-sm bg-brand-blue',
            i === values.length - 1 ? 'opacity-70' : 'opacity-30'
          )}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
});

export default MiniSparkline;
