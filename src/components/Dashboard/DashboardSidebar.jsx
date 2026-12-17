import { X } from "lucide-react";
import BrandLogo from "../Brand/BrandLogo";
import { getRoleTheme } from "../../theme/designTokens";
import DashboardNavigationList from "./DashboardNavigationList";
import SidebarAccountFooter from "./SidebarAccountFooter";

/**
 * Full-height desktop dark navigation sidebar starting at top-0,
 * displaying LoyaltyHub + role label at top.
 */
export default function DashboardSidebar({
  title,
  logo = null,
  role,
  items = [],
  activeItem,
  onNavigate,
  onMobileClose,
  headerActions,
  footerContent,
  showAccountFooter = true,
  className = "",
  topOffset = "0",
  desktopWidth = "16rem",
  ariaLabel = "Dashboard navigation",
}) {
  const roleTheme = getRoleTheme(role);
  const sidebarBg = roleTheme?.navBg || "#0F172A";
  const focusClass = roleTheme
    ? roleTheme.classes.focusRing
    : "focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2";

  const handleNavigate = (item) => {
    if (item.disabled) return;
    onNavigate?.(item);
    onMobileClose?.();
  };

  return (
    <aside
      aria-label={ariaLabel}
      className={`fixed bottom-0 left-0 z-30 flex flex-col border-r border-white/10 text-white shadow-sm transition-[width] duration-200 ease-out ${className}`}
      style={{
        top: topOffset,
        width: desktopWidth,
        backgroundColor: sidebarBg,
      }}
    >
      <div className="flex min-h-16 items-center justify-between gap-2.5 border-b border-white/10 px-4">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <BrandLogo
            size="sm"
            role={role}
            variant="dark"
            showText
            brandName={title || undefined}
          />
          {logo && <span className="sr-only">{logo}</span>}
        </div>

        {headerActions && (
          <div className="flex shrink-0 items-center gap-1">{headerActions}</div>
        )}

        {onMobileClose && (
          <button
            type="button"
            onClick={onMobileClose}
            className={`shrink-0 rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white lg:hidden ${focusClass}`}
            aria-label="Close navigation"
          >
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </div>

      <DashboardNavigationList
        items={items}
        activeItem={activeItem}
        onNavigate={handleNavigate}
        expanded
        role={role}
        ariaLabel={ariaLabel}
      />

      {footerContent ? (
        <div className="border-t border-white/10 p-3">{footerContent}</div>
      ) : (
        showAccountFooter && <SidebarAccountFooter />
      )}
    </aside>
  );
}