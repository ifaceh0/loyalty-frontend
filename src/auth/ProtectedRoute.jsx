import { Navigate } from "react-router-dom";
import { getRoleDashboardPath } from "./roleDashboardPaths.js";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const role = localStorage.getItem("role");
  const roleDashboardPath = getRoleDashboardPath(role);

  // A role value alone is not proof of an active frontend session.
  if (!isLoggedIn || !roleDashboardPath) {
    return <Navigate to="/signin" replace />;
  }

  // Keep authenticated users inside their own role area.
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to={roleDashboardPath} replace />;
  }

  return children;
};

export default ProtectedRoute;