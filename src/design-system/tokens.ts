export const colors = {
  primary: '#4A6CF7',
  primaryLight: '#6B8AFF',
  primaryDark: '#3A56D4',
  accent: '#7B61FF',
  accentLight: '#9580FF',
  accentDark: '#6347E0',
  cyan: '#00C2FF',
  cyanLight: '#33D1FF',
  cyanDark: '#00A3D9',
  dark: '#1E293B',
  muted: '#64748B',
  light: '#F1F5F9',
  lighter: '#F8FAFC',
  border: '#E2E8F0',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  white: '#FFFFFF',
} as const

export const gradients = {
  primary: 'linear-gradient(135deg, #4A6CF7, #7B61FF)',
  cyan: 'linear-gradient(135deg, #00C2FF, #4A6CF7)',
  accent: 'linear-gradient(135deg, #7B61FF, #00C2FF)',
  full: 'linear-gradient(135deg, #4A6CF7, #7B61FF, #00C2FF)',
  primarySoft: 'linear-gradient(135deg, rgba(74,108,247,0.1), rgba(123,97,255,0.1))',
  cyanSoft: 'linear-gradient(135deg, rgba(0,194,255,0.1), rgba(74,108,247,0.1))',
  accentSoft: 'linear-gradient(135deg, rgba(123,97,255,0.1), rgba(0,194,255,0.1))',
} as const

export const statCardGradients = [
  { bg: 'linear-gradient(135deg, #4A6CF7, #7B61FF)', color: '#FFFFFF' },
  { bg: 'linear-gradient(135deg, #00C2FF, #4A6CF7)', color: '#FFFFFF' },
  { bg: 'linear-gradient(135deg, #7B61FF, #00C2FF)', color: '#FFFFFF' },
  { bg: 'linear-gradient(135deg, #10B981, #00C2FF)', color: '#FFFFFF' },
] as const
