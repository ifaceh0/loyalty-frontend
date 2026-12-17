// import { useEffect } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import { API_BASE_URL } from "../../apiConfig";

// function SsoLogin() {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = searchParams.get("token");

//     if (!token) {
//       navigate("/signin");
//       return;
//     }

//     const doSsoLogin = async () => {
//       try {
//         const res = await fetch(`${API_BASE_URL}/api/auth/sso-login`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           credentials: "include",
//           body: JSON.stringify({ transferToken: token }),
//         });

//         if (!res.ok) {
//           const err = await res.json().catch(() => ({}));
//           throw new Error(err.message || err.error || "SSO login failed");
//         }

//         const data = await res.json();

//         // Store the same things you store after normal login
//         localStorage.setItem("isLoggedIn", "true");
//         localStorage.setItem("id", String(data.id || ""));
//         localStorage.setItem("name", data.name || "");
//         localStorage.setItem("companyEmail", data.companyEmail || "");
//         localStorage.setItem("role", data.role || "SHOPKEEPER");
//         localStorage.setItem("email", data.email || "");
//         localStorage.setItem("country", data.country || "");

//         if (data.allowedApplications) {
//           localStorage.setItem("allowedApplications", JSON.stringify(data.allowedApplications));
//         }

//         if (data.role === "EMPLOYEE") {
//           if (data.userId) {
//             localStorage.setItem("employeeUserId", String(data.userId));
//           }
//           navigate("/employee/dashboard");
//         } else {
//           navigate("/shopkeeper/dashboard");
//         }
//       } catch (err) {
//         console.error(err);
//         alert(err.message || "SSO failed. Please login normally.");
//         navigate("/signin");
//       }
//     };

//     doSsoLogin();
//   }, [searchParams, navigate]);

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 relative overflow-hidden">
//       {/* Background decoration */}
//       <div className="absolute inset-0 overflow-hidden">
//         <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl"></div>
//         <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl"></div>
//       </div>

//       <div className="relative z-10 text-center px-6">
//         {/* Logo / Brand */}
//         <div className="mb-8 flex justify-center">
//           <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-xl">
//             <svg
//               className="w-8 h-8 text-white"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M13 10V3L4 14h7v7l9-11h-7z"
//               />
//             </svg>
//           </div>
//         </div>

//         {/* Main card */}
//         <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-10 shadow-2xl max-w-md w-full mx-auto">
//           {/* Spinner */}
//           <div className="relative w-16 h-16 mx-auto mb-6">
//             <div className="absolute inset-0 rounded-full border-4 border-white/20"></div>
//             <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-indigo-400 border-r-blue-400 animate-spin"></div>
//           </div>

//           <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">
//             Signing you in
//           </h1>
//           <p className="text-indigo-200 text-sm mb-1">
//             Securely transferring your session
//           </p>
//           <p className="text-indigo-300/70 text-xs">
//             This will only take a moment...
//           </p>

//           {/* Progress dots */}
//           <div className="flex justify-center gap-1.5 mt-8">
//             <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
//             <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
//             <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
//           </div>
//         </div>

//         {/* Footer text */}
//         <p className="mt-8 text-indigo-300/50 text-xs">
//           Powered by Interface Hub secure single sign-on
//         </p>
//       </div>
//     </div>
//   );
// }

// export default SsoLogin;







import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ShieldCheck,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Lock,
} from "lucide-react";
import { API_BASE_URL } from "../../apiConfig";

function SsoLogin() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [statusError, setStatusError] = useState("");
  const [statusStep, setStatusStep] = useState("verifying");

  useEffect(() => {
    const token = searchParams.get("token");

    if (!token) {
      navigate("/signin", { replace: true });
      return;
    }

    let isCancelled = false;

    const doSsoLogin = async () => {
      try {
        setStatusError("");
        setStatusStep("verifying");

        const res = await fetch(`${API_BASE_URL}/api/auth/sso-login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ transferToken: token }),
        });

        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(
            err.message ||
              err.error ||
              t("ssoLogin.error.failed", { defaultValue: "SSO login failed" })
          );
        }

        const data = await res.json();
        if (isCancelled) return;

        setStatusStep("routing");

        // Store the same things you store after normal login
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("id", String(data.id || ""));
        localStorage.setItem("name", data.name || "");
        localStorage.setItem("companyEmail", data.companyEmail || "");
        localStorage.setItem("role", data.role || "SHOPKEEPER");
        localStorage.setItem("email", data.email || "");
        localStorage.setItem("country", data.country || "");

        if (data.allowedApplications) {
          localStorage.setItem(
            "allowedApplications",
            JSON.stringify(data.allowedApplications)
          );
        }

        if (data.role === "EMPLOYEE") {
          if (data.userId) {
            localStorage.setItem("employeeUserId", String(data.userId));
          }
          navigate("/employee/dashboard", { replace: true });
        } else {
          navigate("/shopkeeper/dashboard", { replace: true });
        }
      } catch (err) {
        if (isCancelled) return;
        console.error(err);
        const message =
          err.message ||
          t("ssoLogin.error.fallback", {
            defaultValue: "SSO failed. Please login normally.",
          });
        setStatusError(message);
      }
    };

    doSsoLogin();

    return () => {
      isCancelled = true;
    };
  }, [searchParams, navigate, t]);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0B1020] px-4 py-12 text-white antialiased">
      {/* Subtle Ambient Glow & Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-emerald-500/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 w-full max-w-md">
        {/* Brand Header */}
        <div className="mb-6 flex items-center justify-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white ring-1 ring-emerald-400/30 shadow-xs">
            <span className="text-xs font-bold tracking-wider">LH</span>
          </div>
          <div className="text-left">
            <p className="text-sm font-bold tracking-tight text-white">
              LoyaltyHub
            </p>
            <p className="text-[11px] text-slate-400">
              {t("ssoLogin.eyebrow", { defaultValue: "Single Sign-On Handshake" })}
            </p>
          </div>
        </div>

        {/* Main Card */}
        <div className="rounded-2xl border border-white/10 bg-[#11182C]/95 p-7 shadow-2xl sm:p-9">
          {statusError ? (
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-rose-400/25 bg-rose-500/10 text-rose-400">
                <AlertCircle className="h-6 w-6" aria-hidden="true" />
              </div>

              <h1 className="text-xl font-bold tracking-tight text-white">
                {t("ssoLogin.errorTitle", {
                  defaultValue: "Session transfer interrupted",
                })}
              </h1>

              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {statusError}
              </p>

              <button
                type="button"
                onClick={() => navigate("/signin", { replace: true })}
                className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-600/25"
              >
                <span>
                  {t("ssoLogin.returnSignIn", {
                    defaultValue: "Continue to Sign In",
                  })}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="text-center">
              <div className="relative mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-400">
                <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
              </div>

              <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                {t("ssoLogin.title", { defaultValue: "Signing you in" })}
              </h1>

              <p className="mt-1.5 text-sm text-slate-300">
                {t("ssoLogin.subtitle", {
                  defaultValue: "Verifying your transfer token and workspace permissions",
                })}
              </p>

              {/* Progress Steps */}
              <div className="mt-6 space-y-2.5 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5 text-left text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-slate-200">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>
                      {t("ssoLogin.steps.token", {
                        defaultValue: "Transfer token validated",
                      })}
                    </span>
                  </span>
                  <span className="text-[11px] font-medium text-emerald-300">
                    {t("ssoLogin.done", { defaultValue: "Ready" })}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-slate-300">
                    <Lock
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>
                      {statusStep === "routing"
                        ? t("ssoLogin.steps.routingActive", {
                            defaultValue: "Opening your workspace...",
                          })
                        : t("ssoLogin.steps.session", {
                            defaultValue: "Syncing account & role profile",
                          })}
                    </span>
                  </span>
                  <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Security Note */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck
            className="h-4 w-4 shrink-0 text-emerald-400"
            aria-hidden="true"
          />
          <span>
            {t("ssoLogin.footer", {
              defaultValue: "Protected single sign-on session transfer",
            })}
          </span>
        </div>
      </div>
    </div>
  );
}

export default SsoLogin;