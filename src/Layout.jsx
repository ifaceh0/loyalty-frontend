import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./Footer.jsx";

function resolveRouteRole(pathname) {
  if (pathname.startsWith("/shopkeeper")) return "shopkeeper";
  if (pathname.startsWith("/user")) return "user";
  if (pathname.startsWith("/employee")) return "employee";
  return null;
}

function Layout() {
  const location = useLocation();
  const routeRole = resolveRouteRole(location.pathname);

  const isDashboardRoute =
    location.pathname.startsWith("/user/dashboard") ||
    location.pathname.startsWith("/shopkeeper/dashboard") ||
    location.pathname.startsWith("/employee/dashboard");

  useEffect(() => {
    if (routeRole) {
      document.documentElement.setAttribute("data-role", routeRole);
    } else {
      document.documentElement.removeAttribute("data-role");
    }

    return () => {
      document.documentElement.removeAttribute("data-role");
    };
  }, [routeRole]);

  return (
    <div
      data-role={routeRole || undefined}
      className="min-h-screen flex flex-col bg-brand-bg text-brand-text font-sans antialiased selection:bg-brand-soft selection:text-brand-primary"
    >
      {!isDashboardRoute && <Header />}
      <main className="flex-1 min-w-0 flex flex-col">
        <Outlet />
      </main>
      {!isDashboardRoute && <Footer />}
    </div>
  );
}

export default Layout;