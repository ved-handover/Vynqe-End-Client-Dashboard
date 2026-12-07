// Config-driven navigation — single source of truth for sidebar
export const NAV_SECTIONS = [
  {
    label: 'Workspace',
    items: [
      { id: 'overview',   label: 'Overview',          icon: 'layoutGrid', path: '/' },
      { id: 'decisions',  label: 'Decisions',         icon: 'checkSquare', path: '/decisions' },
      { id: 'timeline',   label: 'Decision Timeline', icon: 'clock', path: '/timeline' },
      { id: 'contexts',   label: 'Contexts',          icon: 'layers', path: '/contexts' },
    ],
  },
  {
    label: 'Operations',
    items: [
      { id: 'signals',      label: 'Signals',          icon: 'alertCircle', path: '/signals' },
      { id: 'drift',        label: 'Drift & Stability', icon: 'zap', path: '/drift' },
      { id: 'audit',        label: 'Audit Log',        icon: 'fileText', path: '/audit' },
    ],
  },
  {
    label: 'System',
    items: [
      { id: 'reports',      label: 'Reports',       icon: 'fileText', path: '/reports' },
      { id: 'integrations', label: 'Integrations',  icon: 'plus', path: '/integrations' },
      { id: 'settings',     label: 'Settings',      icon: 'settings', path: '/settings' },
    ],
  },
];

export const ALL_NAV_ITEMS = NAV_SECTIONS.flatMap(s => s.items);
