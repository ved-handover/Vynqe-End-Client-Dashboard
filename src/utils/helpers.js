import { clsx } from 'clsx';

// Re-export clsx as cn for convenience
export { clsx as cn };

export function stabilityColorClass(value, prefix = 'text') {
  // Stability thresholds: >= 90 stable, >= 83 drifting, otherwise alert.
  if (value >= 90) return `${prefix}-brand-green`;
  if (value >= 83) return `${prefix}-brand-orange`;
  return `${prefix}-brand-red`;
}


export function progressFillClass(value) {
  if (value >= 90) return 'bg-brand-green';
  if (value >= 83) return 'bg-brand-orange';
  return 'bg-brand-red';
}

export function statusToBadgeVariant(status) {
  if (status === 'stable')   return 'stable';
  if (status === 'drifting') return 'drift';
  return 'alert';
}

export function deltaColorClass(delta) {
  return delta.startsWith('+') ? 'text-brand-green' : 'text-brand-red';
}

export const AUDIT_CAT_CLASS = {
  policy: 'policy',
  rule:   'rule',
  flow:   'flow',
  system: 'system',
};

export const AUDIT_CAT_ICON = {
  policy: '\u2699',
  rule:   '!',
  flow:   '\u2713',
  system: '\u2191',
};

export const TIMELINE_DOT_VARIANTS = {
  policy: 'border-brand-blue bg-brand-blue-light text-brand-blue',
  rule:   'border-brand-orange bg-brand-orange-light text-brand-orange',
  flow:   'border-brand-green bg-brand-green-light text-brand-green',
  system: 'border-gray-400 bg-gray-100 text-gray-500',
};
