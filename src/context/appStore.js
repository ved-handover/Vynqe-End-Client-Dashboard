import { create } from 'zustand';

export const useAppStore = create((set) => ({
  // Sidebar state
  sidebarCollapsed: false,
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

  // Toast notification
  toast: null,
  showToast: (message) => {
    set({ toast: message });
    setTimeout(() => set({ toast: null }), 2800);
  },

  // Notifications dropdown
  notifOpen: false,
  setNotifOpen: (open) => set({ notifOpen: open }),
  toggleNotif: () => set((s) => ({ notifOpen: !s.notifOpen })),

  // Global search query
  searchQuery: '',
  setSearchQuery: (q) => set({ searchQuery: q }),
}));
