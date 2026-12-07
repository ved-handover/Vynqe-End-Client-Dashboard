import React from 'react';
import { cn } from '@/utils/helpers.js';

const TextInput = React.memo(function TextInput({ className, ...props }) {
  return (
    <input
      className={cn(
        'px-3 py-[7px] border border-[rgba(0,0,0,0.08)] rounded-btn text-[13px]',
        'text-gray-800 font-sans bg-white outline-none',
        'focus:border-brand-blue transition-colors',
        className
      )}
      {...props}
    />
  );
});

export default TextInput;
