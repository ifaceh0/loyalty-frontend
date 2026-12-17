/** Main content container offset for the fixed top header (pt-20) and full-height desktop sidebar (lg:ml-64). */
export default function DashboardPageContainer({
  children,
  sidebarVisible = true,
  sidebarWidthClassName = "lg:ml-64",
  noSidebarWidthClassName = "ml-0",
  paddingClassName = "p-4 sm:p-6",
  className = "",
  contentClassName = "",
}) {
  const sidebarOffset = sidebarVisible
    ? sidebarWidthClassName
    : noSidebarWidthClassName;

  return (
    <div
      className={`flex min-h-screen min-w-0 flex-1 flex-col overflow-x-hidden bg-brand-bg pt-20 transition-[margin] duration-200 ease-out ${sidebarOffset} ${className}`}
    >
      <div
        className={`mx-auto flex w-full max-w-[1440px] min-w-0 flex-1 flex-col ${paddingClassName} ${contentClassName}`}
      >
        {children}
      </div>
    </div>
  );
}