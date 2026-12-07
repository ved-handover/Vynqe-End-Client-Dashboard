import React from 'react';
import { cn } from '@/utils/helpers.js';

export default function PageHeader({ title, subtitle, actions, className }) {
  return (
    <div className={cn('flex items-center justify-between flex-wrap gap-3 mb-6', className)}>
      <div>
        <h1 className="text-xl font-semibold text-gray-800 tracking-[-0.02em]">{title}</h1>
        {subtitle && (
          <p className="text-[13px] text-gray-500 mt-[3px]">{subtitle}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
    </div>
  );
}
