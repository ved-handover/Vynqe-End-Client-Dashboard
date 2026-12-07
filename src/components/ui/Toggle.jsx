import React, { useState } from 'react';
import { cn } from '@/utils/helpers.js';
import { useAppStore } from '@/context/appStore.js';

/**
 * Toggle — animated on/off switch.
 */
const Toggle = React.memo(function Toggle({ defaultOn = false, onChange, label }) {
  const [on, setOn] = useState(defaultOn);
  const showToast   = useAppStore(s => s.showToast);

  const handle = () => {
    const next = !on;
    setOn(next);
    onChange?.(next);
    showToast(next ? 'Setting enabled' : 'Setting disabled');
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={handle}
      className={cn(
        'relative w-11 h-6 rounded-full transition-colors duration-200 flex-shrink-0 focus:outline-none',
        on ? 'bg-brand-blue' : 'bg-gray-200'
      )}
    >
      <span
        className={cn(
          'absolute top-[3px] left-[3px] w-[18px] h-[18px] rounded-full bg-white shadow-sm transition-transform duration-200',
          on ? 'translate-x-5' : 'translate-x-0'
        )}
      />
    </button>
  );
});

export default Toggle;
