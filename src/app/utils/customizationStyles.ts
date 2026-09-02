import { CustomizationSettings } from '../context/CustomizationContext';

const colorMap = {
  primary: {
    purple: {
      default: '#662E91',
      light: '#F0EAF4',
      lighter: '#E5D9F2',
      dark: '#7d3aaa',
      secondary: '#B698C5',
    },
    blue: {
      default: '#3B82F6',
      light: '#EBF8FF',
      lighter: '#DBEAFE',
      dark: '#2563EB',
      secondary: '#93C5FD',
    },
    green: {
      default: '#10B981',
      light: '#ECFDF5',
      lighter: '#D1FAE5',
      dark: '#059669',
      secondary: '#6EE7B7',
    },
    indigo: {
      default: '#6366F1',
      light: '#EEF2FF',
      lighter: '#E0E7FF',
      dark: '#4F46E5',
      secondary: '#A5B4FC',
    },
    emerald: {
      default: '#059669',
      light: '#ECFDF5',
      lighter: '#D1FAE5',
      dark: '#047857',
      secondary: '#6EE7B7',
    },
  },
  accent: {
    orange: '#F97316',
    pink: '#EC4899',
    cyan: '#06B6D4',
    yellow: '#FBBF24',
    red: '#EF4444',
  },
};

export function applyCustomizationStyles(settings: CustomizationSettings) {
  const root = document.documentElement;
  const primaryColors = colorMap.primary[settings.primaryColor];
  const accentColor = colorMap.accent[settings.accentColor];

  // Set CSS variables for colors
  root.style.setProperty('--primary-default', primaryColors.default);
  root.style.setProperty('--primary-light', primaryColors.light);
  root.style.setProperty('--primary-lighter', primaryColors.lighter);
  root.style.setProperty('--primary-dark', primaryColors.dark);
  root.style.setProperty('--primary-secondary', primaryColors.secondary);
  root.style.setProperty('--accent-color', accentColor);

  // Apply dark mode
  if (settings.darkMode) {
    root.classList.add('dark');
    document.body.classList.remove('bg-white');
    document.body.classList.add('text-white');
    document.body.style.backgroundColor = '#08152f';
    document.body.style.color = '#ffffff';
  } else {
    root.classList.remove('dark');
    document.body.classList.remove('text-white');
    document.body.classList.add('bg-white');
    document.body.style.backgroundColor = '#F8F9FA';
    document.body.style.color = '#636363';
  }

  // Apply font size
  const fontSizeMap = {
    small: '12px',
    medium: '14px',
    large: '16px',
    xlarge: '18px',
  };
  root.style.setProperty('--base-font-size', fontSizeMap[settings.fontSize]);
  root.style.fontSize = fontSizeMap[settings.fontSize];

  // Apply high contrast
  if (settings.highContrast) {
    root.classList.add('high-contrast');
  } else {
    root.classList.remove('high-contrast');
  }

  // Apply animations
  if (!settings.animationsEnabled) {
    root.style.setProperty('--animation-duration', '0s');
    document.body.style.setProperty('--tw-transition-duration', '0s');
  } else {
    root.style.setProperty('--animation-duration', '300ms');
    document.body.style.setProperty('--tw-transition-duration', '300ms');
  }

  // Apply compact mode
  if (settings.compactMode) {
    root.classList.add('compact-mode');
  } else {
    root.classList.remove('compact-mode');
  }
}
