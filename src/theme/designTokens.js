export const ROLE_KEYS = {
  SHOPKEEPER: "shopkeeper",
  USER: "user",
  EMPLOYEE: "employee",
};

export const baseDesignTokens = {
  brand: {
    name: "Loyalty Platform.",
    productName: "Loyalty Platform",
    tagline: "Connected customer loyalty & rewards suite",
  },
  colors: {
    background: "#F8FAFC",
    surface: "#FFFFFF",
    surfaceSubtle: "#F1F5F9",
    border: "#E2E8F0",
    borderStrong: "#CBD5E1",
    text: "#0F172A",
    textSecondary: "#475569",
    textMuted: "#64748B",
    textInverse: "#FFFFFF",
    success: {
      bg: "#ECFDF5",
      border: "#A7F3D0",
      text: "#047857",
      solid: "#059669",
    },
    warning: {
      bg: "#FFFBEB",
      border: "#FDE68A",
      text: "#B45309",
      solid: "#D97706",
    },
    error: {
      bg: "#FEF2F2",
      border: "#FECACA",
      text: "#B91C1C",
      solid: "#DC2626",
    },
    info: {
      bg: "#EFF6FF",
      border: "#BFDBFE",
      text: "#1D4ED8",
      solid: "#2563EB",
    },
  },
  layout: {
    headerHeight: "4rem",
    headerHeightPx: 64,
    sidebarExpandedWidth: "16rem",
    sidebarCollapsedWidth: "4.5rem",
    contentMaxWidth: "88rem",
  },
  radius: {
    xs: "0.25rem",
    sm: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
    full: "9999px",
  },
  shadows: {
    card: "0 1px 2px 0 rgba(15, 23, 42, 0.04), 0 0 0 1px rgba(226, 232, 240, 0.85)",
    cardHover: "0 4px 12px -2px rgba(15, 23, 42, 0.06), 0 0 0 1px rgba(203, 213, 225, 0.95)",
    header: "0 1px 2px 0 rgba(15, 23, 42, 0.03)",
    dropdown: "0 10px 25px -5px rgba(15, 23, 42, 0.1), 0 4px 10px -2px rgba(15, 23, 42, 0.04)",
  },
  typography: {
    fontSans:
      '"Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
};

export const roleThemes = {
  [ROLE_KEYS.SHOPKEEPER]: {
    id: ROLE_KEYS.SHOPKEEPER,
    label: "Shopkeeper",
    primary: "#4338CA",
    secondary: "#4F46E5",
    accent: "#6366F1",
    navBg: "#0F172A",
    softBg: "#EEF2FF",
    background: "#F8FAFC",
    surface: "#FFFFFF",
    text: "#0F172A",
    border: "#E2E8F0",
    classes: {
      badge: "bg-indigo-50 text-indigo-800 border-indigo-200",
      avatarBg: "bg-indigo-700 text-white",
      accountBanner: "bg-indigo-50/80 border border-indigo-100",
      accountRoleText: "text-indigo-800",
      logoMarkBg: "bg-indigo-700 text-white",
      navActive: "bg-indigo-700 text-white font-semibold shadow-sm",
      navHover: "text-slate-300 hover:bg-white/10 hover:text-white",
      toggleHover: "hover:bg-indigo-50 hover:text-indigo-800 hover:border-indigo-200",
      headerAccentText: "text-indigo-700",
      headerAccentDot: "bg-indigo-500",
      primaryButton: "bg-indigo-700 hover:bg-indigo-800 text-white",
      secondaryButton: "bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200",
      softSurface: "bg-indigo-50/70 border-indigo-100",
      focusRing: "focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2",
    },
  },
  [ROLE_KEYS.USER]: {
    id: ROLE_KEYS.USER,
    label: "User",
    primary: "#2563EB",
    secondary: "#1D4ED8",
    accent: "#3B82F6",
    navBg: "#0F172A",
    softBg: "#EFF6FF",
    background: "#F4F8FD",
    surface: "#FFFFFF",
    text: "#0F172A",
    border: "#D6E2F0",
    classes: {
      badge: "bg-blue-50 text-blue-800 border-blue-200",
      avatarBg: "bg-blue-600 text-white",
      accountBanner: "bg-blue-50/80 border border-blue-100",
      accountRoleText: "text-blue-800",
      logoMarkBg: "bg-blue-600 text-white",
      navActive: "bg-blue-600 text-white font-semibold shadow-sm",
      navHover: "text-slate-300 hover:bg-white/10 hover:text-white",
      toggleHover: "hover:bg-blue-50 hover:text-blue-800 hover:border-blue-200",
      headerAccentText: "text-blue-600",
      headerAccentDot: "bg-blue-400",
      primaryButton: "bg-blue-600 hover:bg-blue-700 text-white",
      secondaryButton: "bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200",
      softSurface: "bg-blue-50/70 border-blue-100",
      focusRing: "focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2",
    },
  },
  [ROLE_KEYS.EMPLOYEE]: {
    id: ROLE_KEYS.EMPLOYEE,
    label: "Employee",
    primary: "#7C3AED",
    secondary: "#6D28D9",
    accent: "#8B5CF6",
    navBg: "#1E1B4B",
    softBg: "#F5F3FF",
    background: "#F7F5FC",
    surface: "#FFFFFF",
    text: "#0F172A",
    border: "#E0D8F3",
    classes: {
      badge: "bg-violet-50 text-violet-800 border-violet-200",
      avatarBg: "bg-violet-600 text-white",
      accountBanner: "bg-violet-50/80 border border-violet-100",
      accountRoleText: "text-violet-800",
      logoMarkBg: "bg-violet-600 text-white",
      navActive: "bg-violet-600 text-white font-semibold shadow-sm",
      navHover: "text-slate-300 hover:bg-white/10 hover:text-white",
      toggleHover: "hover:bg-violet-50 hover:text-violet-800 hover:border-violet-200",
      headerAccentText: "text-violet-700",
      headerAccentDot: "bg-violet-400",
      primaryButton: "bg-violet-600 hover:bg-violet-700 text-white",
      secondaryButton: "bg-violet-50 hover:bg-violet-100 text-violet-800 border border-violet-200",
      softSurface: "bg-violet-50/70 border-violet-100",
      focusRing: "focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2",
    },
  },
};

export function getRoleTheme(role) {
  if (!role) return null;
  const normalized = String(role).toLowerCase();
  return roleThemes[normalized] || null;
}

export const designTokens = {
  ...baseDesignTokens,
  roles: roleThemes,
};

export default designTokens;