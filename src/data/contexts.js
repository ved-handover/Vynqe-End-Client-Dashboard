import { products } from './mockData.js';

export const contexts = products.map((p, i) => ({
  id:       `CTX-${String(100 + i).padStart(3, '0')}`,
  name:     p.name,
  product:  p.id,
  status:   p.status,
  inputFields: [
    'session_id', 'user_segment', 'product_id', 'confidence',
    'timestamp', 'region', 'device_type', 'prior_decisions',
  ],
  systemConditions: {
    model_version:    'v2.2.0',
    threshold:        0.78,
    segment_filter:   'active',
    confidence_floor: '0.55',
    max_retries:      3,
  },
  explanation: `Decision context for ${p.name}. Evaluates user segment alignment, product eligibility, and confidence scoring against current policy thresholds.`,
  flowRef:   `Flow-${String(200 + i).padStart(3, '0')}`,
  lastSync:  '2025-07-01 09:14',
  stability: p.stability,
}));
