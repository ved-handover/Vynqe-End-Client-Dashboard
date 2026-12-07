import { products } from './mockData.js';

const DECISION_TYPES = ['Content Review', 'Access Request', 'Escalation', 'Policy Evaluation', 'Threshold Check'];
const SEGMENTS       = ['Enterprise', 'SMB', 'Government', 'Healthcare', 'Education', 'Consumer', 'Financial', 'Technology'];
const OUTCOMES       = ['Approved', 'Rejected', 'Escalated', 'Deferred', 'Reviewed'];
const STATUSES       = ['Verified', 'Verified', 'Verified', 'Incomplete', 'Interrupted'];
const FLOWS          = [
  'Created → Context Loaded → Validated → Reviewed → Finalized',
  'Created → Validated → Interrupted',
  'Created → Context Loaded → Validated → Finalized',
];

function rand(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateDecisions(count = 120) {
  // Seed-based pseudo-random for deterministic data
  const decisions = [];
  for (let i = 0; i < count; i++) {
    const d = new Date(2025, 3, 1);
    d.setDate(d.getDate() + (i * 13 % 90)); // deterministic spread
    const hour   = (i * 7 + 3) % 24;
    const minute = (i * 11 + 5) % 60;
    decisions.push({
      id:        `DCN-${String(10000 + i).padStart(5, '0')}`,
      type:      DECISION_TYPES[i % DECISION_TYPES.length],
      timestamp: `${d.toISOString().split('T')[0]} ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
      segment:   SEGMENTS[i % SEGMENTS.length],
      outcome:   OUTCOMES[i % OUTCOMES.length],
      status:    STATUSES[i % STATUSES.length],
      confidence: (0.55 + ((i * 37) % 100) / 222).toFixed(3),
      product:   products[i % products.length].id,
      flow:      FLOWS[i % FLOWS.length],
    });
  }
  return decisions;
}

export const allDecisions = generateDecisions(120);
