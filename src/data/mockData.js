// Timeline weekly data with lifecycle transitions
export const timelineData = [
  { t: 'W1', approved: 312, rejected: 48,  escalated: 22, stability: 88, verifiedFlows: 268, interruptedFlows: 8, invalidTransitions: 2 },
  { t: 'W2', approved: 298, rejected: 61,  escalated: 18, stability: 84, verifiedFlows: 251, interruptedFlows: 12, invalidTransitions: 3 },
  { t: 'W3', approved: 344, rejected: 39,  escalated: 25, stability: 91, verifiedFlows: 304, interruptedFlows: 6, invalidTransitions: 1 },
  { t: 'W4', approved: 388, rejected: 52,  escalated: 30, stability: 89, verifiedFlows: 348, interruptedFlows: 9, invalidTransitions: 2 },
  { t: 'W5', approved: 362, rejected: 44,  escalated: 19, stability: 93, verifiedFlows: 337, interruptedFlows: 4, invalidTransitions: 1 },
  { t: 'W6', approved: 401, rejected: 37,  escalated: 14, stability: 96, verifiedFlows: 389, interruptedFlows: 3, invalidTransitions: 0 },
  { t: 'W7', approved: 419, rejected: 55,  escalated: 21, stability: 92, verifiedFlows: 378, interruptedFlows: 7, invalidTransitions: 2 },
  { t: 'W8', approved: 433, rejected: 42,  escalated: 16, stability: 94, verifiedFlows: 413, interruptedFlows: 5, invalidTransitions: 1 },
];

// Products
export const products = [
  { id: 'ms-4', name: 'Campaign-to-Conversion Attribution',   flows: 88, stability: 94, status: 'stable'   },
  { id: 'ec-1', name: 'Messaging-to-Revenue Attribution',     flows: 76, stability: 91, status: 'stable'   },
  { id: 'ms-2', name: 'Microsite Engagement Intelligence',    flows: 63, stability: 87, status: 'drifting'  },
  { id: 'ec-5', name: 'Behavioral Decision Context',          flows: 55, stability: 82, status: 'drifting'  },
  { id: 'ms-5', name: 'Decision Transparency',                flows: 49, stability: 96, status: 'stable'   },
  { id: 'ec-3', name: 'Checkout Experience Insight',          flows: 41, stability: 79, status: 'alert'     },
];

// Segment variances
export const segmentVariances = [
  { name: 'Enterprise',  stability: 96, delta: '+2.1%' },
  { name: 'Healthcare',  stability: 91, delta: '+0.8%' },
  { name: 'Financial',   stability: 89, delta: '-1.2%' },
  { name: 'Education',   stability: 86, delta: '+0.4%' },
  { name: 'SMB',         stability: 84, delta: '-0.7%' },
  { name: 'Government',  stability: 82, delta: '-2.3%' },
  { name: 'Consumer',    stability: 79, delta: '-4.1%' },
];

// Audit events
export const auditEvents = [
  { time: 'Today 09:14',     type: 'Flow Validation', category: 'flow',   actor: 'System', desc: 'Batch of 412 decision flows re-validated after policy refresh. All records now compliant.' },
  { time: 'Today 08:52',     type: 'Policy Change',   category: 'policy', actor: 'Admin',  desc: 'Escalation threshold updated from 0.72 → 0.78 confidence floor. Affects 3 active products.' },
  { time: 'Today 07:30',     type: 'Rule Update',     category: 'rule',   actor: 'System', desc: "Segment filter for 'Government/Military' adjusted — 3 rules modified, 1 deprecated." },
  { time: 'Today 06:15',     type: 'Flow Validation', category: 'flow',   actor: 'System', desc: 'Scheduled validation of ec-3 context payload. 2 fields flagged as missing.' },
  { time: 'Yesterday 18:44', type: 'System Change',   category: 'system', actor: 'Deploy', desc: 'Model artifact reloaded — v2.1.4 → v2.2.0. 83% macro F1 score confirmed.' },
  { time: 'Yesterday 15:20', type: 'Policy Change',   category: 'policy', actor: 'Admin',  desc: 'Confidence floor override applied to Healthcare segment — temporary policy exception.' },
  { time: 'Yesterday 11:08', type: 'Rule Update',     category: 'rule',   actor: 'Admin',  desc: 'Approval rule priority reordered. Rules 04, 07, 12 elevated to P1.' },
  { time: 'Yesterday 09:00', type: 'Flow Validation', category: 'flow',   actor: 'System', desc: 'Weekly stability audit completed. 92% overall score — above 90% target.' },
  { time: '2 days ago',      type: 'System Change',   category: 'system', actor: 'Deploy', desc: 'Database schema migration completed. Audit log partition extended by 6 months.' },
  { time: '2 days ago',      type: 'Policy Change',   category: 'policy', actor: 'Admin',  desc: 'New exclusion list applied for Consumer segment — 14 product codes added.' },
];

// Signals
export const allSignals = [
  { type: 'Interrupted Flow',    category: 'interrupted', sev: 'High',   product: 'ms-4', time: '4m ago',    desc: 'Decision chain broken at validation stage — ms-4 → ec-1. Requires immediate review.' },
  { type: 'Invalid Transition',  category: 'invalid',     sev: 'High',   product: 'ec-3', time: '12m ago',   desc: 'State jump from Created → Finalized without Reviewed step in ec-3.' },
  { type: 'Missing Context',     category: 'missing',     sev: 'Medium', product: 'ec-3', time: '37m ago',   desc: 'ec-3 context payload incomplete — 2 required fields absent (device_type, region).' },
  { type: 'Drift Detected',      category: 'drift',       sev: 'Medium', product: 'ec-5', time: '1h ago',    desc: 'Approval pattern shifted +14% from 28-day baseline. ec-5 primary driver.' },
  { type: 'Stability Decrease',  category: 'drift',       sev: 'Low',    product: 'ms-2', time: '3h ago',    desc: 'Session continuity score dropped below threshold (ms-2, score: 84).' },
  { type: 'Missing Validation',  category: 'missing',     sev: 'Medium', product: 'ec-1', time: '5h ago',    desc: 'Confidence score absent in 18 decision records (batch ec-1-2025-07-01).' },
  { type: 'Invalid Transition',  category: 'invalid',     sev: 'Low',    product: 'ms-5', time: '6h ago',    desc: 'Context state returned to Created after Validated state in ms-5.' },
  { type: 'Interrupted Flow',    category: 'interrupted', sev: 'High',   product: 'ec-3', time: '8h ago',    desc: 'Batch interrupted during validation — 14 decisions pending resolution.' },
  { type: 'Drift Detected',      category: 'drift',       sev: 'Low',    product: 'ec-5', time: 'Yesterday', desc: 'Rejection rate variance +8.1% — within acceptable but monitor required.' },
  { type: 'Missing Context',     category: 'missing',     sev: 'Low',    product: 'ms-4', time: 'Yesterday', desc: '4 records missing prior_decisions field — defaulted to empty array.' },
];

// Reports
export const reports = [
  { name: 'Weekly Decision Stability Report', desc: 'Aggregate stability scores and drift analysis across all 12 products',           format: 'PDF',  lastGen: 'Today 08:00',   icon: 'barChart3' },
  { name: 'Decision Volume Summary',           desc: 'Weekly decision counts by type, segment, and outcome with trend comparison',    format: 'XLSX', lastGen: 'Today 08:00',   icon: 'trendingUp' },
  { name: 'Audit Log Export',                  desc: 'Complete operational event trail for compliance and traceability',               format: 'CSV',  lastGen: 'Today 09:15',   icon: 'clipboard' },
  { name: 'Signal Summary Report',             desc: 'Active signals grouped by severity with resolution status',                     format: 'PDF',  lastGen: 'Yesterday',      icon: 'zap' },
  { name: 'Product Health Dashboard',          desc: 'Per-product stability, flow completion, and drift metrics',                     format: 'PDF',  lastGen: 'Yesterday',      icon: 'building2' },
  { name: 'Compliance Review Pack',            desc: 'Decision traceability export for regulatory review (ISO/SOC2)',                 format: 'ZIP',  lastGen: '2 days ago',     icon: 'lock' },
];

// Integrations
export const integrations = [
  { name: 'PostgreSQL (Primary)',  type: 'Database',                   icon: 'database',  health: 'Healthy',  sync: 'Live',    lastSync: 'Just now', status: 'green'  },
  { name: 'Snowflake Warehouse',   type: 'Analytics Data Warehouse',  icon: 'cloud',  health: 'Healthy',  sync: 'Synced',  lastSync: '5m ago',   status: 'green'  },
  { name: 'Kafka Event Stream',    type: 'Event Bus',                  icon: 'zap',  health: 'Healthy',  sync: 'Live',    lastSync: 'Just now', status: 'green'  },
  { name: 'Segment CDP',           type: 'Customer Data Platform',     icon: 'circle',  health: 'Degraded', sync: 'Partial', lastSync: '18m ago',  status: 'orange' },
  { name: 'Salesforce CRM',        type: 'CRM Integration',            icon: 'cloud',  health: 'Healthy',  sync: 'Synced',  lastSync: '10m ago',  status: 'green'  },
  { name: 'Splunk SIEM',           type: 'Security & Monitoring',      icon: 'search',  health: 'Healthy',  sync: 'Live',    lastSync: '2m ago',   status: 'green'  },
];

// Verification Coverage Metrics
export const verificationMetrics = {
  overallCoverage: 87,
  trend: '+3.2%',
  verifiedFlows: 2840,
  incompleteFlows: 312,
  interruptedFlows: 48,
  invalidTransitions: 12,
};

// Verification by Source
export const verificationBySource = [
  { source: 'PostgreSQL (Primary)',   coverage: 94, verified: 1204, incomplete: 48,  interrupted: 8 },
  { source: 'Snowflake Warehouse',    coverage: 89, verified: 980,  incomplete: 98,  interrupted: 12 },
  { source: 'Kafka Event Stream',     coverage: 91, verified: 652,  incomplete: 51,  interrupted: 18 },
  { source: 'Segment CDP',            coverage: 74, verified: 4,    incomplete: 115, interrupted: 10 },
];

// Verification by User/Team
export const verificationByUser = [
  { user: 'System (Automated)',  coverage: 92, verified: 2104, incomplete: 156, interrupted: 24 },
  { user: 'Admin Team',          coverage: 81, verified: 512,  incomplete: 98,  interrupted: 18 },
  { user: 'Data Team',           coverage: 76, verified: 224,  incomplete: 58,  interrupted: 6 },
];

// Lifecycle snapshot for decisions
export const lifecycleData = {
  'DEC-2025-001': {
    id: 'DEC-2025-001',
    journey: [
      { state: 'Created',    timestamp: '2025-01-15T09:00:00Z', verified: true, actor: 'System' },
      { state: 'Context Loaded', timestamp: '2025-01-15T09:01:00Z', verified: true, actor: 'System' },
      { state: 'Validated',  timestamp: '2025-01-15T09:02:00Z', verified: true, actor: 'System' },
      { state: 'Reviewed',   timestamp: '2025-01-15T09:05:00Z', verified: true, actor: 'Admin' },
      { state: 'Finalized',  timestamp: '2025-01-15T09:06:00Z', verified: true, actor: 'System' },
    ],
    previousState: 'Created',
    nextConfirmedState: 'Finalized',
    checkpointId: 'CHK-88472',
    flowStatus: 'Verified',
  },
  'DEC-2025-002': {
    id: 'DEC-2025-002',
    journey: [
      { state: 'Created',    timestamp: '2025-01-15T10:00:00Z', verified: true, actor: 'System' },
      { state: 'Context Loaded', timestamp: '2025-01-15T10:02:00Z', verified: true, actor: 'System' },
      { state: 'Validated',  timestamp: '2025-01-15T10:04:00Z', verified: false, actor: 'System' },
    ],
    previousState: 'Context Loaded',
    nextConfirmedState: null,
    checkpointId: 'CHK-88473',
    flowStatus: 'Incomplete',
  },
};

// Lifecycle drift data
export const lifecycleDriftData = [
  { t: 'W1', driftScore: 12, validTransitions: 340, invalidTransitions: 2, avgTimeToFinalize: 8.2 },
  { t: 'W2', driftScore: 14, validTransitions: 377, invalidTransitions: 3, avgTimeToFinalize: 8.5 },
  { t: 'W3', driftScore: 8,  validTransitions: 408, invalidTransitions: 1, avgTimeToFinalize: 7.9 },
  { t: 'W4', driftScore: 11, validTransitions: 470, invalidTransitions: 2, avgTimeToFinalize: 8.3 },
  { t: 'W5', driftScore: 6,  validTransitions: 425, invalidTransitions: 1, avgTimeToFinalize: 7.6 },
  { t: 'W6', driftScore: 4,  validTransitions: 452, invalidTransitions: 0, avgTimeToFinalize: 7.2 },
  { t: 'W7', driftScore: 9,  validTransitions: 495, invalidTransitions: 2, avgTimeToFinalize: 8.0 },
  { t: 'W8', driftScore: 5,  validTransitions: 491, invalidTransitions: 1, avgTimeToFinalize: 7.7 },
];

// Verification Markers
export const verificationMarkers = [
  { id: 'VM-001', product: 'ms-4', status: 'verified', createdAt: '2025-01-15T09:06:00Z', flowsLinked: 88 },
  { id: 'VM-002', product: 'ec-1', status: 'verified', createdAt: '2025-01-15T10:30:00Z', flowsLinked: 76 },
  { id: 'VM-003', product: 'ms-2', status: 'interrupted', createdAt: '2025-01-15T11:15:00Z', flowsLinked: 52 },
  { id: 'VM-004', product: 'ec-5', status: 'incomplete', createdAt: '2025-01-15T12:00:00Z', flowsLinked: 43 },
  { id: 'VM-005', product: 'ms-5', status: 'verified', createdAt: '2025-01-15T13:45:00Z', flowsLinked: 49 },
  { id: 'VM-006', product: 'ec-3', status: 'interrupted', createdAt: '2025-01-15T14:20:00Z', flowsLinked: 28 },
];

// Notifications
export const notifications = [
  { title: 'Interrupted Flow Detected',  desc: 'Decision chain broken at ms-4 → ec-1', time: '4 minutes ago' },
  { title: 'Invalid State Transition',   desc: 'ec-3 jumped from Created → Finalized',  time: '19 minutes ago' },
  { title: 'Stability Score Alert',      desc: 'ec-3 stability dropped below 80%',       time: '1 hour ago' },
];
