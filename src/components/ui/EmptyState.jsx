import React from 'react';
import { FileText } from 'lucide-react';
import { getIcon } from '@/utils/iconMap.js';

export default function EmptyState({ icon = 'fileText', text = 'No data available' }) {
  let IconComponent = null;
  
  // If icon is a string icon name, get the component
  if (typeof icon === 'string') {
    IconComponent = getIcon(icon);
  }

  return (
    <div className="text-center py-16 px-5 text-gray-400">
      <div className="text-4xl opacity-40 mb-3 flex justify-center">
        {IconComponent ? <IconComponent size={40} /> : icon}
      </div>
      <div className="text-sm">{text}</div>
    </div>
  );
}
