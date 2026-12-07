/**
 * Icon mapping utility - maps icon names to lucide-react icon components
 * Replaces all emojis with proper lucide-react icons
 */
import {
  BarChart3,
  TrendingUp,
  Clipboard,
  Zap,
  Building2,
  Lock,
  Database,
  Cloud,
  Circle,
  Search,
  FileText,
  Plus,
  Settings,
  ChevronDown,
  ChevronUp,
  RotateCw,
  LayoutGrid,
  CheckSquare,
  Clock,
  Layers,
  AlertCircle,
} from 'lucide-react';

// Map of icon names to lucide-react components
export const ICON_COMPONENTS = {
  // Reports
  barChart3: BarChart3,
  trendingUp: TrendingUp,
  clipboard: Clipboard,
  zap: Zap,
  building2: Building2,
  lock: Lock,

  // Integrations
  database: Database,
  cloud: Cloud,
  circle: Circle,
  search: Search,

  // Navigation
  fileText: FileText,
  plus: Plus,
  settings: Settings,

  // Navigation workspace items
  layoutGrid: LayoutGrid,
  checkSquare: CheckSquare,
  clock: Clock,
  layers: Layers,
  alertCircle: AlertCircle,

  // General
  chevronDown: ChevronDown,
  chevronUp: ChevronUp,
  rotateCw: RotateCw,
};

/**
 * Get icon component by name
 * @param {string} iconName - Name of the icon (e.g., 'barChart3', 'trendingUp')
 * @returns {React.Component} The lucide-react icon component
 */
export const getIcon = (iconName) => {
  return ICON_COMPONENTS[iconName] || null;
};

/**
 * Icon type reference for data structures
 * This object provides the exact icon names to use in data files
 */
export const ICON_TYPES = {
  // Reports
  STABILITY_REPORT: 'barChart3',
  VOLUME_SUMMARY: 'trendingUp',
  AUDIT_EXPORT: 'clipboard',
  SIGNAL_REPORT: 'zap',
  HEALTH_DASHBOARD: 'building2',
  COMPLIANCE_PACK: 'lock',

  // Integrations
  DATABASE: 'database',
  CLOUD_STORAGE: 'cloud',
  CDP: 'circle',
  SEARCH: 'search',

  // Navigation - Workspace
  OVERVIEW: 'layoutGrid',
  DECISIONS: 'checkSquare',
  TIMELINE: 'clock',
  CONTEXTS: 'layers',

  // Navigation - Operations
  SIGNALS: 'alertCircle',
  DRIFT: 'zap',
  AUDIT: 'fileText',

  // Navigation - System
  REPORTS: 'fileText',
  INTEGRATIONS: 'plus',
  SETTINGS: 'settings',
};
