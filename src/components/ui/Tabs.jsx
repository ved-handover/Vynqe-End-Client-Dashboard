import React, { useState } from 'react';
import { cn } from '@/utils/helpers.js';

/**
 * Tabs — pill-tab group.
 * tabs: Array<{ id, label }>
 * defaultTab: id string
 * onChange: (id) => void
 */
export function Tabs({ tabs, defaultTab, onChange, className }) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id);

  const handleClick = (id) => {
    setActive(id);
    onChange?.(id);
  };

  return (
    <div className={cn('flex gap-0.5 bg-gray-100 rounded-btn p-[3px]', className)}>
      {tabs.map(tab => (
        <button
          key={tab.id}
          type="button"
          onClick={() => handleClick(tab.id)}
          className={cn(
            'px-3.5 py-1.5 rounded-[6px] text-[13px] cursor-pointer border-none transition-all duration-150 font-sans',
            active === tab.id
              ? 'bg-white text-gray-800 font-medium shadow-sm'
              : 'text-gray-500 bg-transparent hover:text-gray-800'
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

/**
 * UncontrolledTabBtn — for cases where parent manages state.
 */
export function TabBtn({ active, onClick, children, className }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'px-3.5 py-1.5 rounded-[6px] text-[13px] cursor-pointer border-none transition-all duration-150 font-sans',
        active
          ? 'bg-white text-gray-800 font-medium shadow-sm'
          : 'text-gray-500 bg-transparent hover:text-gray-800',
        className
      )}
    >
      {children}
    </button>
  );
}

export default Tabs;
