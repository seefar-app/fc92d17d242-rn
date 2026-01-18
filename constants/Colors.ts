const tintColorLight = '#9333ea';
const tintColorDark = '#c084fc';

export const Colors = {
  light: {
    text: '#1e293b',
    textSecondary: '#64748b',
    textTertiary: '#94a3b8',
    background: '#f8fafc',
    backgroundSecondary: '#f1f5f9',
    card: '#ffffff',
    tint: tintColorLight,
    icon: '#64748b',
    tabIconDefault: '#94a3b8',
    tabIconSelected: tintColorLight,
    border: '#e2e8f0',
    primary: '#9333ea',
    primaryLight: '#a855f7',
    primaryDark: '#7c3aed',
    secondary: '#fae8ff',
    accent: '#22d3ee',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  dark: {
    text: '#f1f5f9',
    textSecondary: '#94a3b8',
    textTertiary: '#64748b',
    background: '#0f172a',
    backgroundSecondary: '#1e293b',
    card: '#1e293b',
    tint: tintColorDark,
    icon: '#94a3b8',
    tabIconDefault: '#64748b',
    tabIconSelected: tintColorDark,
    border: '#334155',
    primary: '#a855f7',
    primaryLight: '#c084fc',
    primaryDark: '#9333ea',
    secondary: '#581c87',
    accent: '#22d3ee',
    success: '#34d399',
    warning: '#fbbf24',
    error: '#f87171',
    info: '#60a5fa',
  },
};

export const Gradients = {
  primary: ['#9333ea', '#c026d3', '#7c3aed'] as const,
  primaryReverse: ['#7c3aed', '#c026d3', '#9333ea'] as const,
  accent: ['#22d3ee', '#06b6d4', '#0891b2'] as const,
  dark: ['rgba(0,0,0,0)', 'rgba(0,0,0,0.7)', 'rgba(0,0,0,0.95)'] as const,
  card: ['#1e293b', '#0f172a'] as const,
  sunset: ['#f43f5e', '#ec4899', '#d946ef'] as const,
};

export default Colors;