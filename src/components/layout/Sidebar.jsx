import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { cn } from '@/utils/helpers.js';
import { NAV_SECTIONS } from '@/constants/navigation.js';
import { useAppStore } from '@/context/appStore.js';
import { getIcon } from '@/utils/iconMap.js';

function NavItem({ item, collapsed }) {
  const location = useLocation();
  const isActive = location.pathname === item.path ||
    (item.path !== '/' && location.pathname.startsWith(item.path));

  const IconComponent = getIcon(item.icon);

  return (
    <NavLink
      to={item.path}
      className={cn(
        'flex items-center gap-2.5 px-2.5 py-[9px] rounded-btn cursor-pointer',
        'text-[13.5px] font-normal transition-all duration-150 whitespace-nowrap overflow-hidden relative',
        'select-none no-underline',
        isActive
          ? 'bg-[rgba(23,78,166,0.25)] text-[#93B4F5] font-medium'
          : 'text-sidebar-text hover:bg-[rgba(255,255,255,0.07)] hover:text-gray-100'
      )}
      title={collapsed ? item.label : undefined}
    >
      {isActive && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-brand-blue rounded-r-[3px]" />
      )}
      {IconComponent && (
        <IconComponent size={18} className="flex-shrink-0 opacity-85" />
      )}
      {!collapsed && (
        <span className="nav-label overflow-hidden">{item.label}</span>
      )}
    </NavLink>
  );
}

export default function Sidebar() {
  const collapsed = useAppStore(s => s.sidebarCollapsed);

  return (
    <nav
      className={cn(
        'flex flex-col h-full bg-sidebar-bg flex-shrink-0 relative z-20 transition-sidebar overflow-hidden',
        collapsed ? 'w-[72px] min-w-[72px]' : 'w-[260px] min-w-[260px]'
      )}
    >
      {/* Header */}
      <div className="px-[18px] py-5 border-b border-[rgba(255,255,255,0.06)] flex items-center gap-3 overflow-hidden whitespace-nowrap">
        <div className="w-[34px] h-[34px] bg-brand-blue rounded-full flex items-center justify-center font-semibold text-[15px] text-white flex-shrink-0 tracking-[-0.5px]">
          
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <div className="text-[11px] text-gray-500 mt-px">Enterprise Platform</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto py-3 px-2.5 sidebar-nav-scroll">
        {NAV_SECTIONS.map(section => (
          <div key={section.label}>
            {!collapsed && (
              <div className="text-[10px] font-semibold tracking-[0.1em] uppercase text-gray-600 px-2.5 mt-[18px] mb-1.5 whitespace-nowrap overflow-hidden">
                {section.label}
              </div>
            )}
            {collapsed && <div className="mt-3" />}
            <div className="flex flex-col gap-0.5">
              {section.items.map(item => (
                <NavItem key={item.id} item={item} collapsed={collapsed} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-2.5 py-3.5 border-t border-[rgba(255,255,255,0.06)] flex items-center gap-2.5 overflow-hidden">
        <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-[12px] font-medium text-gray-300 flex-shrink-0">
          PR
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <div className="text-[13px] font-medium text-gray-50 whitespace-nowrap overflow-hidden text-ellipsis">Pranav R.</div>
            <div className="text-[11px] text-gray-600">Administrator</div>
          </div>
        )}
      </div>
    </nav>
  );
}
