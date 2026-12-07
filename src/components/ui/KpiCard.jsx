import React, { memo } from 'react';
import { cn } from '@/utils/helpers.js';

const KpiCard = memo(function KpiCard({ label, value, valueClass, sub, trend, trendDir, meta, children, className }) {
  return (
    <div className={cn('bg-white border border-[rgba(0,0,0,0.08)] rounded-card p-5 shadow-card', className)}>
      <div className="text-[11.5px] font-medium text-gray-500 tracking-[0.02em] uppercase mb-2.5">{label}</div>
      <div className={cn('text-[28px] font-semibold text-gray-800 tracking-[-0.03em] leading-none', valueClass)}>{value}</div>
      {trend && (
        <div className="flex items-center gap-1.5 mt-2">
          <span className={cn('text-[12px] font-medium', trendDir === 'up' ? 'text-brand-green' : trendDir === 'down' ? 'text-brand-red' : 'text-gray-400')}>
            {trend}
          </span>
          {meta && <span className="text-[12px] text-gray-400">{meta}</span>}
        </div>
      )}
      {sub && !trend && <div className="text-[12px] text-gray-500 mt-2">{sub}</div>}
      {children}
    </div>
  );
});

export default KpiCard;
