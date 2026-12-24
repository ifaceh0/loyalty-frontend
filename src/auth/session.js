const SESSION_KEYS = [
  "isLoggedIn",
  "token",
  "id",
  "name",
  "companyEmail",
  "role",
  "email",
  "country",
  "allowedApplications",
  "employeeUserId",
  "claimedUsers",
];

/**
 * Remove authentication-related client data.
 * Preserve application preferences such as language and currency.
 */
export const clearClientSession = () => {
  SESSION_KEYS.forEach((key) => {
    localStorage.removeItem(key);
  });
};

/**
 * Check whether the frontend has a basic login session.
 */
export const hasClientSession = () => {
  return (
    localStorage.getItem("isLoggedIn") === "true" &&
    Boolean(localStorage.getItem("role"))
  );
};
