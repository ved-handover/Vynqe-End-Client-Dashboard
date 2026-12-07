// Design tokens matching original CSS variables exactly
export const COLORS = {
  blue: '#174EA6',
  blueLight: '#E8F0FE',
  blueMid: '#1A56C4',
  red: '#A50E0E',
  redLight: '#FDECEA',
  orange: '#E37400',
  orangeLight: '#FEF3E2',
  green: '#0D652D',
  greenLight: '#E6F4EA',
  bg: '#F5F7FA',
  card: '#FFFFFF',
  border: 'rgba(0,0,0,0.08)',
  borderStrong: 'rgba(0,0,0,0.14)',
  textPrimary: '#1F2937',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  sidebarBg: '#111827',
  sidebarText: '#D1D5DB',
};

export const BADGE_VARIANTS = {
  stable:   'bg-brand-green-light text-brand-green',
  drift:    'bg-brand-orange-light text-brand-orange',
  alert:    'bg-brand-red-light text-brand-red',
  info:     'bg-brand-blue-light text-brand-blue',
  neutral:  'bg-gray-100 text-gray-500',
  high:     'bg-brand-red-light text-brand-red',
  medium:   'bg-brand-orange-light text-brand-orange',
  low:      'bg-brand-blue-light text-brand-blue',
  verified: 'bg-brand-green-light text-brand-green',
  incomplete: 'bg-brand-orange-light text-brand-orange',
  interrupted: 'bg-brand-red-light text-brand-red',
};

export const STATUS_CHIP_VARIANTS = {
  verified:    'bg-brand-green-light text-brand-green',
  incomplete:  'bg-brand-orange-light text-brand-orange',
  interrupted: 'bg-brand-red-light text-brand-red',
};

export const SEV_DOT_COLORS = {
  high:    'bg-brand-red',
  medium:  'bg-brand-orange',
  low:     'bg-brand-blue',
  stable:  'bg-brand-green',
};

export const PROGRESS_FILL_COLORS = {
  green:  'bg-brand-green',
  orange: 'bg-brand-orange',
  red:    'bg-brand-red',
  blue:   'bg-brand-blue',
};

export const TIMELINE_DOT_VARIANTS = {
  policy: 'border-brand-blue bg-brand-blue-light text-brand-blue',
  rule:   'border-brand-orange bg-brand-orange-light text-brand-orange',
  flow:   'border-brand-green bg-brand-green-light text-brand-green',
  system: 'border-gray-400 bg-gray-100 text-gray-500',
};

export const DECISIONS_PER_PAGE = 15;

export const CHART_COLORS = {
  approved:  '#0D652D',
  exited:    '#1F2937',
  escalated: '#9CA3AF',
  blue:      '#174EA6',
  orange:    '#E37400',
  red:       '#A50E0E',
};
