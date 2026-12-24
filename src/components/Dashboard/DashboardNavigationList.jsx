// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { getRoleTheme } from "../../theme/designTokens";

// /**
//  * Shared navigation item renderer for dark desktop sidebars and drawers.
//  * Role-specific menus and navigation behavior remain owned by each dashboard.
//  */
// export default function DashboardNavigationList({
//   items = [],
//   activeItem,
//   onNavigate,
//   expanded = true,
//   role,
//   variant = "sidebar",
//   ariaLabel = "Dashboard navigation",
//   className,
// }) {
//   const isDrawer = variant === "drawer";
//   const showLabel = isDrawer || expanded;
//   const roleTheme = getRoleTheme(role);

//   const activeClass = roleTheme
//     ? roleTheme.classes.navActive
//     : "bg-indigo-700 font-semibold text-white shadow-sm";
//   const hoverClass = roleTheme
//     ? roleTheme.classes.navHover
//     : "text-slate-300 hover:bg-white/10 hover:text-white";
//   const focusClass = roleTheme
//     ? roleTheme.classes.focusRing
//     : "focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900";

//   const renderItemIcon = (icon, label) => {
//     if (!icon) return null;
//     if (icon.type || typeof icon === "function") return icon;
//     return <FontAwesomeIcon icon={icon} aria-hidden="true" title={label} />;
//   };

//   return (
//     <nav
//       className={
//         className ??
//         (isDrawer
//           ? "space-y-1 p-3"
//           : "flex-1 space-y-1 overflow-y-auto overflow-x-visible px-3 py-3")
//       }
//       aria-label={ariaLabel}
//     >
//       {items.map((item) => {
//         const selected = activeItem === item.id;
//         const label = item.label ?? item.id;

//         return (
//           <button
//             key={item.id}
//             type="button"
//             disabled={item.disabled}
//             onClick={() => {
//               if (!item.disabled) onNavigate?.(item);
//             }}
//             aria-current={selected ? "page" : undefined}
//             aria-label={!showLabel ? label : undefined}
//             className={`group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-45 ${
//               selected ? activeClass : hoverClass
//             } ${focusClass} ${!showLabel ? "justify-center" : "justify-start"}`}
//           >
//             <span
//               className={`flex h-5 w-5 shrink-0 items-center justify-center text-sm ${
//                 selected ? "text-white" : "text-slate-400 group-hover:text-white"
//               }`}
//             >
//               {renderItemIcon(item.icon, label)}
//             </span>

//             {showLabel && (
//               <span className="min-w-0 flex-1 truncate">{label}</span>
//             )}

//             {showLabel && item.trailing && (
//               <span className="shrink-0">{item.trailing}</span>
//             )}

//             {!isDrawer && !expanded && (
//               <span
//                 role="tooltip"
//                 className="pointer-events-none fixed left-20 z-50 hidden whitespace-nowrap rounded-md bg-slate-950 px-2.5 py-1 text-xs font-medium text-white shadow-dropdown ring-1 ring-white/10 group-hover:block group-focus-visible:block"
//               >
//                 {label}
//               </span>
//             )}
//           </button>
//         );
//       })}
//     </nav>
//   );
// }







import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { getRoleTheme } from "../../theme/designTokens";

/**
 * Shared navigation item renderer for dark desktop sidebars and drawers.
 * Supports grouping items into visual categories while remaining compatible
 * with uncategorized item arrays.
 */
export default function DashboardNavigationList({
  items = [],
  activeItem,
  onNavigate,
  expanded = true,
  role,
  variant = "sidebar",
  ariaLabel = "Dashboard navigation",
  className,
}) {
  const isDrawer = variant === "drawer";
  const showLabel = isDrawer || expanded;
  const roleTheme = getRoleTheme(role);

  const activeClass = roleTheme
    ? roleTheme.classes.navActive
    : "bg-indigo-700 font-semibold text-white shadow-sm";
  const hoverClass = roleTheme
    ? roleTheme.classes.navHover
    : "text-slate-300 hover:bg-white/10 hover:text-white";
  const focusClass = roleTheme
    ? roleTheme.classes.focusRing
    : "focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900";

  const renderItemIcon = (icon, label) => {
    if (!icon) return null;
    if (icon.type || typeof icon === "function") return icon;
    return <FontAwesomeIcon icon={icon} aria-hidden="true" title={label} />;
  };

  // Group items by category while preserving order
  const groupedSections = [];
  const categoryIndexMap = new Map();

  for (const item of items) {
    const rawCategory = item.category ?? item.section ?? item.group ?? "";
    const categoryKey = typeof rawCategory === "string" ? rawCategory.trim() : "";

    if (!categoryIndexMap.has(categoryKey)) {
      const section = {
        key: categoryKey || `__uncategorized_${groupedSections.length}`,
        label: categoryKey || null,
        items: [],
      };
      categoryIndexMap.set(categoryKey, groupedSections.length);
      groupedSections.push(section);
    }

    groupedSections[categoryIndexMap.get(categoryKey)].items.push(item);
  }

  return (
    <nav
      className={
        className ??
        (isDrawer
          ? "space-y-4 p-3"
          : "flex-1 space-y-4 overflow-y-auto overflow-x-visible px-3 py-3.5")
      }
      aria-label={ariaLabel}
    >
      {groupedSections.map((section, sectionIndex) => (
        <div
          key={section.key}
          role="group"
          aria-label={section.label || undefined}
          className={
            sectionIndex > 0 && !section.label
              ? "border-t border-white/10 pt-3"
              : ""
          }
        >
          {section.label && showLabel && (
            <div className="mb-1.5 flex items-center justify-between px-3">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400/90">
                {section.label}
              </span>
              {sectionIndex > 0 && (
                <span
                  className="ml-2 h-px flex-1 bg-white/10"
                  aria-hidden="true"
                />
              )}
            </div>
          )}

          {section.label && !showLabel && sectionIndex > 0 && (
            <div
              className="mx-auto my-2 h-px w-6 bg-white/10"
              role="separator"
              aria-hidden="true"
            />
          )}

          <div className="space-y-1">
            {section.items.map((item) => {
              const selected = activeItem === item.id;
              const label = item.label ?? item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={item.disabled}
                  onClick={() => {
                    if (!item.disabled) onNavigate?.(item);
                  }}
                  aria-current={selected ? "page" : undefined}
                  aria-label={!showLabel ? label : undefined}
                  className={`group relative flex w-full items-center gap-3 rounded px-3 py-1.5 text-left text-xs transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-45 ${
                    selected ? activeClass : hoverClass
                  } ${focusClass} ${!showLabel ? "justify-center" : "justify-start"}`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center text-xs ${
                      selected
                        ? "text-white"
                        : "text-slate-400 group-hover:text-white"
                    }`}
                  >
                    {renderItemIcon(item.icon, label)}
                  </span>

                  {showLabel && (
                    <span className="min-w-0 flex-1 truncate">{label}</span>
                  )}

                  {showLabel && item.trailing && (
                    <span className="shrink-0">{item.trailing}</span>
                  )}

                  {!isDrawer && !expanded && (
                    <span
                      role="tooltip"
                      className="pointer-events-none fixed left-20 z-50 hidden whitespace-nowrap rounded-md bg-slate-950 px-2.5 py-1 text-xs font-medium text-white shadow-dropdown ring-1 ring-white/10 group-hover:block group-focus-visible:block"
                    >
                      {label}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}