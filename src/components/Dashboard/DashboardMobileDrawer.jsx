import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import BrandLogo from "../Brand/BrandLogo";
import { getRoleTheme } from "../../theme/designTokens";
import SidebarAccountFooter from "./SidebarAccountFooter";

/**
 * Full-height mobile drawer shell displaying LoyaltyHub + role label
 * and a close button at the top.
 */
export default function DashboardMobileDrawer({
  open,
  onClose,
  title,
  role,
  children,
  showAccountFooter = true,
  side = "left",
  widthClassName = "w-[82vw] max-w-xs",
  topOffset = "0",
  zIndex = 50,
}) {
  const roleTheme = getRoleTheme(role);
  const drawerBg = roleTheme?.navBg || "#0F172A";
  const focusClass = roleTheme
    ? roleTheme.classes.focusRing
    : "focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2";

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  const isRightSide = side === "right";
  const panelSide = isRightSide ? "right-0 border-l" : "left-0 border-r";

  return createPortal(
    <div className="fixed inset-0 lg:hidden" style={{ zIndex }}>
      <button
        type="button"
        aria-label="Close navigation overlay"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-slate-950/50 backdrop-blur-[2px]"
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title || "Dashboard navigation"}
        style={{
          top: topOffset,
          height: topOffset === "0" ? "100%" : `calc(100% - ${topOffset})`,
          backgroundColor: drawerBg,
        }}
        className={`absolute ${panelSide} ${widthClassName} flex flex-col border-white/10 text-white shadow-2xl transition-transform duration-200 ease-out`}
      >
        <div className="flex min-h-16 items-center justify-between gap-2 border-b border-white/10 px-4">
          <div className="min-w-0 flex-1">
            <BrandLogo
              size="sm"
              role={role}
              variant="dark"
              showText
              brandName={title || undefined}
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`shrink-0 rounded p-2 text-slate-300 transition hover:bg-white/10 hover:text-white ${focusClass}`}
            aria-label="Close navigation"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>

        {showAccountFooter && <SidebarAccountFooter onAfterLogout={onClose} />}
      </section>
    </div>,
    document.body,
  );
}