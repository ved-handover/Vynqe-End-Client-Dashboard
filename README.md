# Vynqe Enterprise Decision Continuity Platform
live url : https://vynqe-end-client-dashboard.vercel.app/

Vynqe is a browser-based enterprise dashboard prototype for reviewing decision activity, operational signals, context data, workflow continuity, and product stability. It presents a consistent workspace for operational teams to inspect decision records and trace them through a mock lifecycle.

> **Project status:** This repository currently contains a front-end demonstration. The screens are populated with local mock data; there is no backend/API integration, authentication, durable settings storage, or real export implementation.

## Contents

- [What the application does](#what-the-application-does)
- [Technology stack](#technology-stack)
- [Getting started](#getting-started)
- [Available commands](#available-commands)
- [Application navigation](#application-navigation)
- [Project structure](#project-structure)
- [How the application is organized](#how-the-application-is-organized)
- [Data and state](#data-and-state)
- [Shared UI and visual system](#shared-ui-and-visual-system)
- [Current behavior and prototype limitations](#current-behavior-and-prototype-limitations)
- [Extending the project](#extending-the-project)
- [Production-readiness considerations](#production-readiness-considerations)

## What the application does

The dashboard models an operational decision-continuity platform. Its UI groups related work into three areas:

- **Workspace:** a high-level health overview, decision records, a decision timeline, and inspectable decision contexts.
- **Operations:** anomaly and process signals, product/segment drift and stability, and a chronological audit trail.
- **System:** report cards, integration health cards, and platform preference controls.

The overview combines mock decision counts, product health, signals, a weekly chart, a continuity flow, and recent audit events. Individual pages provide more focused views, such as a filterable decision table or context inspector.

## Technology stack

| Area | Technology |
| --- | --- |
| UI | React 18 with JSX |
| Development server and bundler | Vite 5 |
| Routing | React Router 6 |
| Shared client state | Zustand 4 |
| Charts | Recharts 2 |
| Motion | Framer Motion 11 |
| Icons | Lucide React |
| Styling | Tailwind CSS 3, PostCSS, and Autoprefixer |
| Class-name composition | `clsx` (re-exported as `cn`) |

The project uses native JavaScript/JSX. `jsconfig.json` configures editor/compiler path resolution; TypeScript is not used for application source.

## Getting started

### Prerequisites

- Node.js 18 or newer (required by the Vite 5 toolchain).
- npm.

### Install and run

From the project root:

```bash
npm ci
npm run dev
```

Vite prints a local development URL in the terminal (normally `http://localhost:5173`). Open that URL in a browser. The development server supports hot module replacement.

To create and serve a production build locally:

```bash
npm run build
npm run preview
```

The production bundle is written to `dist/`. `npm run preview` serves that already-built bundle; run the build first when you need to preview recent source changes.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite's local development server. |
| `npm run build` | Create the optimized production bundle in `dist/`. |
| `npm run preview` | Serve the built bundle locally for a production-style check. |
| `npm run lint` | Run the ESLint command declared in `package.json`. An ESLint configuration file is not currently present in the project tree, so this command may require ESLint configuration before it can run successfully. |

There is no test script or test suite configured in `package.json`.

## Application navigation

| Route | Page | Purpose |
| --- | --- | --- |
| `/` | Overview | Enterprise/client health summary, KPIs, decision chart, signals, continuity flow, product state, and recent audit trail. |
| `/decisions` | Decisions | Search, filter, sort, paginate, and inspect decision records. |
| `/timeline` | Decision Timeline | Weekly decision-volume chart, summary KPIs, and period validation table. |
| `/contexts` | Contexts | Search context records and inspect their fields, conditions, explanation, flow reference, and stability. |
| `/signals` | Signals | Browse operational signals by category. |
| `/drift` | Drift & Stability | Review stability trends, segment variance, approval/rejection drift, and product rankings. |
| `/audit` | Audit Log | Browse audit events with event-type and actor filters. |
| `/reports` | Reports | View available report descriptions and mock download/regeneration actions. |
| `/integrations` | Integrations | View mock connected-system health and mock connection/configuration actions. |
| `/settings` | Settings | Interact with demonstration access-control, preference, and notification settings. |

Routes are declared in `src/routes/index.jsx` and loaded lazily. `src/App.jsx` places each route inside the shared `AppLayout`. There is currently no explicit not-found route.

## Project structure

```text
.
├── index.html                     # HTML entry point, metadata, fonts, and root element
├── .gitignore                     # Excludes generated output, dependencies, and local env files
├── package.json                   # Scripts and dependency manifest
├── package-lock.json              # npm dependency lockfile
├── jsconfig.json                  # Editor settings and @/* source alias
├── vite.config.js                 # Vite, React plugin, alias, and vendor chunking
├── tailwind.config.js             # Tailwind content paths and theme extensions
├── postcss.config.js              # Tailwind and Autoprefixer plugins
├── src/
│   ├── main.jsx                   # React DOM bootstrap, router, and global styles
│   ├── App.jsx                    # Route outlet composition
│   ├── routes/
│   │   └── index.jsx              # Lazy page imports and route table
│   ├── components/
│   │   ├── charts/
│   │   │   ├── DecisionBarChart.jsx
│   │   │   ├── DriftMiniChart.jsx
│   │   │   ├── MiniLineChart.jsx
│   │   │   ├── MiniSparkline.jsx
│   │   │   └── StabilityLineChart.jsx
│   │   ├── drawers/
│   │   │   └── DecisionDrawer.jsx
│   │   ├── layout/
│   │   │   ├── AppLayout.jsx
│   │   │   ├── PageHeader.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Topbar.jsx
│   │   ├── tables/
│   │   │   └── DataTable.jsx
│   │   └── ui/
│   │       ├── Badge.jsx
│   │       ├── Button.jsx
│   │       ├── Card.jsx
│   │       ├── EmptyState.jsx
│   │       ├── KpiCard.jsx
│   │       ├── Pagination.jsx
│   │       ├── ProgressBar.jsx
│   │       ├── SelectInput.jsx
│   │       ├── SeverityDot.jsx
│   │       ├── SignalCard.jsx
│   │       ├── StatusChip.jsx
│   │       ├── Tabs.jsx
│   │       ├── TextInput.jsx
│   │       ├── Timeline.jsx
│   │       ├── Toast.jsx
│   │       └── Toggle.jsx
│   ├── constants/
│   │   ├── navigation.js          # Sidebar section and route metadata
│   │   └── tokens.js              # Color variants and shared UI/chart constants
│   ├── context/
│   │   └── appStore.js            # Zustand store for app-shell state and toast messages
│   ├── data/
│   │   ├── mockData.js            # Shared operational, chart, signal, and report fixtures
│   │   ├── decisions.js           # Generated decision records
│   │   ├── contexts.js            # Context records derived from products
│   │   └── clientBankMockData.js  # Mock bank/client-to-product and signal assignments
│   ├── hooks/
│   │   ├── useDecisions.js        # Decision filtering, sorting, and pagination
│   │   └── useAuditFilter.js      # Audit event filtering
│   ├── pages/
│   │   ├── AuditLogPage.jsx
│   │   ├── ContextsPage.jsx
│   │   ├── DecisionsPage.jsx
│   │   ├── DriftPage.jsx
│   │   ├── IntegrationsPage.jsx
│   │   ├── OverviewPage.jsx
│   │   ├── ReportsPage.jsx
│   │   ├── SettingsPage.jsx
│   │   ├── SignalsPage.jsx
│   │   └── TimelinePage.jsx
│   ├── styles/
│   │   └── globals.css            # Tailwind layers and global styles
│   ├── utils/
│   │   ├── helpers.js             # Class composition and semantic style helpers
│   │   └── iconMap.js             # Lucide icon-name mapping
│   └── lib/                       # Empty placeholder directory
└── dist/                          # Generated build output; recreated by `npm run build`
```

`src/lib/` is present but currently contains no source files. The generated `dist/` directory is build output, not the source of truth; edit files under `src/` and rebuild instead.

## How the application is organized

### Startup and shell

1. `index.html` provides the `#root` mount node and loads `/src/main.jsx`.
2. `src/main.jsx` mounts React, enables `React.StrictMode`, wraps the app in `BrowserRouter`, and imports `globals.css`.
3. `src/App.jsx` renders the route table inside the shared layout route.
4. `src/components/layout/AppLayout.jsx` renders the sidebar and topbar around the active route. The route content is inside `Suspense` with a small loading fallback because page components are lazy-loaded. The global toast is mounted at the shell level.

The topbar derives its breadcrumb from the current route and provides sidebar collapse, a notification dropdown, a global search field, an export action, and a profile display. The sidebar is generated from `NAV_SECTIONS`, so navigation labels, icons, and paths are configured in one place.

### Page responsibilities

- **Overview:** derives a selected client's product and signal lists from mock client assignments. Some displayed metrics are derived from those products, while several totals, trends, flow diagrams, and time controls are illustrative/static.
- **Decisions:** delegates filtering, sorting, and page slicing to `useDecisions`. Selecting a row opens `DecisionDrawer`, which shows the record, a flow snapshot, demonstration system conditions, and a simplified traceability timeline.
- **Timeline:** presents the shared weekly fixture as both a grouped chart and a tabular breakdown. Period tabs currently do not change the fixture.
- **Contexts:** searches context name and ID, then presents the selected context's input fields, system conditions, explanation, flow reference, stability, and status.
- **Signals:** filters all signal fixtures by category (`drift`, `missing`, `interrupted`, or `invalid`).
- **Drift & Stability:** derives approval/rejection percentages from weekly decision totals and ranks products by stability. Several KPI labels and descriptive comparisons are fixed demo copy.
- **Audit Log:** filters the audit fixture by event type and actor through `useAuditFilter`.
- **Reports, Integrations, Settings:** show mock records or local controls. Their action handlers demonstrate feedback with toast messages rather than calling external services.

### Shared components

The reusable UI layer in `src/components/ui/` includes:

- `Card`, `CardHeader`, `CardBody`, `CardTitle`, and `CardSubtitle` for common content panels.
- `Button`, `SelectInput`, `TextInput`, `Toggle`, and `Tabs` for controls.
- `Badge`, `StatusChip`, `SeverityDot`, and `ProgressBar` for state and health visualization.
- `KpiCard`, `SignalCard`, `Timeline`, `Pagination`, and `EmptyState` for common dashboard patterns.
- `Toast` for transient app-wide feedback.

`src/components/tables/DataTable.jsx` is a generic table primitive. Some pages currently render their own tables to fit page-specific behavior.

### Charts and motion

Chart components in `src/components/charts/` encapsulate Recharts visualizations (decision volume, stability, and drift) and small decorative SVG/bar sparklines. Page entrances and some lists use Framer Motion. These are presentation components; they do not fetch or calculate live server data.

### Styling and icon conventions

Tailwind scans `index.html` and the files under `src/`. `tailwind.config.js` defines the brand palette, sidebar/surface colors, font families, shadows, and radii. `globals.css` supplies base sizing, typography, scrollbar styles, and a few small component utilities.

Use the `@/` alias for imports from `src/` (for example, `@/components/ui/Card.jsx`). Icon names used in data/navigation are resolved through `src/utils/iconMap.js`.

## Data and state

### Mock data sources

All current dashboard content is local:

- `src/data/mockData.js` contains weekly decision/stability data, products, segment variances, audit events, signals, reports, integrations, verification metrics, lifecycle examples, and notification examples.
- `src/data/decisions.js` creates 120 deterministic-looking decision rows from repeating type, segment, outcome, status, product, and flow patterns. Record dates and times are generated from each row's index. No API is called.
- `src/data/contexts.js` maps product fixtures into context fixtures and assigns demonstration fields/conditions.
- `src/data/clientBankMockData.js` defines the banks and mock product/signal assignments used by the Overview client selector.

The records are suitable for exercising the UI, not for operational reporting. Keep real customer, credential, or regulated data out of these fixtures.

### State boundaries

- `src/context/appStore.js` contains Zustand state shared by the shell: whether the sidebar is collapsed, toast text, whether the notification dropdown is open, and the global search string.
- `useDecisions` owns page-local decision filters, sort column/direction, and current page.
- `useAuditFilter` owns the audit page's type and actor filters.
- The other page-level selections (for example, active Overview client, active Signals tab, and selected Context) use React component state.

The store does not persist to local storage or a server. Reloading the page resets the UI state.

## Shared UI and visual system

The palette and semantic style maps are centralized in `src/constants/tokens.js`. Stability helpers in `src/utils/helpers.js` use these thresholds:

- **Stable:** 90% or above.
- **Drifting:** 83% through 89%.
- **Alert:** below 83%.

Status chips use the decision-flow states `Verified`, `Incomplete`, and `Interrupted`. Signal severity uses `High`, `Medium`, and `Low`. Tailwind classes provide responsive layouts, including narrower multi-column grids at the configured breakpoints.

## Current behavior and prototype limitations

The current UI is interactive in places, but interactions should not be mistaken for production functionality:

- There are no `fetch`/Axios calls, backend clients, WebSockets, environment-driven API endpoints, authentication flows, or persistence.
- Export, report download/regeneration, integration connection/configuration, and report generation buttons show toast messages only; no file is created or downloaded.
- Global search stores the text in Zustand and displays a toast on Enter. It does not search the app's records. Decision-page search is separate and does filter the decision fixture.
- Decision search matches ID, decision type, and segment. Type and status filters work. The date input updates filter state, but the current filter hook does not apply the date value to the result set.
- The Overview client selector changes the product/signal slice and some derived KPI values. Other Overview figures and its period tabs are not fully data-driven. The audit trail's client-specific filtering is placeholder logic rather than a reliable bank-to-event relationship.
- The Timeline period controls currently leave the chart and table on the same weekly data.
- Settings toggles change only their local component state and show toast feedback. Text/select controls are not saved to a durable preference store.
- The topbar's “Production” environment badge and profile are static UI, not an environment selector or signed-in identity.
- `index.html` references `/vynqe-icon.svg`, but no matching icon asset is present in the current project tree.

These are appropriate assumptions for a UI prototype. Replace them with explicit domain/API behavior before using the dashboard as an operational system.

## Extending the project

### Add a page

1. Create a component under `src/pages/`.
2. Add a lazy import and route entry to `src/routes/index.jsx`.
3. Add the page to the relevant section in `src/constants/navigation.js`.
4. Use the existing layout and shared UI components for consistent styling.

### Add or change displayed data

Update the relevant fixture in `src/data/` and keep its shape aligned with the component that consumes it. For decision records, preserve the fields used by the table and `DecisionDrawer` (`id`, `type`, `timestamp`, `segment`, `outcome`, `status`, `confidence`, `product`, and `flow`). For contexts, see the object shape assembled in `src/data/contexts.js`.

### Connect real services

Before wiring a backend, define typed/validated response shapes and loading, empty, and error states. Replace mock fixture imports with a service/data-access layer, configure environment-specific endpoints, and ensure exports and settings reflect confirmed server outcomes rather than optimistic toast messages. Do not put secrets in Vite client-side environment variables; anything bundled for the browser is public.

## Production-readiness considerations

This repository is a front-end prototype and should not be treated as a production control plane without additional work. At minimum, a production implementation would need:

- Authenticated API integration and server-enforced authorization for every sensitive action.
- Real persistence and validation for settings, filters if required, and configuration changes.
- Actual report/export generation with clear success and failure handling.
- Real integration health checks and safe connection management.
- Accurate client/account data scoping and audit-event relationships.
- Meaningful date/time handling, pagination against real data, and error/empty/loading states for network operations.
- Accessibility and responsive-viewport review for interactive widgets and wide tables.
- Automated lint/test configuration and tests around data transformations and user-critical workflows.
