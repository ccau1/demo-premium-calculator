export const themes = {
  light: {
    bgPage: '#f5f5f5',
    bgCard: '#ffffff',
    bgButtonPrimary: '#007aff',
    bgButtonSecondary: '#6c757d',
    bgButtonDisabled: '#cccccc',
    textPrimary: '#333333',
    textHeading: '#111111',
    textButton: '#ffffff',
    shadowCard: '0 2px 8px rgba(0, 0, 0, 0.1)',
    headerBg: '#ffffff',
    headerBorder: '#e0e0e0',
  },
  dark: {
    bgPage: '#111111',
    bgCard: '#1e1e1e',
    bgButtonPrimary: '#0a84ff',
    bgButtonSecondary: '#8e8e93',
    bgButtonDisabled: '#555555',
    textPrimary: '#e0e0e0',
    textHeading: '#ffffff',
    textButton: '#ffffff',
    shadowCard: '0 2px 8px rgba(0, 0, 0, 0.3)',
    headerBg: '#1c1c1e',
    headerBorder: '#333333',
  },
} as const;

export type ThemeName = keyof typeof themes;
