import { baseDesignTokens, getRoleTheme } from "../../theme/designTokens";

const SIZE_MAP = {
  xs: {
    box: "h-7 w-7 rounded-xl",
    svg: "h-4 w-4",
    text: "text-sm",
    role: "text-[10px]",
    gap: "gap-2",
  },
  sm: {
    box: "h-8 w-8 rounded-xl",
    svg: "h-4 w-4",
    text: "text-[15px]",
    role: "text-[11px]",
    gap: "gap-2.5",
  },
  md: {
    box: "h-9 w-9 rounded-xl",
    svg: "h-5 w-5",
    text: "text-base",
    role: "text-xs",
    gap: "gap-2.5",
  },
  lg: {
    box: "h-11 w-11 rounded-2xl",
    svg: "h-6 w-6",
    text: "text-lg",
    role: "text-xs",
    gap: "gap-3",
  },
};

function LogoMark({ variant, className }) {
  switch (variant) {
    case "progressWave":
      // Dip-and-rise trajectory: starts low, dips slightly, climbs high with arrow
      return (
        <svg
          className={className}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 21.5L11.5 24L18 15.5L21 17.5L26 9.5"
            stroke="currentColor"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.5 9.5H26V15"
            stroke="currentColor"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "progress":
    default:
      // Low-to-high ascending bars + bold upward growth arrow
      return (
        <svg
          className={className}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ascending tier bars (low -> mid -> high) */}
          <path
            d="M7.5 24.5V21"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            d="M13 24.5V18"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            opacity="0.75"
          />
          <path
            d="M18.5 24.5V15"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            opacity="0.9"
          />
          {/* Upward arrow climbing from lower-left to upper-right */}
          <path
            d="M7 16.5L14.5 11.5L18 13.5L25 7.5"
            stroke="currentColor"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19.5 7.5H25V13"
            stroke="currentColor"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export default function BrandLogo({
  showText = true,
  compact = false,
  size = "sm",
  variant = "light",
  logoVariant = "progress", // "progress" | "progressWave"
  role,
  brandName = baseDesignTokens.brand.name,
  className = "",
}) {
  const isDark = variant === "dark";
  const sizeConfig = SIZE_MAP[size] || SIZE_MAP.sm;
  const roleTheme = getRoleTheme(role);

  const badgeColorClass = roleTheme
    ? roleTheme.classes.logoMarkBg
    : isDark
      ? "bg-white text-slate-900"
      : "bg-slate-900 text-white";

  const badgeFrameClass = isDark
    ? "ring-1 ring-inset ring-white/15 shadow-sm"
    : "ring-1 ring-inset ring-black/10 shadow-card";

  const titleColorClass = isDark ? "text-white" : "text-slate-900";
  const roleLabelClass = isDark
    ? "text-slate-300/90"
    : roleTheme
      ? roleTheme.classes.headerAccentText
      : "text-slate-500";

  const shouldShowLabel = showText && !compact;

  return (
    <span
      className={`inline-flex min-w-0 shrink-0 items-center select-none ${sizeConfig.gap} ${className}`}
    >
      <span
        className={`relative inline-flex shrink-0 items-center justify-center transition-transform duration-150 hover:scale-105 ${sizeConfig.box} ${badgeColorClass} ${badgeFrameClass}`}
        aria-hidden="true"
      >
        <LogoMark variant={logoVariant} className={sizeConfig.svg} />
      </span>

      {shouldShowLabel && (
        <span className="flex min-w-0 flex-col justify-center">
          <span
            className={`truncate font-bold leading-none tracking-tight ${sizeConfig.text} ${titleColorClass}`}
          >
            {brandName}
          </span>
          {roleTheme && (
            <span
              className={`mt-1 truncate font-medium leading-none tracking-wide ${sizeConfig.role} ${roleLabelClass}`}
            >
              {roleTheme.label}
            </span>
          )}
        </span>
      )}
    </span>
  );
}