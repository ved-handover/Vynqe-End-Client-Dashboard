import React from 'react';
import { cn } from '@/utils/helpers.js';

/**
 * Card — white container with border/shadow.
 */
export const Card = React.memo(function Card({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'bg-white border border-[rgba(0,0,0,0.08)] rounded-card shadow-card',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

/**
 * CardHeader — top section of a card with title/actions row.
 */
export const CardHeader = React.memo(function CardHeader({ className, children }) {
  return (
    <div
      className={cn(
        'flex items-center justify-between px-5 py-[18px] border-b border-[rgba(0,0,0,0.08)]',
        className
      )}
    >
      {children}
    </div>
  );
});

/**
 * CardBody — padded content area.
 */
export const CardBody = React.memo(function CardBody({ className, children }) {
  return (
    <div className={cn('p-5', className)}>
      {children}
    </div>
  );
});

/**
 * CardTitle + CardSubtitle
 */
export function CardTitle({ children, className }) {
  return (
    <span className={cn('text-[13.5px] font-medium text-gray-800', className)}>
      {children}
    </span>
  );
}

export function CardSubtitle({ children, className }) {
  return (
    <span className={cn('text-[12px] text-gray-500 mt-0.5 block', className)}>
      {children}
    </span>
  );
}
