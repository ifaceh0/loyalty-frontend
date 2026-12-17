import { Navigate } from "react-router-dom";
import { getRoleDashboardPath } from "./roleDashboardPaths.js";

const PublicRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const role = localStorage.getItem("role");
  const roleDashboardPath = getRoleDashboardPath(role);

  // Only redirect when both the login flag and a recognized role are present.
  // Stale role values must not prevent a user from reaching the sign-in page.
  if (isLoggedIn && roleDashboardPath) {
    return <Navigate to={roleDashboardPath} replace />;
  }

  return children;
};

export default PublicRoute;