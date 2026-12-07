import { lazy } from 'react';

// Lazy-loaded page components for route-based code splitting
export const OverviewPage     = lazy(() => import('@/pages/OverviewPage.jsx'));
export const DecisionsPage    = lazy(() => import('@/pages/DecisionsPage.jsx'));
export const TimelinePage     = lazy(() => import('@/pages/TimelinePage.jsx'));
export const ContextsPage     = lazy(() => import('@/pages/ContextsPage.jsx'));
export const SignalsPage       = lazy(() => import('@/pages/SignalsPage.jsx'));
export const DriftPage         = lazy(() => import('@/pages/DriftPage.jsx'));
export const AuditLogPage      = lazy(() => import('@/pages/AuditLogPage.jsx'));
export const ReportsPage       = lazy(() => import('@/pages/ReportsPage.jsx'));
export const IntegrationsPage  = lazy(() => import('@/pages/IntegrationsPage.jsx'));
export const SettingsPage      = lazy(() => import('@/pages/SettingsPage.jsx'));

export const ROUTES = [
  { path: '/',              element: OverviewPage     },
  { path: '/decisions',     element: DecisionsPage    },
  { path: '/timeline',      element: TimelinePage     },
  { path: '/contexts',      element: ContextsPage     },
  { path: '/signals',       element: SignalsPage       },
  { path: '/drift',         element: DriftPage         },
  { path: '/audit',         element: AuditLogPage      },
  { path: '/reports',       element: ReportsPage       },
  { path: '/integrations',  element: IntegrationsPage  },
  { path: '/settings',      element: SettingsPage      },
];
