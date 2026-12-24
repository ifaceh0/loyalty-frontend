import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LogOut, UserRound } from "lucide-react";
import { useTranslation } from "react-i18next";
import { API_BASE_URL } from "../../apiConfig";
import { clearClientSession } from "../../auth/session";

const LOGOUT_API = `${API_BASE_URL}/api/auth/logout`;

export default function SidebarAccountFooter({ onAfterLogout }) {
  const [userName, setUserName] = useState(() => localStorage.getItem("name") || "");
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem("email") || "");
  const [loggingOut, setLoggingOut] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    setUserName(localStorage.getItem("name") || "");
    setUserEmail(localStorage.getItem("email") || "");
  }, [location]);

  // const handleLogout = async () => {
  //   if (loggingOut) return;
  //   setLoggingOut(true);
  //   try {
  //     await fetch(LOGOUT_API, { method: "POST", credentials: "include" });
  //   } catch {
  //     // Clear local session even if backend logout fails
  //   }
  //   localStorage.clear();
  //   setUserName("");
  //   setUserEmail("");
  //   setLoggingOut(false);
  //   onAfterLogout?.();
  //   navigate("/signin");
  // };

  const handleLogout = () => {
    if (loggingOut) return;

    setLoggingOut(true);

    // Invalidate the backend session.
    fetch(LOGOUT_API, {
      method: "POST",
      credentials: "include",
    }).catch((error) => {
      console.error("Backend logout request failed:", error);
    });

    // Clear local authentication immediately.
    clearClientSession();

    setUserName("");
    setUserEmail("");

    onAfterLogout?.();

    navigate("/signin", { replace: true });
  };

  const displayName =
    userName.trim() || t("header.accountFallback", { defaultValue: "Account" });
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div className="border-t border-white/10 p-3">
      <div className="flex items-center justify-between gap-2.5 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <div
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white bg-white/[0.04] text-sm font-bold text-white"
          >
            {initial || <UserRound size={14} />}
          </div>

          <div className="min-w-0">
            <p className="truncate text-xs font-semibold leading-tight text-white">
              {displayName}
            </p>
            {userEmail && (
              <p className="mt-0.5 truncate text-xs leading-tight text-slate-400">
                {userEmail}
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          title={t("header.logout", { defaultValue: "Sign out" })}
          aria-label={t("header.logout", { defaultValue: "Sign out" })}
          className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <LogOut size={14} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}