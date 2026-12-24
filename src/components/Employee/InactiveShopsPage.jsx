// import { useState, useEffect } from 'react';
// import { Store, Calendar, Clock, AlertCircle, Loader2, Mail, Phone, ShieldAlert } from 'lucide-react';
// import { useTranslation } from 'react-i18next';
// import { motion, AnimatePresence } from 'framer-motion';
// import { API_BASE_URL } from '../../apiConfig';
// import { fetchWithAuth } from "../../auth/fetchWithAuth";

// const API_BASE = `${API_BASE_URL}/api`;

// export default function InactiveShopsPage() {
//   const { t } = useTranslation();
//   const [userId, setUserId] = useState(null);
//   const [inactiveShops, setInactiveShops] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     const role = localStorage.getItem("role");
//     const employeeUserId = localStorage.getItem("employeeUserId");

//     if (role !== "EMPLOYEE") {
//       setError(t('inactiveShops.error.notEmployee'));
//       setLoading(false);
//       return;
//     }
//     if (!employeeUserId) {
//       setError(t('inactiveShops.error.noUserId'));
//       setLoading(false);
//       return;
//     }
//     setUserId(employeeUserId);
//   }, [t]);

//   useEffect(() => {
//     if (!userId) return;
//     const fetchInactiveShops = async () => {
//       setLoading(true);
//       try {
//         const res = await fetchWithAuth(`${API_BASE}/employee/my-inactive-shops?userId=${userId}`, {
//           method: 'GET',
//           credentials: 'include'
//         });
//         if (!res.ok) throw new Error(t('inactiveShops.error.loadFailed'));
//         const data = await res.json();
//         setInactiveShops(data);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchInactiveShops();
//   }, [userId, t]);

//   const formatDate = (dateString) => {
//     if (!dateString) return "—";
//     return new Date(dateString).toLocaleDateString(undefined, {
//       month: 'short',
//       day: 'numeric',
//       year: 'numeric'
//     });
//   };

//   return (
//     <div className="min-h-screen bg-zinc-50/60 text-zinc-900 antialiased font-sans">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
//         {/* Module Header Panel */}
//         <header className="mb-10 border-b border-zinc-200/80 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//           <div>
//             <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-600 mb-1">
//               <ShieldAlert className="w-3.5 h-3.5" />
//               <span>Deactivated Registries</span>
//             </div>
//             <h1 className="text-xl md:text-2xl font-extrabold text-zinc-900 tracking-tight">
//               {t('inactiveShops.title')}
//             </h1>
//             <p className="text-zinc-500 text-sm max-w-xl font-medium mt-1">
//               {t('inactiveShops.subtitle')}
//             </p>
//           </div>

//           <div className="flex items-center gap-2 bg-white border border-zinc-200 shadow-sm px-3.5 py-1 rounded-full self-start sm:self-auto">
//             <span className="relative flex h-1.5 w-1.5">
//               <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-rose-500"></span>
//             </span>
//             <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 font-mono">
//               {t('inactiveShops.status.inactive')}
//             </span>
//           </div>
//         </header>

//         {/* Dynamic App Shell States */}
//         {loading && (
//           <div className="bg-white border border-zinc-200 rounded-md flex flex-col items-center justify-center py-28 text-center shadow-sm">
//             <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mb-3" />
//             <p className="text-zinc-500 text-sm font-medium tracking-wide">Syncing Archived Storefronts...</p>
//           </div>
//         )}

//         {error && (
//           <div className="bg-white border border-zinc-200 rounded-md flex flex-col items-center justify-center py-20 text-center shadow-sm max-w-md mx-auto">
//             <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center mb-4">
//               <AlertCircle className="w-6 h-6 text-rose-600" />
//             </div>
//             <h3 className="text-base font-bold text-zinc-900 mb-1">Retrieval Error</h3>
//             <p className="text-zinc-500 text-xs font-medium max-w-sm px-4">{error}</p>
//           </div>
//         )}

//         {!loading && !error && inactiveShops.length === 0 && (
//           <div className="bg-white rounded-md border border-zinc-200/80 p-16 text-center shadow-sm max-w-xl mx-auto">
//             <div className="w-12 h-12 bg-zinc-50 border border-zinc-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-zinc-400 shadow-sm">
//               <Store className="w-5 h-5" />
//             </div>
//             <h3 className="text-base font-bold text-zinc-800 tracking-tight">{t('inactiveShops.empty.title')}</h3>
//             <p className="text-zinc-400 text-xs font-medium mt-1">{t('inactiveShops.empty.message')}</p>
//           </div>
//         )}

//         {/* Store Grid Array */}
//         {!loading && !error && (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             <AnimatePresence>
//               {inactiveShops.map((shop, idx) => (
//                 <motion.div
//                   key={shop.shopId}
//                   initial={{ opacity: 0, y: 12 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: idx * 0.04, duration: 0.3 }}
//                   className="group bg-white border border-zinc-200 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-zinc-300 transition-all flex flex-col justify-between"
//                 >
//                   <div>
//                     {/* Logo Well Frame */}
//                     <div className="h-40 rounded-xl bg-zinc-50 mb-4 flex items-center justify-center overflow-hidden border border-zinc-100 shadow-inner relative">
//                       {shop.shopLogoBase64 ? (
//                         <img
//                           src={`data:image/png;base64,${shop.shopLogoBase64}`}
//                           alt={shop.shopName}
//                           className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
//                         />
//                       ) : (
//                         <Store className="w-10 h-10 text-zinc-200" />
//                       )}
                      
//                       <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-50 text-[10px] font-bold uppercase tracking-wide border border-rose-100 text-rose-700">
//                         {t('inactiveShops.status.inactive')}
//                       </span>
//                     </div>

//                     {/* Shop Description Meta */}
//                     <div className="space-y-1 px-0.5">
//                       <h3 className="text-sm font-bold text-zinc-900 truncate tracking-tight group-hover:text-indigo-600 transition-colors">
//                         {window.localStorage.getItem('i18nextLng') === 'ar' ? shop.shopName : shop.shopName}
//                       </h3>
//                       <p className="text-[11px] text-zinc-400 font-semibold uppercase tracking-wider truncate">
//                         {shop.companyName || "Independent Operator"}
//                       </p>
//                     </div>

//                     {/* Audit Logs Lists */}
//                     <div className="mt-4 bg-zinc-50 border border-zinc-100 rounded-xl p-3 space-y-2 text-xs font-medium">
//                       <div className="flex items-center justify-between">
//                         <span className="text-zinc-400 font-semibold">{t('inactiveShops.labels.joined')}</span>
//                         <span className="text-zinc-700 font-bold">{formatDate(shop.joinDate)}</span>
//                       </div>
//                       <div className="flex items-center justify-between border-t border-zinc-200/60 pt-2">
//                         <span className="text-zinc-400 font-semibold">{t('inactiveShops.labels.deactivated')}</span>
//                         <span className="text-rose-600 font-bold">{formatDate(shop.resignDate)}</span>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Operational Contact Block Footer */}
//                   <div className="mt-4 pt-3 border-t border-zinc-100 flex flex-col gap-2 text-xs text-zinc-500 font-medium">
//                     <div className="inline-flex items-center gap-2 min-w-0 hover:text-zinc-800 transition-colors">
//                       <Mail className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
//                       <span className="truncate text-[11px] font-semibold">{shop.companyEmail}</span>
//                     </div>
//                     <div className="inline-flex items-center gap-2">
//                       <Phone className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
//                       <span className="text-[11px] font-semibold">{shop.companyPhone || "No primary contact"}</span>
//                     </div>
//                   </div>

//                 </motion.div>
//               ))}
//             </AnimatePresence>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }










import { useState, useEffect } from "react";
import {
  Store,
  AlertCircle,
  Mail,
  Phone,
  ShieldAlert,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { API_BASE_URL } from "../../apiConfig";
import { fetchWithAuth } from "../../auth/fetchWithAuth";

const API_BASE = `${API_BASE_URL}/api`;

export default function InactiveShopsPage() {
  const { t } = useTranslation();
  const [userId, setUserId] = useState(null);
  const [inactiveShops, setInactiveShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const role = localStorage.getItem("role");
    const employeeUserId = localStorage.getItem("employeeUserId");

    if (role !== "EMPLOYEE") {
      setError(t("inactiveShops.error.notEmployee"));
      setLoading(false);
      return;
    }
    if (!employeeUserId) {
      setError(t("inactiveShops.error.noUserId"));
      setLoading(false);
      return;
    }
    setUserId(employeeUserId);
  }, [t]);

  useEffect(() => {
    if (!userId) return;
    const fetchInactiveShops = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetchWithAuth(
          `${API_BASE}/employee/my-inactive-shops?userId=${encodeURIComponent(
            userId,
          )}`,
          {
            method: "GET",
            credentials: "include",
          },
        );
        if (!res.ok) throw new Error(t("inactiveShops.error.loadFailed"));
        const data = await res.json();
        setInactiveShops(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || t("inactiveShops.error.loadFailed"));
      } finally {
        setLoading(false);
      }
    };
    fetchInactiveShops();
  }, [userId, t]);

  const formatDate = (dateString) => {
    if (!dateString) return "—";
    return new Date(dateString).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50/70 font-sans text-slate-900 antialiased">
      <div className="mx-auto max-w-7xl px-2 py-2 sm:px-4">
        {/* Module Header Panel */}
        <header className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200/90 pb-6 sm:flex-row sm:items-center">
          <div>
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-rose-700">
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {t("inactiveShops.eyebrow", {
                  defaultValue: "Deactivated Registries",
                })}
              </span>
            </div>
            <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
              {t("inactiveShops.title")}
            </h1>
            <p className="mt-1 max-w-xl text-xs font-medium text-slate-500">
              {t("inactiveShops.subtitle")}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-rose-200/80 bg-rose-50 px-3.5 py-1 shadow-card sm:self-auto">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-600" aria-hidden="true" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-700">
              {t("inactiveShops.status.inactive")}
            </span>
          </div>
        </header>

        {/* Loading Skeleton State */}
        {loading && (
          <div
            aria-busy="true"
            aria-label={t("inactiveShops.loading", {
              defaultValue: "Syncing Archived Storefronts...",
            })}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-lg border border-slate-200/90 bg-white p-4 shadow-card"
              >
                <div className="mb-4 h-40 rounded-lg bg-slate-100" />
                <div className="mb-2 h-4 w-3/4 rounded bg-slate-200" />
                <div className="mb-4 h-3 w-1/2 rounded bg-slate-100" />
                <div className="space-y-2 rounded-lg border border-slate-100 bg-slate-50 p-3">
                  <div className="h-3 w-full rounded bg-slate-200/80" />
                  <div className="h-3 w-5/6 rounded bg-slate-200/80" />
                </div>
                <div className="mt-4 space-y-2 border-t border-slate-100 pt-3">
                  <div className="h-3 w-2/3 rounded bg-slate-100" />
                  <div className="h-3 w-1/2 rounded bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div
            role="alert"
            className="mx-auto flex max-w-md flex-col items-center justify-center rounded-lg border border-rose-200/80 bg-white py-16 px-6 text-center shadow-card"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded bg-rose-50">
              <AlertCircle className="h-6 w-6 text-rose-700" aria-hidden="true" />
            </div>
            <h3 className="mb-1 text-base font-bold text-slate-900">
              {t("inactiveShops.error.title", {
                defaultValue: "Retrieval Error",
              })}
            </h3>
            <p className="max-w-sm text-xs font-medium text-slate-500">
              {error}
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && inactiveShops.length === 0 && (
          <div className="mx-auto max-w-xl rounded-lg border border-slate-200/90 bg-white p-14 text-center shadow-card">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded border border-indigo-100 bg-indigo-50 text-indigo-700">
              <Store className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold tracking-tight text-slate-900">
              {t("inactiveShops.empty.title")}
            </h3>
            <p className="mt-1 text-xs font-medium text-slate-500">
              {t("inactiveShops.empty.message")}
            </p>
          </div>
        )}

        {/* Store Grid Array */}
        {!loading && !error && inactiveShops.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence>
              {inactiveShops.map((shop, idx) => (
                <motion.div
                  key={shop.shopId}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.28 }}
                  className="group flex flex-col justify-between rounded-md border border-slate-200/90 bg-white p-4 shadow-card transition-all hover:border-indigo-200 hover:shadow-md"
                >
                  <div>
                    {/* Logo Well Frame */}
                    <div className="relative mb-4 flex h-40 items-center justify-center overflow-hidden rounded-md border border-slate-200/70 bg-slate-50">
                      {shop.shopLogoBase64 ? (
                        <img
                          src={`data:image/png;base64,${shop.shopLogoBase64}`}
                          alt={shop.shopName}
                          className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <Store className="h-10 w-10 text-slate-300" aria-hidden="true" />
                      )}

                      <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-rose-200/80 bg-rose-50 px-2.5 py-0.5 text-[8px] font-bold tracking-wide text-rose-700">
                        {t("inactiveShops.status.inactive")}
                      </span>
                    </div>

                    {/* Shop Description Meta */}
                    <div className="space-y-1 px-0.5">
                      <h3 className="truncate text-xs font-bold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-700">
                        {shop.shopName}
                      </h3>
                      <p className="truncate text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        {shop.companyName ||
                          t("inactiveShops.labels.independentOperator", {
                            defaultValue: "Independent Operator",
                          })}
                      </p>
                    </div>

                    {/* Audit Dates Block */}
                    <div className="mt-4 space-y-2 rounded-md border border-slate-200/70 bg-slate-50 p-3 text-xs font-medium">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-500">
                          {t("inactiveShops.labels.joined")}
                        </span>
                        <span className="font-bold text-slate-800">
                          {formatDate(shop.joinDate)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-t border-slate-200/70 pt-2">
                        <span className="font-semibold text-slate-500">
                          {t("inactiveShops.labels.deactivated")}
                        </span>
                        <span className="font-bold text-rose-700">
                          {formatDate(shop.resignDate)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Operational Contact Block Footer */}
                  <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                    <div className="inline-flex min-w-0 items-center gap-2 transition-colors hover:text-slate-800">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-indigo-600" aria-hidden="true" />
                      <span className="truncate text-[11px] font-semibold">
                        {shop.companyEmail}
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-indigo-600" aria-hidden="true" />
                      <span className="text-[11px] font-semibold">
                        {shop.companyPhone ||
                          t("inactiveShops.labels.noPrimaryContact", {
                            defaultValue: "No primary contact",
                          })}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}