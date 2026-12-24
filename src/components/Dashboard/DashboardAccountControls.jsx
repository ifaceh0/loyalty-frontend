import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LogOut, ShieldCheck, UserRound } from "lucide-react";
import { useTranslation } from "react-i18next";
import { API_BASE_URL } from "../../apiConfig";
import { fetchWithAuth } from "../../auth/fetchWithAuth";
import { clearClientSession } from "../../auth/session";
import { getRoleTheme } from "../../theme/designTokens";
import LanguageSelector from "../Header/LanguageSelector";

const LOGOUT_API = `${API_BASE_URL}/api/auth/logout`;

export default function DashboardAccountControls({ role }) {
  const [userName, setUserName] = useState(() => localStorage.getItem("name") || "");
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const roleTheme = getRoleTheme(role);
  const avatarClass = roleTheme ? roleTheme.classes.avatarBg : "bg-slate-800 text-white";
  const bannerClass = roleTheme
    ? roleTheme.classes.accountBanner
    : "bg-slate-50/90 border border-slate-200/80";
  const statusTextClass = roleTheme ? roleTheme.classes.accountRoleText : "text-slate-600";
  const focusClass = roleTheme
    ? roleTheme.classes.focusRing
    : "focus-visible:ring-2 focus-visible:ring-slate-600 focus-visible:ring-offset-2";

  // const clearClientSession = () => {
  //   localStorage.clear();
  //   setUserName("");
  // };

  const clearSession = () => {
    clearClientSession();
    setUserName("");
  };

  useEffect(() => {
    let cancelled = false;

    // const verifySession = async () => {
    //   if (localStorage.getItem("isLoggedIn") !== "true") {
    //     if (!cancelled) setUserName("");
    //     return;
    //   }

    //   try {
    //     const response = await fetch(`${API_BASE_URL}/api/auth/current-user`, {
    //       credentials: "include",
    //     });
    //     if (cancelled) return;

    //     if (!response.ok) {
    //       clearClientSession();
    //       navigate("/signin", { replace: true });
    //       return;
    //     }

    //     setUserName(localStorage.getItem("name") || "");
    //   } catch {
    //     if (!cancelled) setUserName(localStorage.getItem("name") || "");
    //   }
    // };

    const verifySession = async () => {
      if (localStorage.getItem("isLoggedIn") !== "true") {
        if (!cancelled) setUserName("");
        return;
      }

      try {
        const response = await fetchWithAuth(
          `${API_BASE_URL}/api/auth/current-user`
        );

        if (cancelled) return;

        if (response.status === 401) {
          setUserName("");
          return;
        }

        if (response.ok) {
          setUserName(localStorage.getItem("name") || "");
        }

        // For 403, 500, or other errors, don't clear the session.
      } catch (error) {
        if (!cancelled) {
          console.error("Session verification failed:", error);
        }
      }
    };

    verifySession();

    const onVisible = () => {
      if (document.visibilityState === "visible") verifySession();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [location, navigate]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // const handleLogout = async () => {
  //   try {
  //     await fetch(LOGOUT_API, { method: "POST", credentials: "include" });
  //   } catch {
  //     // The local session is still cleared if the backend cannot be reached.
  //   }
  //   clearClientSession();
  //   setMenuOpen(false);
  //   navigate("/signin");
  // };

  const handleLogout = () => {
    // Start backend logout to invalidate the server-side session.
    fetch(LOGOUT_API, {
      method: "POST",
      credentials: "include",
    }).catch((error) => {
      console.error("Backend logout request failed:", error);
    });

    // Clear the local session immediately.
    clearClientSession();

    setUserName("");
    setMenuOpen(false);

    navigate("/signin", { replace: true });
  };

  const initial = userName?.trim()?.charAt(0)?.toUpperCase();
  const displayName = userName || t("header.accountFallback", { defaultValue: "Account" });

  return (
    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
      <div className="block">
        <LanguageSelector />
      </div>

      <span className="hidden h-5 w-px bg-slate-200/80 sm:block" aria-hidden="true" />

      <div className="relative">
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className={`flex max-w-[12rem] items-center gap-2.5 rounded-full px-1.5 py-1 text-slate-700 transition-colors hover:bg-slate-100/70 focus-visible:outline-none sm:max-w-[16rem] ${focusClass}`}
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          aria-label={t("header.accountMenu", { defaultValue: "Account menu" })}
        >
          <span className="relative flex shrink-0">
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ring-1 ring-inset ring-black/5 ${avatarClass}`}
            >
              {initial || <UserRound size={14} aria-hidden="true" />}
            </span>
            <span
              className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white"
              aria-hidden="true"
            />
          </span>

          <span className="hidden min-w-0 flex-1 flex-col items-start text-left sm:flex">
            <span className="w-full truncate text-xs font-semibold leading-tight text-slate-900">
              {displayName}
            </span>
            {roleTheme?.label && (
              <span className={`w-full truncate text-[10px] font-medium leading-tight ${statusTextClass}`}>
                {roleTheme.label}
              </span>
            )}
          </span>
        </button>

        {menuOpen && (
          <>
            <button
              type="button"
              aria-label={t("common.close", { defaultValue: "Close account menu" })}
              className="fixed inset-0 z-40 cursor-default"
              onClick={() => setMenuOpen(false)}
            />
            <div
              role="menu"
              className="absolute right-0 top-full z-50 mt-2 w-56 origin-top-right rounded-2xl border border-slate-200/90 bg-white p-2 shadow-dropdown ring-1 ring-black/[0.03]"
            >
              {/* Account Identity Card */}
              <div className={`rounded-xl p-2 ${bannerClass}`}>
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold shadow-2xs ring-1 ring-inset ring-black/5 ${avatarClass}`}
                  >
                    {initial || <UserRound size={12} aria-hidden="true" />}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-slate-900">
                      {displayName}
                    </p>
                    {/* <div className="mt-0.5 flex items-center gap-1.5">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                        aria-hidden="true"
                      />
                      <p className={`truncate text-xs font-medium ${statusTextClass}`}>
                        {roleTheme?.label
                          ? `${roleTheme.label} · ${t("header.activeSession", {
                              defaultValue: "Active session",
                            })}`
                          : t("header.activeSession", { defaultValue: "Active session" })}
                      </p>
                    </div> */}
                  </div>
                </div>

                <div className="mt-2.5 flex items-center justify-between border-t border-slate-200/60 pt-2 text-[11px] text-slate-500">
                  <span className="inline-flex items-center gap-1 font-medium text-slate-600">
                    <ShieldCheck size={13} className="text-emerald-600" aria-hidden="true" />
                    <span>{t("header.activeSession", { defaultValue: "Active session" })}</span>
                  </span>
                  {roleTheme?.label && (
                    <span className="rounded-full bg-white/80 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-slate-700 ring-1 ring-inset ring-slate-200/80">
                      {roleTheme.label}
                    </span>
                  )}
                </div>
              </div>

              <div className="my-0.5 h-px bg-slate-100" role="separator" />

              {/* Sign Out Action */}
              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                className="group flex w-full items-center justify-between rounded px-3 py-1.5 text-left text-xs font-medium text-rose-600 transition-colors hover:bg-rose-50/90 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              >
                <span className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-rose-50 text-rose-600 transition-colors group-hover:bg-rose-100/80">
                    <LogOut size={15} aria-hidden="true" />
                  </span>
                  <span>{t("header.logout", { defaultValue: "Sign out" })}</span>
                </span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}