// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { 
//   ArrowLeft, X, Loader2, AlertCircle, Gift, Banknote, 
//   ShoppingBag, TrendingUp, ArrowUpRight, ArrowDownLeft, Clock, Calendar
// } from 'lucide-react';
// import { format } from 'date-fns';
// import { useTranslation } from 'react-i18next';
// import { API_BASE_URL } from '../../apiConfig';
// import { getCurrencySymbol } from "../../utils/currency";
// import { fetchWithAuth } from "../../auth/fetchWithAuth";

// const UserProfilePage = () => {
//   const { userId } = useParams();
//   const navigate = useNavigate();
//   const { t } = useTranslation();

//   const [userData, setUserData] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);

//   const country = localStorage.getItem("country");
//   const currencySymbol = getCurrencySymbol(country);
//   const shopId = localStorage.getItem('id');

//   const ITEMS_PER_PAGE = 10;

//   const fetchUserProfile = async () => {
//     setIsLoading(true);
//     setError('');

//     try {
//       const response = await fetchWithAuth(
//         `${API_BASE_URL}/api/dashboard/transactions/${userId}/${shopId}`,
//         { method: 'GET', credentials: 'include' }
//       );

//       if (!response.ok) {
//         const data = await response.json();
//         throw new Error(data.error || data.message || t('daily.errors.fetchFailed'));
//       }

//       const data = await response.json();
//       setUserData(data);
//       setCurrentPage(1);
//     } catch (err) {
//       console.error("User profile fetch failed:", err);
//       setError(err.message || t('daily.errors.loadFailed'));
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (userId) {
//       fetchUserProfile();
//     }
//   }, [userId]);

//   const formatDateTime = (dateTime) => {
//     return format(new Date(dateTime), 'EEE, MMM d, h:mm a');
//   };

//   const totalTransactions = userData?.transactions?.length || 0;

//     const totalPages = Math.ceil(totalTransactions / ITEMS_PER_PAGE);

//     const paginatedTransactions =
//     userData?.transactions?.slice(
//         (currentPage - 1) * ITEMS_PER_PAGE,
//         currentPage * ITEMS_PER_PAGE
//     ) || [];

//   return (
//     <div className="min-h-screen bg-zinc-50/60 text-zinc-900 antialiased">
//       <div className="max-w-8xl mx-auto px-6 lg:px-24 py-10 lg:py-12">
        
//         {/* Dynamic Top Navigation Header */}
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8 pb-6 border-b border-zinc-200/80">
//           <div className="flex items-center gap-4">
//             <button
//               onClick={() => navigate(-1)}
//               className="group flex items-center justify-center p-2 bg-white border border-zinc-200 rounded-full hover:border-zinc-300 hover:bg-zinc-50 text-zinc-600 transition-all active:scale-95 shadow-sm"
//               aria-label="Go Back"
//             >
//               <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
//             </button>
//             <div>
//               <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-0.5">
//                 <span>Account Profile Ledger</span>
//               </div>
//               <h1 className="text-2xl md:text-3xl font-extrabold text-zinc-900 tracking-tight">
//                 {userData 
//                   ? `${userData.firstName || ''} ${userData.lastName || ''}`.trim() || t('daily.popup.userProfile')
//                   : t('daily.popup.userProfile')
//                 }
//               </h1>
//               {userData && (
//                 <p className="text-zinc-500 text-xs font-medium mt-0.5">
//                   Internal ID Reference: <span className="font-mono font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded ml-1">{userId}</span>
//                 </p>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Dynamic State Boundary Containers */}
//         {error ? (
//           <div className="bg-white border border-zinc-200 rounded-lg flex flex-col items-center justify-center py-20 text-center shadow-sm">
//             <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center mb-4">
//               <AlertCircle className="w-6 h-6 text-rose-600" />
//             </div>
//             <h3 className="text-lg font-bold text-zinc-900 mb-1">Data Pipeline Error</h3>
//             <p className="text-zinc-500 text-sm max-w-sm px-4">{error}</p>
//           </div>
//         ) : isLoading ? (
//           <div className="space-y-8 animate-pulse">
//             {/* Skeleton Metric Cards Grid */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
//               {[1, 2, 3, 4].map((card) => (
//                 <div
//                   key={card}
//                   className="bg-white border border-zinc-200 rounded-md p-5 flex items-center justify-between shadow-sm"
//                 >
//                   <div className="space-y-2 flex-1">
//                     <div className="h-3 w-24 bg-zinc-200 rounded" />
//                     <div className="h-8 w-28 bg-zinc-200/80 rounded-md" />
//                     <div className="h-2.5 w-28 bg-zinc-100 rounded" />
//                   </div>
//                   <div className="w-12 h-12 bg-zinc-200/80 rounded-md shrink-0" />
//                 </div>
//               ))}
//             </div>

//             {/* Skeleton Transaction History Table */}
//             <div className="bg-white border border-zinc-200 rounded-md shadow-sm overflow-hidden">
//               <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
//                 <div className="h-4 w-44 bg-zinc-200 rounded" />
//                 <div className="h-5 w-24 bg-zinc-200/80 rounded-full" />
//               </div>
//               <div className="divide-y divide-zinc-100 p-2">
//                 {[1, 2, 3, 4, 5].map((row) => (
//                   <div key={row} className="flex items-center justify-between py-4 px-4 gap-4">
//                     <div className="h-4 w-8 bg-zinc-200/70 rounded" />
//                     <div className="h-4 w-40 bg-zinc-200/80 rounded flex-1 max-w-[200px]" />
//                     <div className="h-4 w-20 bg-zinc-200/80 rounded" />
//                     <div className="h-4 w-24 bg-zinc-200/70 rounded hidden sm:block" />
//                     <div className="h-4 w-16 bg-zinc-200/70 rounded hidden md:block" />
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         ) : userData ? (
//           <div className="space-y-8">
            
//             {/* Core Metric Cards Grid */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
//               <div className="bg-white border border-zinc-200 rounded-md p-5 flex items-center justify-between shadow-sm">
//                 <div>
//                   <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{t('daily.user.availablePoints')}</p>
//                   <p className="text-3xl font-extrabold text-zinc-900 tracking-tight mt-1">{userData.availablePoints || 0}</p>
//                   <span className="text-[11px] font-medium text-zinc-400">active rewards pool</span>
//                 </div>
//                 <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-md flex items-center justify-center border border-indigo-100/60 shadow-sm">
//                   <Gift className="w-5 h-5" />
//                 </div>
//               </div>

//               <div className="bg-white border border-zinc-200 rounded-md p-5 flex items-center justify-between shadow-sm">
//                 <div>
//                   <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{t('daily.user.totalSpend')}</p>
//                   <p className="text-3xl font-extrabold text-zinc-900 tracking-tight mt-1">
//                     {currencySymbol}{(userData.totalSpend || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
//                   </p>
//                   <span className="text-[11px] font-medium text-zinc-400">cumulative valuation</span>
//                 </div>
//                 <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-md flex items-center justify-center border border-emerald-100/60 shadow-sm">
//                   <Banknote className="w-5 h-5" />
//                 </div>
//               </div>

//               <div className="bg-white border border-zinc-200 rounded-md p-5 flex items-center justify-between shadow-sm">
//                 <div>
//                   <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{t('daily.user.totalVisits')}</p>
//                   <p className="text-3xl font-extrabold text-zinc-900 tracking-tight mt-1">{userData.totalVisits || 0}</p>
//                   <span className="text-[11px] font-medium text-zinc-400">session counters</span>
//                 </div>
//                 <div className="w-12 h-12 bg-zinc-900 text-white rounded-md flex items-center justify-center shadow-sm">
//                   <ShoppingBag className="w-5 h-5" />
//                 </div>
//               </div>

//               <div className="bg-white border border-zinc-200 rounded-md p-5 flex items-center justify-between shadow-sm">
//                 <div>
//                   <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{t('daily.user.totalRedeemed')}</p>
//                   <p className="text-3xl font-extrabold text-zinc-900 tracking-tight mt-1">
//                     {currencySymbol}{(userData.totalRedeemedAmount || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
//                   </p>
//                   <span className="text-[11px] font-medium text-zinc-400">redeemed write-offs</span>
//                 </div>
//                 <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-md flex items-center justify-center border border-amber-100/60 shadow-sm">
//                   <TrendingUp className="w-5 h-5" />
//                 </div>
//               </div>
//             </div>

//             {/* Historical Audit Ledger Frame */}
//             <div className="bg-white border border-zinc-200 rounded-md shadow-sm overflow-hidden">
//               <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
//                 <h3 className="text-sm font-bold text-zinc-800 tracking-tight">
//                   {t('daily.user.transactionHistory')}
//                 </h3>
//                 <span className="text-xs font-semibold text-zinc-500 bg-zinc-200/60 px-2.5 py-0.5 rounded-full">
//                   Transactional Sync
//                 </span>
//               </div>

//               {userData.transactions && userData.transactions.length > 0 ? (
//                 <>
//                   {/* Desktop Presentation View */}
//                   <div className="hidden md:block overflow-x-auto">
//                     <table className="w-full text-left border-collapse">
//                       <thead>
//                         <tr className="bg-white text-zinc-400 text-[11px] font-bold uppercase tracking-wider border-b border-zinc-100">
//                           <th className="py-3.5 px-6 text-center w-20">Index</th>
//                           <th className="py-3.5 px-6">{t('daily.table.time')} & Date</th>
//                           <th className="py-3.5 px-6 text-right">{t('daily.table.amount')}</th>
//                           <th className="py-3.5 px-6 text-center">{t('daily.table.points')} Delta</th>
//                           <th className="py-3.5 px-6 text-right">{t('daily.table.redeemed')} Val</th>
//                         </tr>
//                       </thead>
//                       <tbody className="divide-y divide-zinc-100 text-sm font-medium text-zinc-700">
//                         {paginatedTransactions.map((tx, index) => (
//                           <tr key={index} className="hover:bg-zinc-50/70 transition-colors">
//                             <td className="py-4 px-6 text-center text-zinc-400 font-mono text-xs">
//                                 {(
//                                     (currentPage - 1) * ITEMS_PER_PAGE +
//                                     index +
//                                     1
//                                 ).toString().padStart(2, "0")}
//                             </td>
//                             <td className="py-4 px-6 text-zinc-900 font-semibold">
//                               <div className="inline-flex items-center gap-1.5 text-zinc-700">
//                                 <Calendar className="w-3.5 h-3.5 text-zinc-400" />
//                                 {formatDateTime(tx.purchaseDate)}
//                               </div>
//                             </td>
//                             <td className="py-4 px-6 text-right font-bold text-zinc-900">
//                               {currencySymbol}{(tx.transactionAmount ?? 0).toFixed(2)}
//                             </td>
//                             <td className="py-4 px-6">
//                               <div className="flex items-center justify-center gap-3 text-xs font-bold">
//                                 <span className="inline-flex items-center gap-0.5 text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
//                                   <ArrowUpRight className="w-3 h-3" /> +{tx.pointsEarned}
//                                 </span>
//                                 {tx.redeemPoints > 0 && (
//                                   <span className="inline-flex items-center gap-0.5 text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded">
//                                     <ArrowDownLeft className="w-3 h-3" /> -{tx.redeemPoints}
//                                   </span>
//                                 )}
//                               </div>
//                             </td>
//                             <td className="py-4 px-6 text-right">
//                               <span className={`inline-block text-xs font-bold px-2 py-0.5 rounded-md ${
//                                 (tx.redeemAmount ?? 0) === 0 
//                                   ? 'bg-zinc-100 text-zinc-400' 
//                                   : 'bg-indigo-50 text-indigo-700 border border-indigo-100/50'
//                               }`}>
//                                 {currencySymbol}{(tx.redeemAmount ?? 0).toFixed(2)}
//                               </span>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>

//                   {/* Fully Synced Mobile View (Ensures identical desktop metrics show) */}
//                   <div className="md:hidden divide-y divide-zinc-100">
//                     {paginatedTransactions.map((tx, index) => (
//                       <div key={index} className="p-5 hover:bg-zinc-50/40 transition-all">
//                         <div className="flex justify-between items-start gap-4 mb-3">
//                           <div>
//                             <div className="flex items-center gap-2 mb-1">
//                               <span className="text-[10px] font-mono px-1.5 py-0.5 bg-zinc-100 text-zinc-500 rounded font-bold">
//                                 Index Line #
//                                 {String(
//                                 (currentPage - 1) * ITEMS_PER_PAGE + index + 1
//                                 ).padStart(2, "0")}
//                               </span>
//                             </div>
//                             <div className="inline-flex items-center gap-1.5 text-xs text-zinc-500 font-medium">
//                               <Calendar className="w-3.5 h-3.5 text-zinc-400" />
//                               <span>{formatDateTime(tx.purchaseDate)}</span>
//                             </div>
//                           </div>
//                           <div className="text-right">
//                             <span className="text-[10px] text-zinc-400 block font-semibold uppercase tracking-wider">{t('daily.table.amount')}</span>
//                             <p className="font-extrabold text-base text-zinc-900 mt-0.5">
//                               {currencySymbol}{(tx.transactionAmount ?? 0).toFixed(2)}
//                             </p>
//                           </div>
//                         </div>

//                         {/* Points and Redeemed Values Container */}
//                         <div className="grid grid-cols-2 gap-4 bg-zinc-50/80 rounded-xl p-3 border border-zinc-100 text-xs mt-3">
//                           <div>
//                             <span className="text-[10px] text-zinc-400 block font-semibold uppercase tracking-wider mb-1.5">Points Delta</span>
//                             <div className="flex items-center gap-2 font-bold text-[11px]">
//                               <span className="inline-flex items-center gap-0.5 text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
//                                 <ArrowUpRight className="w-2.5 h-2.5" /> +{tx.pointsEarned}
//                               </span>
//                               {tx.redeemPoints > 0 && (
//                                 <span className="inline-flex items-center gap-0.5 text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded">
//                                   <ArrowDownLeft className="w-2.5 h-2.5" /> -{tx.redeemPoints}
//                                 </span>
//                               )}
//                             </div>
//                           </div>
//                           <div className="text-right">
//                             <span className="text-[10px] text-zinc-400 block font-semibold uppercase tracking-wider mb-1.5">Redeemed Value</span>
//                             <p className={`inline-block font-bold text-xs px-2 py-0.5 rounded-md ${
//                               (tx.redeemAmount ?? 0) === 0 ? 'bg-zinc-200/50 text-zinc-400' : 'bg-indigo-50 text-indigo-700 border border-indigo-100/50'
//                             }`}>
//                               {currencySymbol}{(tx.redeemAmount ?? 0).toFixed(2)}
//                             </p>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </>
//               ) : (
//                 <div className="bg-white border border-zinc-200 rounded-2xl flex flex-col items-center justify-center py-20 text-center shadow-sm">
//                   <div className="w-12 h-12 rounded-full bg-zinc-50 flex items-center justify-center mb-4">
//                     <AlertCircle className="w-6 h-6 text-zinc-400" />
//                   </div>
//                   <h3 className="text-base font-bold text-zinc-800">{t('daily.errors.noHistory')}</h3>
//                   <p className="text-xs text-zinc-400 mt-1">There are no verification historical logs recorded for this account instance.</p>
//                 </div>
//               )}
//             </div>
//           </div>
//         ) : null}
//         {totalPages > 1 && (
//             <div className="flex items-center justify-between px-6 py-4 border-t border-zinc-200 bg-white">
//                 <button
//                 onClick={() => setCurrentPage((p) => p - 1)}
//                 disabled={currentPage === 1}
//                 className="px-4 py-2 rounded-md border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-50"
//                 >
//                 Previous
//                 </button>

//                 <div className="flex items-center gap-2">
//                 {Array.from({ length: totalPages }, (_, i) => (
//                     <button
//                     key={i}
//                     onClick={() => setCurrentPage(i + 1)}
//                     className={`w-9 h-9 rounded-md ${
//                         currentPage === i + 1
//                         ? "bg-indigo-600 text-white"
//                         : "border hover:bg-zinc-50"
//                     }`}
//                     >
//                     {i + 1}
//                     </button>
//                 ))}
//                 </div>

//                 <button
//                 onClick={() => setCurrentPage((p) => p + 1)}
//                 disabled={currentPage === totalPages}
//                 className="px-4 py-2 rounded-md border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-50"
//                 >
//                 Next
//                 </button>
//             </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default UserProfilePage;













import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  AlertCircle,
  Gift,
  Banknote,
  ShoppingBag,
  TrendingUp,
  ArrowUpRight,
  ArrowDownLeft,
  Calendar,
} from "lucide-react";
import { format } from "date-fns";
import { useTranslation } from "react-i18next";
import { API_BASE_URL } from "../../apiConfig";
import { getCurrencySymbol } from "../../utils/currency";
import { fetchWithAuth } from "../../auth/fetchWithAuth";

const UserProfilePage = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const country = localStorage.getItem("country");
  const currencySymbol = getCurrencySymbol(country);
  const shopId = localStorage.getItem("id");

  const ITEMS_PER_PAGE = 10;

  const fetchUserProfile = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetchWithAuth(
        `${API_BASE_URL}/api/dashboard/transactions/${userId}/${shopId}`,
        { method: "GET", credentials: "include" },
      );

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(
          data.error || data.message || t("daily.errors.fetchFailed"),
        );
      }

      const data = await response.json();
      setUserData(data);
      setCurrentPage(1);
    } catch (err) {
      console.error("User profile fetch failed:", err);
      setError(err.message || t("daily.errors.loadFailed"));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchUserProfile();
    }
  }, [userId]);

  const formatDateTime = (dateTime) => {
    return format(new Date(dateTime), "EEE, MMM d, h:mm a");
  };

  const totalTransactions = userData?.transactions?.length || 0;
  const totalPages = Math.ceil(totalTransactions / ITEMS_PER_PAGE);
  const paginatedTransactions =
    userData?.transactions?.slice(
      (currentPage - 1) * ITEMS_PER_PAGE,
      currentPage * ITEMS_PER_PAGE,
    ) || [];

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 antialiased">
      <div className="mx-auto max-w-7xl px-2 py-2 sm:px-4">
        {/* Top Header */}
        <div className="mb-8 flex flex-col justify-between gap-6 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="group flex cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white p-1.5 text-slate-600 shadow-card transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-95"
              aria-label={t("daily.buttons.back", { defaultValue: "Go Back" })}
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </button>
            <div>
              <div className="mb-0.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-700">
                <span>
                  {t("daily.user.ledgerEyebrow", {
                    defaultValue: "Account Profile Ledger",
                  })}
                </span>
              </div>
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
                {userData
                  ? `${userData.firstName || ""} ${userData.lastName || ""}`.trim() ||
                    t("daily.popup.userProfile")
                  : t("daily.popup.userProfile")}
              </h1>
              {userData && (
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  {t("daily.user.internalIdLabel", {
                    defaultValue: "Internal ID Reference:",
                  })}
                  <span className="ml-1 rounded bg-indigo-50 px-1.5 py-0.5 font-mono font-bold text-indigo-700">
                    {userId}
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Dynamic Content States */}
        {error ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200/90 bg-white py-20 text-center shadow-card">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50">
              <AlertCircle className="h-6 w-6 text-rose-700" aria-hidden="true" />
            </div>
            <h3 className="mb-1 text-lg font-bold text-slate-900">
              {t("daily.errors.pipelineTitle", {
                defaultValue: "Data Pipeline Error",
              })}
            </h3>
            <p className="max-w-sm px-4 text-sm text-slate-600">{error}</p>
          </div>
        ) : isLoading ? (
          <div className="animate-pulse space-y-8" aria-busy="true">
            {/* Skeleton Metric Cards Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((card) => (
                <div
                  key={card}
                  className="flex items-center justify-between rounded-md border border-slate-200/90 bg-white p-5 shadow-card"
                >
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-24 rounded bg-slate-200" />
                    <div className="h-8 w-28 rounded-md bg-slate-200/80" />
                    <div className="h-2.5 w-28 rounded bg-slate-100" />
                  </div>
                  <div className="h-12 w-12 shrink-0 rounded-lg bg-slate-200/80" />
                </div>
              ))}
            </div>

            {/* Skeleton Transaction History Table */}
            <div className="overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-card">
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/60 px-6 py-4">
                <div className="h-4 w-44 rounded bg-slate-200" />
                <div className="h-5 w-24 rounded-full bg-slate-200/80" />
              </div>
              <div className="divide-y divide-slate-100 p-2">
                {[1, 2, 3, 4, 5].map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between gap-4 px-4 py-4"
                  >
                    <div className="h-4 w-8 rounded bg-slate-200/70" />
                    <div className="h-4 w-40 max-w-[200px] flex-1 rounded bg-slate-200/80" />
                    <div className="h-4 w-20 rounded bg-slate-200/80" />
                    <div className="hidden h-4 w-24 rounded bg-slate-200/70 sm:block" />
                    <div className="hidden h-4 w-16 rounded bg-slate-200/70 md:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : userData ? (
          <div className="space-y-8">
            {/* Summary Metric Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-center justify-between rounded-md border border-slate-200/90 bg-white p-5 shadow-card">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {t("daily.user.availablePoints")}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
                    {userData.availablePoints || 0}
                  </p>
                  <span className="text-[11px] font-medium text-slate-400">
                    {t("daily.user.activePoolHint", {
                      defaultValue: "active rewards pool",
                    })}
                  </span>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-indigo-200/70 bg-indigo-50 text-indigo-700 shadow-card">
                  <Gift className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-md border border-slate-200/90 bg-white p-5 shadow-card">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {t("daily.user.totalSpend")}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
                    {currencySymbol}
                    {Number(userData.totalSpend || 0).toLocaleString(
                      undefined,
                      { minimumFractionDigits: 2, maximumFractionDigits: 2 },
                    )}
                  </p>
                  <span className="text-[11px] font-medium text-slate-400">
                    {t("daily.user.cumulativeHint", {
                      defaultValue: "cumulative spend",
                    })}
                  </span>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-emerald-200/70 bg-emerald-50 text-emerald-700 shadow-card">
                  <Banknote className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-md border border-slate-200/90 bg-white p-5 shadow-card">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {t("daily.user.totalVisits")}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
                    {userData.totalVisits || 0}
                  </p>
                  <span className="text-[11px] font-medium text-slate-400">
                    {t("daily.user.visitsHint", {
                      defaultValue: "recorded visits",
                    })}
                  </span>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-slate-200/70 bg-slate-900 text-white shadow-card">
                  <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-md border border-slate-200/90 bg-white p-5 shadow-card">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {t("daily.user.totalRedeemed")}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
                    {currencySymbol}
                    {Number(userData.totalRedeemedAmount || 0).toLocaleString(
                      undefined,
                      { minimumFractionDigits: 2, maximumFractionDigits: 2 },
                    )}
                  </p>
                  <span className="text-[11px] font-medium text-slate-400">
                    {t("daily.user.redeemedHint", {
                      defaultValue: "redeemed value",
                    })}
                  </span>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-amber-200/70 bg-amber-50 text-amber-700 shadow-card">
                  <TrendingUp className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Transaction History Ledger */}
            <div className="overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-card">
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/60 px-6 py-4">
                <h3 className="text-sm font-bold tracking-tight text-slate-900">
                  {t("daily.user.transactionHistory")}
                </h3>
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                  {t("daily.user.transactionalSync", {
                    defaultValue: "Transactional Sync",
                  })}
                </span>
              </div>

              {userData.transactions && userData.transactions.length > 0 ? (
                <>
                  {/* Desktop Table */}
                  <div className="hidden overflow-x-auto md:block">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-slate-100 bg-white text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          <th className="w-20 px-6 py-3.5 text-center">
                            {t("daily.table.index", { defaultValue: "Index" })}
                          </th>
                          <th className="px-6 py-3.5">
                            {t("daily.table.time")} &amp;{" "}
                            {t("daily.table.dateLabel", { defaultValue: "Date" })}
                          </th>
                          <th className="px-6 py-3.5 text-right">
                            {t("daily.table.amount")}
                          </th>
                          <th className="px-6 py-3.5 text-center">
                            {t("daily.table.points")}{" "}
                            {t("daily.table.deltaLabel", { defaultValue: "Delta" })}
                          </th>
                          <th className="px-6 py-3.5 text-right">
                            {t("daily.table.redeemed")}{" "}
                            {t("daily.table.valLabel", { defaultValue: "Val" })}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-700">
                        {paginatedTransactions.map((tx, index) => (
                          <tr
                            key={index}
                            className="transition-colors hover:bg-slate-50/80"
                          >
                            <td className="px-6 py-4 text-center font-mono text-xs text-slate-400">
                              {(
                                (currentPage - 1) * ITEMS_PER_PAGE +
                                index +
                                1
                              )
                                .toString()
                                .padStart(2, "0")}
                            </td>
                            <td className="px-6 py-4 font-semibold text-slate-900">
                              <div className="inline-flex items-center gap-1.5 text-slate-700">
                                <Calendar
                                  className="h-3.5 w-3.5 text-slate-400"
                                  aria-hidden="true"
                                />
                                <span>{formatDateTime(tx.purchaseDate)}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-right font-bold text-slate-900">
                              {currencySymbol}
                              {Number(tx.transactionAmount ?? 0).toFixed(2)}
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center justify-center gap-3 text-xs font-bold">
                                <span className="inline-flex items-center gap-0.5 rounded bg-emerald-50 px-1.5 py-0.5 text-emerald-700">
                                  <ArrowUpRight
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />{" "}
                                  +{tx.pointsEarned}
                                </span>
                                {tx.redeemPoints > 0 && (
                                  <span className="inline-flex items-center gap-0.5 rounded bg-rose-50 px-1.5 py-0.5 text-rose-700">
                                    <ArrowDownLeft
                                      className="h-3 w-3"
                                      aria-hidden="true"
                                    />{" "}
                                    -{tx.redeemPoints}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <span
                                className={`inline-block rounded-md px-2 py-0.5 text-xs font-bold ${
                                  (tx.redeemAmount ?? 0) === 0
                                    ? "bg-slate-100 text-slate-500"
                                    : "border border-indigo-200/70 bg-indigo-50 text-indigo-700"
                                }`}
                              >
                                {currencySymbol}
                                {Number(tx.redeemAmount ?? 0).toFixed(2)}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Card List */}
                  <div className="divide-y divide-slate-100 md:hidden">
                    {paginatedTransactions.map((tx, index) => (
                      <div
                        key={index}
                        className="p-5 transition-all hover:bg-slate-50/50"
                      >
                        <div className="mb-3 flex items-start justify-between gap-4">
                          <div>
                            <div className="mb-1 flex items-center gap-2">
                              <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-500">
                                #
                                {String(
                                  (currentPage - 1) * ITEMS_PER_PAGE + index + 1,
                                ).padStart(2, "0")}
                              </span>
                            </div>
                            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                              <Calendar
                                className="h-3.5 w-3.5 text-slate-400"
                                aria-hidden="true"
                              />
                              <span>{formatDateTime(tx.purchaseDate)}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                              {t("daily.table.amount")}
                            </span>
                            <p className="mt-0.5 text-base font-extrabold text-slate-900">
                              {currencySymbol}
                              {Number(tx.transactionAmount ?? 0).toFixed(2)}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-4 rounded-xl border border-slate-100 bg-slate-50/80 p-3 text-xs">
                          <div>
                            <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                              {t("daily.user.pointsDeltaLabel", {
                                defaultValue: "Points Delta",
                              })}
                            </span>
                            <div className="flex items-center gap-2 text-[11px] font-bold">
                              <span className="inline-flex items-center gap-0.5 rounded bg-emerald-50 px-1.5 py-0.5 text-emerald-700">
                                <ArrowUpRight
                                  className="h-2.5 w-2.5"
                                  aria-hidden="true"
                                />{" "}
                                +{tx.pointsEarned}
                              </span>
                              {tx.redeemPoints > 0 && (
                                <span className="inline-flex items-center gap-0.5 rounded bg-rose-50 px-1.5 py-0.5 text-rose-700">
                                  <ArrowDownLeft
                                    className="h-2.5 w-2.5"
                                    aria-hidden="true"
                                  />{" "}
                                  -{tx.redeemPoints}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                              {t("daily.user.redeemedValueLabel", {
                                defaultValue: "Redeemed Value",
                              })}
                            </span>
                            <p
                              className={`inline-block rounded-md px-2 py-0.5 text-xs font-bold ${
                                (tx.redeemAmount ?? 0) === 0
                                  ? "bg-slate-200/70 text-slate-500"
                                  : "border border-indigo-200/70 bg-indigo-50 text-indigo-700"
                              }`}
                            >
                              {currencySymbol}
                              {Number(tx.redeemAmount ?? 0).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pagination Footer */}
                  {totalPages > 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 bg-white px-6 py-4">
                      <button
                        type="button"
                        onClick={() => setCurrentPage((p) => p - 1)}
                        disabled={currentPage === 1}
                        className="cursor-pointer rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-card transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {t("daily.pagination.previous", {
                          defaultValue: "Previous",
                        })}
                      </button>

                      <div className="flex items-center gap-1.5">
                        {Array.from({ length: totalPages }, (_, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setCurrentPage(i + 1)}
                            aria-current={
                              currentPage === i + 1 ? "page" : undefined
                            }
                            className={`h-8 w-8 cursor-pointer rounded-full text-xs font-bold transition ${
                              currentPage === i + 1
                                ? "bg-indigo-600 text-white shadow-card"
                                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setCurrentPage((p) => p + 1)}
                        disabled={currentPage === totalPages}
                        className="cursor-pointer rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-card transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {t("daily.pagination.next", { defaultValue: "Next" })}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white py-20 text-center shadow-card">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
                    <AlertCircle
                      className="h-6 w-6 text-slate-400"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-base font-bold text-slate-800">
                    {t("daily.errors.noHistory")}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {t("daily.errors.noHistoryHint", {
                      defaultValue:
                        "There are no historical transaction logs recorded for this account.",
                    })}
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default UserProfilePage;