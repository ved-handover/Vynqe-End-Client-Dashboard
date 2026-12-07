import React from 'react';
import { cn } from '@/utils/helpers.js';

const SelectInput = React.memo(function SelectInput({ value, onChange, className, children, ...props }) {
  return (
    <select
      value={value}
      onChange={e => onChange?.(e.target.value)}
      className={cn(
        'px-2.5 py-1.5 border border-[rgba(0,0,0,0.08)] rounded-btn bg-surface-bg',
        'text-gray-700 text-[13px] font-sans cursor-pointer outline-none',
        'focus:border-brand-blue transition-colors',
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
});

export default SelectInput;
