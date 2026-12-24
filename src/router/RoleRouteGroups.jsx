import { Outlet } from "react-router-dom";

import ProtectedRoute from "../auth/ProtectedRoute.jsx";

/** Applies the existing role guard to every nested shopkeeper route. */
export function ShopkeeperRouteGroup() {
  return (
    <ProtectedRoute allowedRoles={["SHOPKEEPER"]}>
      <Outlet />
    </ProtectedRoute>
  );
}

/** Applies the existing role guard to every nested user route. */
export function UserRouteGroup() {
  return (
    <ProtectedRoute allowedRoles={["USER"]}>
      <Outlet />
    </ProtectedRoute>
  );
}

/** Applies the existing role guard to every nested employee route. */
export function EmployeeRouteGroup() {
  return (
    <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
      <Outlet />
    </ProtectedRoute>
  );
}