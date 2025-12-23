// Modern tech theme with deep blue and cyan accents
export const colors = {
  // Primary gradient (dark to light)
  primary: {
    dark: '#041125',     // Deep dark blue
    medium: '#071226',   // Medium dark blue
    light: '#0a2138',    // Slightly lighter blue
  },
  
  // Accent colors (neon-like)
  accent: {
    cyan: '#00d4ff',     // Bright cyan
    purple: '#9d4edd',   // Vibrant purple
    lime: '#39ff14',     // Neon green/lime
    orange: '#ff6b35',   // Warm orange
  },
  
  // Financial sentiment colors
  financial: {
    positive: '#39ff14',  // Green for positive
    negative: '#ff6b35',  // Orange/Red for risk
    neutral: '#00d4ff',   // Cyan for neutral
    warning: '#ffd60a',   // Yellow for warning
  },
  
  // Neutral palette
  neutral: {
    white: '#ffffff',
    light: '#e6f1ff',
    medium: '#b0d4f0',
    dark: '#333333',
    darkGray: '#1a1a1a',
  },
  
  // Chart colors palette
  chart: {
    primary: '#00d4ff',
    secondary: '#9d4edd',
    tertiary: '#ff6b35',
    quaternary: '#39ff14',
    quinary: '#ffd60a',
  },
};

export const gradients = {
  headerGradient: 'linear-gradient(180deg, rgba(7, 27, 38, 0.86), rgba(10, 33, 56, 0.86))',
  accentGradient: 'linear-gradient(135deg, #9d4edd 0%, #00d4ff 100%)',
  panelGradient: 'linear-gradient(180deg, rgba(7, 27, 38, 0.86), rgba(10, 33, 56, 0.86))',
  backgroundGradient: 'linear-gradient(180deg, #041125 0%, #071226 100%)',
};

export const fonts = {
  primary: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
  mono: '"Courier New", Courier, monospace',
};

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px',
};

export const shadows = {
  light: '0 2px 8px rgba(0, 212, 255, 0.1)',
  medium: '0 8px 24px rgba(157, 78, 221, 0.15)',
  heavy: '0 16px 48px rgba(0, 0, 0, 0.3)',
  neon: '0 0 20px rgba(0, 212, 255, 0.3)',
};

export const borderRadius = {
  small: '8px',
  medium: '12px',
  large: '16px',
  xlarge: '20px',
};
