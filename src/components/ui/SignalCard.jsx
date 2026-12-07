import React, { memo } from 'react';
import { cn } from '@/utils/helpers.js';
import Badge from '@/components/ui/Badge.jsx';
import SeverityDot from '@/components/ui/SeverityDot.jsx';

const BORDER_COLORS = {
  High:   'border-l-brand-red',
  Medium: 'border-l-brand-orange',
  Low:    'border-l-brand-blue',
};

const SignalCard = memo(function SignalCard({ signal }) {
  const { type, sev, desc, time, product } = signal;
  return (
    <div
      className={cn(
        'pl-4 pr-4 py-3.5 border-l-[3px] rounded-r-btn bg-white',
        'border-t border-r border-b border-[rgba(0,0,0,0.08)]',
        'mb-2.5 cursor-default transition-shadow hover:shadow-card-md',
        BORDER_COLORS[sev] ?? 'border-l-gray-400'
      )}
    >
      <div className="flex items-center gap-2 mb-1.5">
        <SeverityDot level={sev} />
        <span className="text-[13px] font-medium text-gray-800">{type}</span>
        <Badge variant={sev.toLowerCase()} className="ml-auto">{sev}</Badge>
      </div>
      <div className="text-[12.5px] text-gray-500 leading-[1.5]">{desc}</div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-[11.5px] text-gray-400">{time}</span>
        <span className="text-[10.5px] font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded font-mono">{product}</span>
      </div>
    </div>
  );
});

export default SignalCard;
