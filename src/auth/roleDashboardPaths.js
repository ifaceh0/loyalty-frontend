/** Canonical landing route for each authenticated application role. */
export const ROLE_DASHBOARD_PATHS = Object.freeze({
  SHOPKEEPER: "/shopkeeper/dashboard",
  USER: "/user/dashboard",
  EMPLOYEE: "/employee/dashboard",
});

export const getRoleDashboardPath = (role) => {
  if (!role || typeof role !== "string") return null;
  const normalizedRole = role.trim().toUpperCase();
  return ROLE_DASHBOARD_PATHS[normalizedRole] ?? null;
};