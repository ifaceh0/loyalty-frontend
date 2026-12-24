import { Menu } from "lucide-react";
import { useTranslation } from "react-i18next";
import { getRoleTheme } from "../../theme/designTokens";
import DashboardAccountControls from "./DashboardAccountControls";

/** Fixed top workspace bar pinned above scrollable content and aligned beside the sidebar. */
export default function DashboardHeader({
  title,
  subtitle,
  role,
  onMenuClick,
  actions,
  leading,
  className = "",
  fixed = true,
}) {
  const { t } = useTranslation();
  const roleTheme = getRoleTheme(role);
  const focusClass = roleTheme
    ? roleTheme.classes.focusRing
    : "focus-visible:ring-2 focus-visible:ring-slate-600 focus-visible:ring-offset-2";
  const accentDotClass = roleTheme ? roleTheme.classes.headerAccentDot : "bg-slate-400";
  const accentTextClass = roleTheme ? roleTheme.classes.headerAccentText : "text-slate-600";

  return (
    <header
      className={`z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200/90 bg-white px-4 shadow-header sm:px-6 ${
        fixed ? "fixed top-0 right-0 left-0 lg:left-64" : "w-full"
      } ${className}`}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {onMenuClick && (
          <button
            type="button"
            onClick={onMenuClick}
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 lg:hidden ${focusClass}`}
            aria-label={t("header.openNavigation", { defaultValue: "Open dashboard navigation" })}
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        )}

        {leading && <div className="flex min-w-0 shrink items-center">{leading}</div>}

        <div className="min-w-0 flex-1">
          {title && (
            <h1 className="truncate text-base font-semibold tracking-tight text-slate-900">
              {title}
            </h1>
          )}
          {subtitle && (
            <div className="flex min-w-0 items-center gap-1.5">
              {roleTheme && (
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${accentDotClass}`}
                  aria-hidden="true"
                />
              )}
              <p className={`truncate text-xs ${roleTheme ? accentTextClass : "text-slate-500"}`}>
                {subtitle}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
        <DashboardAccountControls role={role} />
      </div>
    </header>
  );
}