// import React, { useState } from "react";
// import {
//   Star,
//   Package,
//   Zap,
//   Shield,
//   ExternalLink,
//   Layout,
//   Mail,
//   Layers,
//   Loader2,
// } from "lucide-react";
// import { useTranslation } from "react-i18next";
// import { motion } from "framer-motion";
// import { API_BASE_URL } from "../../apiConfig";

// const SubscriptionDashboard = () => {
//   const { t } = useTranslation();
//   const [opening, setOpening] = useState(false);
//   const [error, setError] = useState("");

//   const companyEmail =
//     typeof window !== "undefined"
//       ? localStorage.getItem("companyEmail") || ""
//       : "";

//   const openSubscriptionDashboard = async () => {
//     setError("");
//     setOpening(true);
//     try {
//       const token = localStorage.getItem("token");
//       const res = await fetch(`${API_BASE_URL}/api/auth/generate-dashboard-link`, {
//         method: "POST",
//         credentials: "include",
//         headers: {
//           "Content-Type": "application/json",
//           ...(token ? { Authorization: `Bearer ${token}` } : {}),
//         },
//       });

//       const data = await res.json().catch(() => ({}));

//       if (!res.ok) {
//         throw new Error(data.error || "Failed to open subscription dashboard");
//       }
//       if (!data.url) {
//         throw new Error("No dashboard URL returned");
//       }

//       window.location.href = data.url;
//     } catch (e) {
//       setError(e.message || "Something went wrong");
//       setOpening(false);
//     }
//   };

//   const isDisabled = opening || !companyEmail;

//   const features = [
//     {
//       icon: <Star />,
//       title: t("subscriptionDashboard.features.premiumTools.title"),
//       description: t("subscriptionDashboard.features.premiumTools.desc"),
//       color: "text-indigo-600 bg-indigo-50 border-indigo-100/70",
//     },
//     {
//       icon: <Package />,
//       title: t("subscriptionDashboard.features.manageApps.title"),
//       description: t("subscriptionDashboard.features.manageApps.desc"),
//       color: "text-emerald-600 bg-emerald-50 border-emerald-100/70",
//     },
//     {
//       icon: <Zap />,
//       title: t("subscriptionDashboard.features.superFast.title"),
//       description: t("subscriptionDashboard.features.superFast.desc"),
//       color: "text-amber-600 bg-amber-50 border-amber-100/70",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-zinc-50/60 text-zinc-900 antialiased relative overflow-hidden flex flex-col justify-center py-12">
//       <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />
//       <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-zinc-400/10 rounded-full blur-[100px] pointer-events-none" />

//       <div className="relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
//         <motion.div
//           initial={{ opacity: 0, y: 16 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.4 }}
//           className="text-center max-w-7xl mb-12"
//         >
//           <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-600 text-[11px] font-bold uppercase tracking-wider mb-4">
//             <Shield size={13} />
//             <span>{t("subscriptionDashboard.features.secure.title")}</span>
//           </div>

//           <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-900 tracking-tight mb-4 leading-none">
//             {t("subscriptionDashboard.hero.title")}
//           </h1>

//           <p className="text-zinc-500 text-sm sm:text-base font-medium max-w-xl mx-auto leading-relaxed">
//             {t("subscriptionDashboard.hero.subtitle")}
//           </p>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, scale: 0.98 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ delay: 0.1, duration: 0.4 }}
//           className="w-full bg-white border border-zinc-200 rounded-md p-6 sm:p-10 shadow-sm relative overflow-hidden"
//         >
//           <div className="absolute -top-10 -right-10 p-8 opacity-[0.02] text-zinc-950 pointer-events-none hidden sm:block">
//             <Layout size={240} />
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
//             <div className="lg:col-span-5 space-y-6 text-center lg:text-left border-b lg:border-b-0 lg:border-r border-zinc-100 pb-8 lg:pb-0 lg:pr-8">
//               <div className="space-y-2">
//                 <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
//                   <Mail size={12} /> {t("subscriptionDashboard.bottom.emailLabel")}
//                 </span>
//                 <p className="text-lg font-bold text-zinc-900 tracking-tight truncate px-2 lg:px-0">
//                   {companyEmail || t("subscriptionDashboard.bottom.notLoggedIn")}
//                 </p>
//               </div>

//               <div className="pt-2 space-y-2">
//                 <button
//                   type="button"
//                   onClick={openSubscriptionDashboard}
//                   disabled={isDisabled}
//                   className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-2 font-bold text-sm rounded-full transition-all shadow-sm active:scale-98 ${
//                     isDisabled
//                       ? "bg-zinc-200 text-zinc-400 cursor-not-allowed"
//                       : "bg-zinc-900 hover:bg-zinc-800 text-white"
//                   }`}
//                 >
//                   {opening ? (
//                     <>
//                       <Loader2 size={14} className="animate-spin shrink-0" />
//                       <span>Opening...</span>
//                     </>
//                   ) : (
//                     <>
//                       <span>{t("subscriptionDashboard.hero.ctaMain")}</span>
//                       <ExternalLink size={14} className="text-zinc-400 shrink-0" />
//                     </>
//                   )}
//                 </button>

//                 {error && (
//                   <p className="text-sm font-medium text-rose-600">{error}</p>
//                 )}

//                 {!companyEmail && (
//                   <p className="text-[11px] text-zinc-400 font-medium">
//                     Sign in as shop owner to open the subscription dashboard.
//                   </p>
//                 )}
//               </div>
//             </div>

//             <div className="lg:col-span-7 space-y-3.5 w-full">
//               <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-1 text-center lg:text-left">
//                 Included Module Capabilities
//               </span>

//               {features.map((f, i) => (
//                 <div
//                   key={i}
//                   className="flex items-start gap-4 p-4 bg-zinc-50/50 border border-zinc-200/60 rounded-md transition-all hover:bg-white hover:shadow-sm"
//                 >
//                   <div
//                     className={`w-9 h-9 rounded-md flex items-center justify-center border shrink-0 ${f.color}`}
//                   >
//                     {React.cloneElement(f.icon, { size: 16, strokeWidth: 2.5 })}
//                   </div>
//                   <div className="space-y-0.5">
//                     <h4 className="text-xs font-bold text-zinc-800 tracking-tight">
//                       {f.title}
//                     </h4>
//                     <p className="text-[11px] text-zinc-400 font-medium leading-relaxed">
//                       {f.description}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.2 }}
//           className="mt-10 inline-flex items-center gap-3 text-[10px] font-bold tracking-widest text-zinc-400"
//         >
//           <Layers size={12} className="text-zinc-300" />
//           <span>LoyaltyHub Secure Gateway</span>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default SubscriptionDashboard;






import React, { useState } from "react";
import {
  Star,
  Package,
  Zap,
  Shield,
  ExternalLink,
  Layout,
  Mail,
  Layers,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Lock,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { API_BASE_URL } from "../../apiConfig";

const SubscriptionDashboard = () => {
  const { t } = useTranslation();
  const [opening, setOpening] = useState(false);
  const [error, setError] = useState("");

  const companyEmail =
    typeof window !== "undefined"
      ? localStorage.getItem("companyEmail") || ""
      : "";

  const openSubscriptionDashboard = async () => {
    setError("");
    setOpening(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/auth/generate-dashboard-link`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Failed to open subscription dashboard");
      }
      if (!data.url) {
        throw new Error("No dashboard URL returned");
      }

      window.location.href = data.url;
    } catch (e) {
      setError(e.message || "Something went wrong");
      setOpening(false);
    }
  };

  const isDisabled = opening || !companyEmail;

  const features = [
    {
      icon: <Star />,
      title: t("subscriptionDashboard.features.premiumTools.title"),
      description: t("subscriptionDashboard.features.premiumTools.desc"),
      badge: "Pro Suite",
      iconStyle:
        "text-indigo-600 bg-indigo-50/90 border-indigo-200/70 group-hover:border-indigo-300",
    },
    {
      icon: <Package />,
      title: t("subscriptionDashboard.features.manageApps.title"),
      description: t("subscriptionDashboard.features.manageApps.desc"),
      badge: "Billing & Plan",
      iconStyle:
        "text-emerald-600 bg-emerald-50/90 border-emerald-200/70 group-hover:border-emerald-300",
    },
    {
      icon: <Zap />,
      title: t("subscriptionDashboard.features.superFast.title"),
      description: t("subscriptionDashboard.features.superFast.desc"),
      badge: "Instant Access",
      iconStyle:
        "text-amber-600 bg-amber-50/90 border-amber-200/70 group-hover:border-amber-300",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50/90 text-slate-900 antialiased selection:bg-indigo-100 selection:text-indigo-900 relative overflow-x-hidden flex flex-col justify-between py-6">
      {/* Subtle Ambient Background Accents */}
      {/* <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[320px] bg-indigo-500/[0.05] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[420px] h-[320px] bg-slate-300/20 rounded-full blur-3xl pointer-events-none" /> */}

      <div className="relative z-10 max-w-7xl w-full mx-auto px-2 sm:px-4 my-auto">
        {/* Hero Header */}
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-indigo-700 border border-indigo-200/80 shadow-2xs mb-4">
            <Shield className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <span>{t("subscriptionDashboard.features.secure.title")}</span>
          </div>

          <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-slate-900 leading-[1.15] mb-3">
            {t("subscriptionDashboard.hero.title")}
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
            {t("subscriptionDashboard.hero.subtitle")}
          </p>
        </motion.header>

        {/* Main Workspace Card */}
        <motion.section
          aria-label="Subscription portal access"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.35 }}
          className="rounded-lg bg-white border border-slate-200/90 shadow-xs overflow-hidden relative"
        >
          {/* Subtle Watermark */}
          <div className="absolute -bottom-10 -right-10 text-slate-900/[0.02] pointer-events-none hidden lg:block">
            <Layout size={240} strokeWidth={1.25} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 relative z-10">
            {/* Left Column: Account Context & Portal Launch */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 bg-slate-50/55 border-b lg:border-b-0 lg:border-r border-slate-200/80 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Portal Session
                  </span>
                  {companyEmail ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Verified Owner
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-600/20">
                      <Lock className="w-3 h-3 text-amber-700" />
                      Auth Required
                    </span>
                  )}
                </div>

                {/* Account Identity Box */}
                <div className="rounded-md bg-white border border-slate-200/85 p-4 shadow-2xs">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{t("subscriptionDashboard.bottom.emailLabel")}</span>
                  </div>
                  <p
                    title={companyEmail || t("subscriptionDashboard.bottom.notLoggedIn")}
                    className={`text-sm sm:text-base font-semibold tracking-tight truncate ${
                      companyEmail ? "text-slate-900" : "text-slate-400 italic"
                    }`}
                  >
                    {companyEmail || t("subscriptionDashboard.bottom.notLoggedIn")}
                  </p>
                </div>

                {/* Primary CTA & Status Feedback */}
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={openSubscriptionDashboard}
                    disabled={isDisabled}
                    className={`w-full inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3 text-xs font-semibold transition-all focus:outline-none focus:ring-4 focus:ring-indigo-600/15 active:scale-[0.99] ${
                      isDisabled
                        ? "bg-slate-200/90 text-slate-400 cursor-not-allowed border border-slate-200"
                        : "bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white shadow-xs cursor-pointer"
                    }`}
                  >
                    {opening ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                        <span>Opening...</span>
                      </>
                    ) : (
                      <>
                        <span>{t("subscriptionDashboard.hero.ctaMain")}</span>
                        <ExternalLink
                          className={`w-4 h-4 shrink-0 ${
                            isDisabled ? "text-slate-400" : "text-indigo-200"
                          }`}
                        />
                      </>
                    )}
                  </button>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-md bg-rose-50 border border-rose-200/80 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-rose-700"
                    >
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  {!companyEmail && (
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Sign in as shop owner to open the subscription dashboard.
                    </p>
                  )}
                </div>
              </div>

              {/* Session Security Note */}
              <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs text-slate-500">
                <span>One-time signed redirect</span>
                <span className="font-medium text-slate-700">TLS Protected</span>
              </div>
            </div>

            {/* Right Column: Included Module Capabilities */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Included Module Capabilities
                </h2>
                <span className="text-xs font-medium text-slate-400">
                  {features.length} modules
                </span>
              </div>

              <div className="space-y-3.5">
                {features.map((f, i) => (
                  <div
                    key={i}
                    className="group flex items-start gap-4 rounded-md bg-white border border-slate-200/80 p-4 shadow-2xs hover:border-slate-300 hover:bg-slate-50/40 transition-all"
                  >
                    <div
                      className={`w-10 h-10 rounded flex items-center justify-center border shrink-0 transition-colors ${f.iconStyle}`}
                    >
                      {React.cloneElement(f.icon, {
                        size: 18,
                        strokeWidth: 2,
                      })}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <h3 className="text-sm font-semibold text-slate-900 tracking-tight">
                          {f.title}
                        </h3>
                        <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                          {f.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {f.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Gateway Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.18 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-xs font-medium text-slate-500"
        >
          <span className="inline-flex items-center gap-1.5 text-slate-600 font-semibold">
            <Layers className="w-3.5 h-3.5 text-indigo-600" />
            <span>LoyaltyHub Secure Gateway</span>
          </span>
          <span className="hidden sm:inline text-slate-300">•</span>
          <span>Subscription &amp; Billing Management</span>
        </motion.footer>
      </div>
    </div>
  );
};

export default SubscriptionDashboard;