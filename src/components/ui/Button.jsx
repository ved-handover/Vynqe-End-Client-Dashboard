import React from 'react';
import { cn } from '@/utils/helpers.js';

const VARIANTS = {
  primary:   'bg-brand-blue text-white border border-brand-blue hover:bg-brand-blue-mid',
  secondary: 'bg-white text-gray-700 border border-[rgba(0,0,0,0.08)] hover:bg-surface-bg',
  ghost:     'bg-transparent text-gray-500 border border-transparent hover:bg-surface-bg',
};

const SIZES = {
  sm: 'px-2.5 py-1 text-[12px]',
  md: 'px-3.5 py-[7px] text-[13px]',
  lg: 'px-5 py-2 text-[14px]',
};

/**
 * Button — reusable button primitive.
 * variant: 'primary' | 'secondary' | 'ghost'
 * size: 'sm' | 'md' | 'lg'
 */
const Button = React.memo(function Button({
  variant = 'secondary',
  size = 'md',
  className,
  children,
  onClick,
  disabled,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-btn font-medium cursor-pointer transition-all duration-150 whitespace-nowrap font-sans',
        VARIANTS[variant],
        SIZES[size],
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
});

export default Button;
