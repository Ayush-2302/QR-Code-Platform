const darken = (hex, percent = 10) => {
  if (!hex || hex === 'transparent') return "#1e40af"; 
  return hex; 
};

export const basePalette = {
  primary: "#3b82f6",
  primaryHover: "#2563eb",
  secondary: "#8b5cf6",
  secondaryHover: "#7c3aed",
  
  accent: "#f59e0b",
  success: "#10b981",
  danger: "#ef4444",

  text: "#111827",
  textMuted: "#6b7280",
  textSubtle: "#9ca3af",
  
  surface: "#ffffff",
  surfaceMuted: "#f9fafb",
  border: "#e5e7eb",
  borderStrong: "#d1d5db",
  borderLine: "#f3f4f6",
};

export const buildPalette = (design = {}) => {
  const primary = design?.primaryColor || basePalette.primary;
  const secondary = design?.secondaryColor || design?.primaryColor || basePalette.secondary;

  return {
    ...basePalette,
    primary,
    primaryHover: design?.primaryColor ? darken(primary, 10) : basePalette.primaryHover,
    secondary,
    secondaryHover: design?.secondaryColor ? darken(secondary, 10) : basePalette.secondaryHover,
  };
};

export const buildGradient = (palette) => {
  const colorA = palette.primary;
  const colorB = palette.secondary || palette.primary;
  
  return `linear-gradient(135deg, ${colorA} 0%, ${colorB} 100%)`;
};