import React, { useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Bell, Search, Upload } from 'lucide-react';
import { useAppStore } from '@/context/appStore.js';
import { ALL_NAV_ITEMS } from '@/constants/navigation.js';
import { notifications } from '@/data/mockData.js';
import Button from '@/components/ui/Button.jsx';

function NotifDropdown({ open, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (open && ref.current && !ref.current.contains(e.target)) onClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open, onClose]);

  return (
    <div
      ref={ref}
      className={`
        absolute right-0 top-[calc(100%+8px)] bg-white border border-[rgba(0,0,0,0.08)]
        rounded-card shadow-[0_8px_24px_rgba(0,0,0,0.12)] min-w-[320px] z-[200] overflow-hidden
        transition-all duration-150
        ${open ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-1.5'}
      `}
    >
      <div className="px-4 py-3.5 border-b border-[rgba(0,0,0,0.08)] text-[13px] font-semibold text-gray-800 flex items-center gap-2">
        Notifications
        <span className="bg-brand-red-light text-brand-red text-[11px] font-medium px-2 py-0.5 rounded-full">3 new</span>
      </div>
      {notifications.map((n, i) => (
        <div key={i} className="px-4 py-3 border-b border-[rgba(0,0,0,0.08)] last:border-0 cursor-pointer hover:bg-surface-bg transition-colors">
          <div className="text-[13px] font-medium text-gray-800 mb-0.5">{n.title}</div>
          <div className="text-[12px] text-gray-500">{n.desc}</div>
          <div className="text-[11px] text-gray-400 mt-0.5">{n.time}</div>
        </div>
      ))}
    </div>
  );
}

export default function Topbar() {
  const toggleSidebar  = useAppStore(s => s.toggleSidebar);
  const notifOpen      = useAppStore(s => s.notifOpen);
  const toggleNotif    = useAppStore(s => s.toggleNotif);
  const setNotifOpen   = useAppStore(s => s.setNotifOpen);
  const showToast      = useAppStore(s => s.showToast);
  const searchQuery    = useAppStore(s => s.searchQuery);
  const setSearchQuery = useAppStore(s => s.setSearchQuery);
  const location       = useLocation();

  const currentItem = ALL_NAV_ITEMS.find(i =>
    i.path === location.pathname ||
    (i.path !== '/' && location.pathname.startsWith(i.path))
  ) ?? ALL_NAV_ITEMS[0];

  const handleSearchKey = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      showToast(`Searching for "${searchQuery}"…`);
    }
  };

  return (
    <header className="h-16 bg-white border-b border-[rgba(0,0,0,0.08)] flex items-center px-7 gap-4 flex-shrink-0 sticky top-0 z-10">
      {/* Sidebar toggle */}
      <button
        type="button"
        onClick={toggleSidebar}
        className="w-[34px] h-[34px] border border-[rgba(0,0,0,0.08)] rounded-btn flex items-center justify-center cursor-pointer bg-transparent text-gray-500 hover:bg-surface-bg hover:text-gray-800 transition-all flex-shrink-0"
        title="Toggle sidebar"
      >
        <Menu size={16} />
      </button>

      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-[13.5px] text-gray-500">
        <span>Vynqe</span>
        <span className="text-gray-400">›</span>
        <span className="text-gray-800 font-medium">{currentItem.label}</span>
      </div>

      {/* Env badge */}
      <div className="px-3 py-[5px] border border-[rgba(0,0,0,0.08)] rounded-btn text-[12px] text-gray-500 bg-surface-bg cursor-pointer flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
        Production
        <span className="text-gray-400 ml-0.5">▾</span>
      </div>

      <div className="flex-1" />

      {/* Global search */}
      <div className="flex items-center gap-2 bg-surface-bg border border-[rgba(0,0,0,0.08)] rounded-btn px-3 py-1.5 w-60">
        <Search size={13} className="text-gray-400 flex-shrink-0" />
        <input
          type="text"
          placeholder="Search decisions, contexts…"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          onKeyDown={handleSearchKey}
          className="border-none bg-transparent outline-none text-[13px] text-gray-800 w-full font-sans placeholder:text-gray-400"
        />
      </div>

      {/* Export */}
      <Button variant="secondary" size="sm" onClick={() => showToast('Preparing export… Download will start shortly.')}>
        <Upload size={13} />
        Export
      </Button>

      {/* Notifications */}
      <div className="relative">
        <button
          type="button"
          onClick={toggleNotif}
          className="w-[34px] h-[34px] border border-[rgba(0,0,0,0.08)] rounded-btn flex items-center justify-center cursor-pointer bg-transparent text-gray-500 hover:bg-surface-bg transition-all relative"
          title="Notifications"
        >
          <Bell size={15} />
          <span className="absolute top-[5px] right-[5px] w-2 h-2 bg-brand-red rounded-full border-[1.5px] border-white" />
        </button>
        <NotifDropdown open={notifOpen} onClose={() => setNotifOpen(false)} />
      </div>

      {/* Profile */}
      <div className="flex items-center gap-2 px-2.5 py-[5px] border border-[rgba(0,0,0,0.08)] rounded-btn cursor-pointer hover:bg-surface-bg transition-all">
        <div className="w-[26px] h-[26px] rounded-full bg-brand-blue flex items-center justify-center text-[11px] font-semibold text-white">
          PR
        </div>
        <span className="text-[13px] font-medium text-gray-800">Pranav</span>
        <span className="text-gray-400 text-[12px]">▾</span>
      </div>
    </header>
  );
}
