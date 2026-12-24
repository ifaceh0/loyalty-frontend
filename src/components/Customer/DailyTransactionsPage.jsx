// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { 
//   ArrowLeft, Download, Printer, Loader2, AlertCircle, Banknote, Gift, 
//   ShoppingBag, Clock, ArrowUpRight, ArrowDownLeft, Search, Calendar
// } from 'lucide-react';
// import { format } from 'date-fns';
// import { useTranslation } from 'react-i18next';
// import { API_BASE_URL } from '../../apiConfig';
// import { getCurrencySymbol } from "../../utils/currency";
// import { fetchWithAuth } from "../../auth/fetchWithAuth";

// const DailyTransactionsPage = () => {
//   const { date } = useParams();
//   const navigate = useNavigate();
//   const { t } = useTranslation();

//   const [dailyData, setDailyData] = useState(null);
//   const [isLoadingDaily, setIsLoadingDaily] = useState(true);
//   const [dailyError, setDailyError] = useState('');

//   // User Search States
//   const [userId, setUserId] = useState('');
//   const [isLoadingUser, setIsLoadingUser] = useState(false);

//   const country = localStorage.getItem("country");
//   const currencySymbol = getCurrencySymbol(country);
//   const shopId = localStorage.getItem('id');

//   const fetchDailyTransactions = async (selectedDate) => {
//     setIsLoadingDaily(true);
//     setDailyError('');
//     setDailyData(null);

//     try {
//       const response = await fetchWithAuth(
//         `${API_BASE_URL}/api/dashboard/date_transactions/${shopId}/${selectedDate}`,
//         { method: 'GET', credentials: 'include' }
//       );

//       if (!response.ok) {
//         if (response.status === 404) {
//           throw new Error(t('daily.errors.noTransactionsDate'));
//         }
//         throw new Error(t('daily.errors.fetchFailed'));
//       }

//       const data = await response.json();
//       setDailyData(data);
//     } catch (error) {
//       console.error("Daily fetch failed:", error);
//       setDailyError(error.message || t('daily.errors.loadFailed'));
//     } finally {
//       setIsLoadingDaily(false);
//     }
//   };

//   useEffect(() => {
//     if (date) fetchDailyTransactions(date);
//   }, [date]);

//   const searchUser = async () => {
//     if (!userId.trim()) return;
//     setIsLoadingUser(true);

//     try {
//       const response = await fetchWithAuth(
//         `${API_BASE_URL}/api/dashboard/transactions/${userId}/${shopId}`,
//         { method: 'GET', credentials: 'include' }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         alert(data.error || data.message || t('daily.errors.unknown'));
//         return;
//       }

//       if (!data.transactions || data.transactions.length === 0) {
//         alert(t('daily.errors.noTransactionsUser'));
//         return;
//       }

//       navigate(`/shopkeeper/dashboard/user-profile/${userId}`);
//     } catch (error) {
//       console.error("User search failed:", error);
//       alert(t('daily.errors.network'));
//     } finally {
//       setIsLoadingUser(false);
//     }
//   };

//   const exportToCSV = () => {
//     if (!dailyData || !dailyData.transactions) return;

//     const headers = [
//       t('daily.csv.userId'), t('daily.csv.name'), t('daily.csv.amount'),
//       t('daily.csv.pointsEarned'), t('daily.csv.redeemPoints'),
//       t('daily.csv.redeemedAmount'), t('daily.csv.time')
//     ];

//     const rows = dailyData.transactions.map(tx => [
//       tx.userId, tx.name, tx.transactionAmount.toFixed(2),
//       tx.pointsEarned, tx.redeemPoints || 0,
//       (tx.redeemAmount ?? 0).toFixed(2), tx.time
//     ]);

//     const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
//     const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
//     const url = URL.createObjectURL(blob);
//     const link = document.createElement('a');
//     link.href = url;
//     link.download = `daily_transactions_${date}.csv`;
//     link.click();
//   };

//   const handlePrint = () => window.print();

//   return (
//     <div className="min-h-screen bg-zinc-50/60 text-zinc-900 antialiased print:bg-white print:p-0">
//       <div className="max-w-8xl mx-auto px-6 lg:px-24 py-10 lg:py-12">
        
//         {/* Top Header/Action Row */}
//         <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-zinc-200/80">
//           <div className="flex items-center gap-4">
//             <button
//               onClick={() => navigate(-1)}
//               className="group flex items-center justify-center p-2 bg-white border border-zinc-200 rounded-full hover:border-zinc-300 hover:bg-zinc-50 text-zinc-600 transition-all active:scale-95 shadow-sm"
//               aria-label="Go Back"
//             >
//               <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
//             </button>
//             <div>
//               <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-1">
//                 <Calendar className="w-3.5 h-3.5" />
//                 <span>{t('daily.popup.dailySubtitle')}</span>
//               </div>
//               <h1 className="text-xl md:text-3xl font-extrabold text-zinc-900 tracking-tight">
//                 {t('daily.popup.dailyTitle', { date: date ? format(new Date(date), 'MMMM d, yyyy') : '' })}
//               </h1>
//             </div>
//           </div>

//           {/* Export & Action Utility Buttons */}
//           <div className="flex items-center gap-3 print:hidden">
//             <button
//               onClick={exportToCSV}
//               disabled={!dailyData}
//               className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-zinc-200 rounded-full hover:bg-zinc-50 text-zinc-700 font-semibold text-sm transition-all shadow-sm hover:border-zinc-300 disabled:opacity-50"
//             >
//               <Download className="w-4 h-4 text-zinc-500" />
//               {t('daily.buttons.exportCSV')}
//             </button>
//             <button
//               onClick={handlePrint}
//               disabled={!dailyData}
//               className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-zinc-200 rounded-full hover:bg-zinc-50 text-zinc-700 font-semibold text-sm transition-all shadow-sm hover:border-zinc-300 disabled:opacity-50"
//             >
//               <Printer className="w-4 h-4 text-zinc-500" />
//               {t('daily.buttons.print')}
//             </button>
//           </div>
//         </div>

//         {/* Global Toolbar Panel */}
//         <div className="bg-white border border-zinc-200/80 rounded-md p-4 mb-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 print:hidden">
//           <div className="w-full md:max-w-md relative flex items-center">
//             <Search className="absolute left-4 text-zinc-400 w-4 h-4 pointer-events-none" />
//             <input
//               type="text"
//               placeholder={t('daily.search.placeholder')}
//               value={userId}
//               onChange={(e) => setUserId(e.target.value)}
//               onKeyPress={(e) => e.key === 'Enter' && searchUser()}
//               className="w-full pl-11 pr-24 py-2.5 bg-zinc-50/50 border border-zinc-200 rounded-md text-zinc-800 placeholder-zinc-400 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 focus:outline-none transition-all font-medium text-sm"
//             />
//             <button
//               onClick={searchUser}
//               disabled={isLoadingUser || !userId.trim()}
//               className="absolute right-1.5 px-4 py-1.5 bg-zinc-900 hover:bg-zinc-800 disabled:bg-zinc-300 text-white font-semibold text-xs rounded-full transition-all flex items-center justify-center min-w-[70px]"
//             >
//               {isLoadingUser ? <Loader2 className="animate-spin w-3.5 h-3.5" /> : t('daily.search.button')}
//             </button>
//           </div>
//           <div className="text-xs text-zinc-500 font-medium text-center md:text-right">
//             Filtered by active vendor profile session parameters.
//           </div>
//         </div>

//         {/* Dynamic App Shell States */}
//         {dailyError ? (
//           <div className="bg-white border border-zinc-200 rounded-lg flex flex-col items-center justify-center py-20 text-center shadow-sm">
//             <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center mb-4">
//               <AlertCircle className="w-6 h-6 text-rose-600" />
//             </div>
//             <h3 className="text-lg font-bold text-zinc-900 mb-1">Retrieval Error</h3>
//             <p className="text-zinc-500 text-sm max-w-sm px-4">{dailyError}</p>
//           </div>
//         ) : isLoadingDaily ? (
//           <div className="space-y-8 animate-pulse">
//             {/* Skeleton KPI Cards Grid */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
//               {[1, 2, 3].map((card) => (
//                 <div
//                   key={card}
//                   className="bg-white border border-zinc-200 rounded-md p-5 flex items-center gap-4 shadow-sm"
//                 >
//                   <div className="w-11 h-11 rounded-md bg-zinc-200/80 shrink-0" />
//                   <div className="space-y-2 flex-1">
//                     <div className="h-3 w-28 bg-zinc-200 rounded" />
//                     <div className="h-7 w-36 bg-zinc-200/80 rounded-md" />
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Skeleton Data Table */}
//             <div className="bg-white border border-zinc-200 rounded-md shadow-sm overflow-hidden">
//               <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
//                 <div className="h-4 w-44 bg-zinc-200 rounded" />
//                 <div className="h-5 w-16 bg-zinc-200/80 rounded-full" />
//               </div>
//               <div className="divide-y divide-zinc-100 p-2">
//                 {[1, 2, 3, 4, 5].map((row) => (
//                   <div key={row} className="flex items-center justify-between py-4 px-4 gap-4">
//                     <div className="h-4 w-8 bg-zinc-200/70 rounded" />
//                     <div className="h-4 w-24 bg-zinc-200/80 rounded" />
//                     <div className="h-4 w-36 bg-zinc-200/80 rounded flex-1 max-w-[180px]" />
//                     <div className="h-4 w-20 bg-zinc-200/80 rounded" />
//                     <div className="h-4 w-24 bg-zinc-200/70 rounded hidden sm:block" />
//                     <div className="h-4 w-20 bg-zinc-200/70 rounded hidden md:block" />
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         ) : dailyData && dailyData.transactions?.length > 0 ? (
//           <>
//             {/* KPI Cards Grid */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
//               <div className="bg-white border border-zinc-200 rounded-md p-5 flex items-center gap-4 shadow-sm">
//                 <div className="w-11 h-11 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100/60">
//                   <Banknote className="w-5 h-5" />
//                 </div>
//                 <div>
//                   <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{t('daily.summary.totalSales')}</p>
//                   <p className="text-2xl font-extrabold text-zinc-900 tracking-tight mt-0.5">
//                     {currencySymbol}{dailyData.totalSales?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
//                   </p>
//                 </div>
//               </div>

//               <div className="bg-white border border-zinc-200 rounded-md p-5 flex items-center gap-4 shadow-sm">
//                 <div className="w-11 h-11 rounded-md bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100/60">
//                   <Gift className="w-5 h-5" />
//                 </div>
//                 <div>
//                   <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{t('daily.summary.totalRedeemed')}</p>
//                   <p className="text-2xl font-extrabold text-zinc-900 tracking-tight mt-0.5">
//                     {currencySymbol}{dailyData.totalRedeemed?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
//                   </p>
//                 </div>
//               </div>

//               <div className="bg-white border border-zinc-200 rounded-md p-5 flex items-center gap-4 shadow-sm sm:col-span-2 lg:col-span-1">
//                 <div className="w-11 h-11 rounded-md bg-zinc-900 text-white flex items-center justify-center shrink-0">
//                   <ShoppingBag className="w-5 h-5" />
//                 </div>
//                 <div>
//                   <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{t('daily.summary.totalTransactions')}</p>
//                   <p className="text-2xl font-extrabold text-zinc-900 tracking-tight mt-0.5">
//                     {dailyData.transactions.length}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Desktop / Core Data Table View */}
//             <div className="bg-white border border-zinc-200 rounded-md shadow-sm overflow-hidden mb-8">
//               <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
//                 <h3 className="text-sm font-bold text-zinc-800 tracking-tight">
//                   {t('daily.table.title')}
//                 </h3>
//                 <span className="text-xs font-medium text-zinc-500 bg-zinc-200/60 px-2.5 py-0.5 rounded-full">
//                   Live Sync
//                 </span>
//               </div>

//               {/* Desktop Render Context */}
//               <div className="hidden md:block overflow-x-auto">
//                 <table className="w-full text-left border-collapse">
//                   <thead>
//                     <tr className="bg-white text-zinc-400 text-[11px] font-bold uppercase tracking-wider border-b border-zinc-100">
//                       <th className="py-3 px-6 text-center w-16">{t('daily.table.sno')}</th>
//                       <th className="py-3 px-6">{t('daily.table.userId')}</th>
//                       <th className="py-3 px-6">{t('daily.table.name')}</th>
//                       <th className="py-3 px-6 text-right">{t('daily.table.amount')}</th>
//                       <th className="py-3 px-6 text-center">{t('daily.table.points')}</th>
//                       <th className="py-3 px-6 text-right">{t('daily.table.redeemed')}</th>
//                       <th className="py-3 px-6 text-right">{t('daily.table.time')}</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-zinc-100 text-sm font-medium text-zinc-700">
//                     {dailyData.transactions.map((tx, idx) => (
//                       <tr key={idx} className="hover:bg-zinc-50/70 transition-colors">
//                         <td className="py-3.5 px-6 text-center text-zinc-400 font-mono text-xs">
//                           {(idx + 1).toString().padStart(2, '0')}
//                         </td>
//                         <td className="py-3.5 px-6 font-mono text-xs text-indigo-600 font-semibold">
//                           {tx.userId}
//                         </td>
//                         <td className="py-3.5 px-6 text-zinc-900 font-semibold">
//                           {tx.name}
//                         </td>
//                         <td className="py-3.5 px-6 text-right font-bold text-zinc-900">
//                           {currencySymbol}{tx.transactionAmount.toFixed(2)}
//                         </td>
//                         <td className="py-3.5 px-6">
//                           <div className="flex items-center justify-center gap-3 text-xs font-bold">
//                             <span className="inline-flex items-center gap-0.5 text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
//                               <ArrowUpRight className="w-3 h-3" /> {tx.pointsEarned}
//                             </span>
//                             {tx.redeemPoints > 0 && (
//                               <span className="inline-flex items-center gap-0.5 text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded">
//                                 <ArrowDownLeft className="w-3 h-3" /> {tx.redeemPoints}
//                               </span>
//                             )}
//                           </div>
//                         </td>
//                         <td className="py-3.5 px-6 text-right">
//                           <span className={`inline-block text-xs font-bold px-2 py-0.5 rounded-md ${
//                             (tx.redeemAmount ?? 0) === 0 ? 'bg-zinc-100 text-zinc-400' : 'bg-amber-50 text-amber-700 border border-amber-100/50'
//                           }`}>
//                             {currencySymbol}{(tx.redeemAmount ?? 0).toFixed(2)}
//                           </span>
//                         </td>
//                         <td className="py-3.5 px-6 text-right text-zinc-500 text-xs">
//                           <div className="inline-flex items-center gap-1.5 font-medium">
//                             <Clock className="w-3.5 h-3.5 text-zinc-400" />
//                             {format(new Date(`2000-01-01 ${tx.time}`), "h:mm a")}
//                           </div>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               {/* Enhanced Native Mobile Card List */}
//               <div className="md:hidden divide-y divide-zinc-100">
//                 {dailyData.transactions.map((tx, idx) => (
//                   <div key={idx} className="p-5 hover:bg-zinc-50/40 transition-all">
//                     <div className="flex justify-between items-start gap-4 mb-3">
//                       <div>
//                         <div className="flex items-center gap-2 mb-0.5">
//                           <span className="text-[10px] font-mono px-1.5 py-0.5 bg-zinc-100 text-zinc-500 rounded font-bold">
//                             #{String(idx + 1).padStart(2, '0')}
//                           </span>
//                           <span className="font-mono text-xs text-indigo-600 font-bold">{tx.userId}</span>
//                         </div>
//                         <h4 className="font-bold text-zinc-900">{tx.name}</h4>
//                       </div>
//                       <div className="text-right">
//                         <p className="font-extrabold text-base text-zinc-900">
//                           {currencySymbol}{tx.transactionAmount.toFixed(2)}
//                         </p>
//                         <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400 font-medium mt-0.5">
//                           <Clock className="w-3 h-3" />
//                           {format(new Date(`2000-01-01 ${tx.time}`), "h:mm a")}
//                         </span>
//                       </div>
//                     </div>

//                     <div className="flex items-center justify-between gap-4 bg-zinc-50/80 rounded-xl p-2.5 border border-zinc-100 text-xs mt-1">
//                       <div>
//                         <span className="text-[10px] text-zinc-400 block font-semibold uppercase tracking-wider mb-1">{t('daily.table.points')}</span>
//                         <div className="flex items-center gap-2 font-bold text-[11px]">
//                           <span className="inline-flex items-center gap-0.5 text-emerald-600">
//                             +{tx.pointsEarned}
//                           </span>
//                           {tx.redeemPoints > 0 && (
//                             <span className="inline-flex items-center gap-0.5 text-rose-500">
//                               -{tx.redeemPoints}
//                             </span>
//                           )}
//                         </div>
//                       </div>
//                       <div className="text-right">
//                         <span className="text-[10px] text-zinc-400 block font-semibold uppercase tracking-wider mb-1">{t('daily.table.redeemed')}</span>
//                         <p className={`font-bold text-xs ${tx.redeemAmount > 0 ? 'text-amber-700' : 'text-zinc-500'}`}>
//                           {currencySymbol}{(tx.redeemAmount ?? 0).toFixed(2)}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Signature Terminal Report Summary Bar */}
//             <div className="bg-zinc-900 rounded-md p-6 text-white shadow-xl flex flex-col sm:flex-row justify-between items-center gap-4 border border-zinc-800">
//               <div>
//                 <p className="uppercase text-[10px] tracking-widest font-bold text-zinc-400">{t('daily.summary.totalSalesToday')}</p>
//                 <p className="text-3xl font-black mt-1 tracking-tight text-white">
//                   {currencySymbol}{dailyData.totalSales?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
//                 </p>
//               </div>
//               <div className="text-xs font-semibold px-4 py-2 bg-white/10 rounded-full border border-white/5 backdrop-blur-md text-zinc-300">
//                 End of Report • {date ? format(new Date(date), 'LLL d, yyyy') : ''}
//               </div>
//             </div>
//           </>
//         ) : (
//           <div className="bg-white border border-zinc-200 rounded-lg flex flex-col items-center justify-center py-24 text-center shadow-sm">
//             <div className="w-12 h-12 rounded-full bg-zinc-50 flex items-center justify-center mb-4">
//               <AlertCircle className="w-6 h-6 text-zinc-400" />
//             </div>
//             <h3 className="text-base font-bold text-zinc-800">{t('daily.errors.noTransactions')}</h3>
//             <p className="text-xs text-zinc-400 mt-1">There are no structural logs recorded for this endpoint date window.</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default DailyTransactionsPage;











import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Printer,
  Loader2,
  AlertCircle,
  Banknote,
  Gift,
  ShoppingBag,
  Clock,
  ArrowUpRight,
  ArrowDownLeft,
  Search,
  Calendar,
} from "lucide-react";
import { format } from "date-fns";
import { useTranslation } from "react-i18next";
import { API_BASE_URL } from "../../apiConfig";
import { getCurrencySymbol } from "../../utils/currency";
import { fetchWithAuth } from "../../auth/fetchWithAuth";

const DailyTransactionsPage = () => {
  const { date } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [dailyData, setDailyData] = useState(null);
  const [isLoadingDaily, setIsLoadingDaily] = useState(true);
  const [dailyError, setDailyError] = useState("");

  // User Search States
  const [userId, setUserId] = useState("");
  const [isLoadingUser, setIsLoadingUser] = useState(false);

  const country = localStorage.getItem("country");
  const currencySymbol = getCurrencySymbol(country);
  const shopId = localStorage.getItem("id");

  const fetchDailyTransactions = async (selectedDate) => {
    setIsLoadingDaily(true);
    setDailyError("");
    setDailyData(null);

    try {
      const response = await fetchWithAuth(
        `${API_BASE_URL}/api/dashboard/date_transactions/${shopId}/${selectedDate}`,
        { method: "GET", credentials: "include" },
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(t("daily.errors.noTransactionsDate"));
        }
        throw new Error(t("daily.errors.fetchFailed"));
      }

      const data = await response.json();
      setDailyData(data);
    } catch (error) {
      console.error("Daily fetch failed:", error);
      setDailyError(error.message || t("daily.errors.loadFailed"));
    } finally {
      setIsLoadingDaily(false);
    }
  };

  useEffect(() => {
    if (date) fetchDailyTransactions(date);
  }, [date]);

  const searchUser = async () => {
    if (!userId.trim()) return;
    setIsLoadingUser(true);

    try {
      const response = await fetchWithAuth(
        `${API_BASE_URL}/api/dashboard/transactions/${userId.trim()}/${shopId}`,
        { method: "GET", credentials: "include" },
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || data.message || t("daily.errors.unknown"));
        return;
      }

      if (!data.transactions || data.transactions.length === 0) {
        alert(t("daily.errors.noTransactionsUser"));
        return;
      }

      navigate(`/shopkeeper/dashboard/transactions/${date}/${userId.trim()}`);
    } catch (error) {
      console.error("User search failed:", error);
      alert(t("daily.errors.network"));
    } finally {
      setIsLoadingUser(false);
    }
  };

  const exportToCSV = () => {
    if (!dailyData || !dailyData.transactions) return;

    const headers = [
      t("daily.csv.userId"),
      t("daily.csv.name"),
      t("daily.csv.amount"),
      t("daily.csv.pointsEarned"),
      t("daily.csv.redeemPoints"),
      t("daily.csv.redeemedAmount"),
      t("daily.csv.time"),
    ];

    const rows = dailyData.transactions.map((tx) => [
      tx.userId,
      tx.name,
      Number(tx.transactionAmount || 0).toFixed(2),
      tx.pointsEarned,
      tx.redeemPoints || 0,
      Number(tx.redeemAmount ?? 0).toFixed(2),
      tx.time,
    ]);

    const csvContent = [headers.join(","), ...rows.map((row) => row.join(","))].join(
      "\n",
    );
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `daily_transactions_${date}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 antialiased print:bg-white print:p-0">
      <div className="mx-auto max-w-7xl px-2 py-2 sm:px-6">
        {/* Top Header/Action Row */}
        <div className="mb-8 flex flex-col justify-between gap-6 border-b border-slate-200/80 pb-6 md:flex-row md:items-center">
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
              <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-700">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t("daily.popup.dailySubtitle")}</span>
              </div>
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
                {t("daily.popup.dailyTitle", {
                  date: date ? format(new Date(date), "MMMM d, yyyy") : "",
                })}
              </h1>
            </div>
          </div>

          {/* Export & Print Actions */}
          <div className="flex items-center gap-3 print:hidden">
            <button
              type="button"
              onClick={exportToCSV}
              disabled={!dailyData}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-card transition-all hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span>{t("daily.buttons.exportCSV")}</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              disabled={!dailyData}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-card transition-all hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Printer className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span>{t("daily.buttons.print")}</span>
            </button>
          </div>
        </div>

        {/* Global Search Toolbar */}
        <div className="mb-8 flex flex-col items-center justify-between gap-4 rounded-md border border-slate-200/90 bg-white p-4 shadow-card md:flex-row print:hidden">
          <div className="relative flex w-full items-center md:max-w-md">
            <label htmlFor="daily-user-search" className="sr-only">
              {t("daily.search.placeholder")}
            </label>
            <Search
              className="pointer-events-none absolute left-4 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="daily-user-search"
              type="text"
              placeholder={t("daily.search.placeholder")}
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && searchUser()}
              className="w-full rounded-full border border-slate-200 bg-slate-50/70 py-2.5 pr-24 pl-11 text-xs font-medium text-slate-900 placeholder-slate-400 transition-all focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-600/15"
            />
            <button
              type="button"
              onClick={searchUser}
              disabled={isLoadingUser || !userId.trim()}
              className="absolute right-1.5 flex min-w-[74px] cursor-pointer items-center justify-center rounded-full bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white transition-all hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
            >
              {isLoadingUser ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                t("daily.search.button")
              )}
            </button>
          </div>
          <div className="text-center text-xs font-medium text-slate-500 md:text-right">
            {t("daily.search.sessionHint", {
              defaultValue: "Filtered by active shop session parameters.",
            })}
          </div>
        </div>

        {/* Dynamic Content States */}
        {dailyError ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200/90 bg-white py-20 text-center shadow-card">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50">
              <AlertCircle className="h-6 w-6 text-rose-700" aria-hidden="true" />
            </div>
            <h3 className="mb-1 text-lg font-bold text-slate-900">
              {t("daily.errors.retrievalTitle", {
                defaultValue: "Retrieval Error",
              })}
            </h3>
            <p className="max-w-sm px-4 text-sm text-slate-600">{dailyError}</p>
          </div>
        ) : isLoadingDaily ? (
          <div className="animate-pulse space-y-8" aria-busy="true">
            {/* Skeleton KPI Cards Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((card) => (
                <div
                  key={card}
                  className="flex items-center gap-4 rounded-md border border-slate-200/90 bg-white p-5 shadow-card"
                >
                  <div className="h-11 w-11 shrink-0 rounded-lg bg-slate-200/80" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-28 rounded bg-slate-200" />
                    <div className="h-7 w-36 rounded-md bg-slate-200/80" />
                  </div>
                </div>
              ))}
            </div>

            {/* Skeleton Data Table */}
            <div className="overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-card">
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/60 px-6 py-4">
                <div className="h-4 w-44 rounded bg-slate-200" />
                <div className="h-5 w-16 rounded-full bg-slate-200/80" />
              </div>
              <div className="divide-y divide-slate-100 p-2">
                {[1, 2, 3, 4, 5].map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between gap-4 px-4 py-4"
                  >
                    <div className="h-4 w-8 rounded bg-slate-200/70" />
                    <div className="h-4 w-24 rounded bg-slate-200/80" />
                    <div className="h-4 w-36 max-w-[180px] flex-1 rounded bg-slate-200/80" />
                    <div className="h-4 w-20 rounded bg-slate-200/80" />
                    <div className="hidden h-4 w-24 rounded bg-slate-200/70 sm:block" />
                    <div className="hidden h-4 w-20 rounded bg-slate-200/70 md:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : dailyData && dailyData.transactions?.length > 0 ? (
          <>
            {/* KPI Cards Grid */}
            <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex items-center gap-4 rounded-md border border-slate-200/90 bg-white p-5 shadow-card">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded border border-emerald-200/70 bg-emerald-50 text-emerald-700">
                  <Banknote className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {t("daily.summary.totalSales")}
                  </p>
                  <p className="mt-0.5 text-2xl font-extrabold tracking-tight text-slate-900">
                    {currencySymbol}
                    {Number(dailyData.totalSales || 0).toLocaleString(
                      undefined,
                      { minimumFractionDigits: 2, maximumFractionDigits: 2 },
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-md border border-slate-200/90 bg-white p-5 shadow-card">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded border border-indigo-200/70 bg-indigo-50 text-indigo-700">
                  <Gift className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {t("daily.summary.totalRedeemed")}
                  </p>
                  <p className="mt-0.5 text-2xl font-extrabold tracking-tight text-slate-900">
                    {currencySymbol}
                    {Number(dailyData.totalRedeemed || 0).toLocaleString(
                      undefined,
                      { minimumFractionDigits: 2, maximumFractionDigits: 2 },
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-md border border-slate-200/90 bg-white p-5 shadow-card sm:col-span-2 lg:col-span-1">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded border border-slate-200/70 bg-slate-900 text-white">
                  <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {t("daily.summary.totalTransactions")}
                  </p>
                  <p className="mt-0.5 text-2xl font-extrabold tracking-tight text-slate-900">
                    {dailyData.transactions.length}
                  </p>
                </div>
              </div>
            </div>

            {/* Transactions Ledger */}
            <div className="mb-8 overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-card">
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/60 px-6 py-4">
                <h3 className="text-sm font-bold tracking-tight text-slate-900">
                  {t("daily.table.title")}
                </h3>
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                  {t("daily.table.liveSync", { defaultValue: "Live Sync" })}
                </span>
              </div>

              {/* Desktop Table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-100 bg-white text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      <th className="w-16 px-6 py-3 text-center">
                        {t("daily.table.sno")}
                      </th>
                      <th className="px-6 py-3">{t("daily.table.userId")}</th>
                      <th className="px-6 py-3">{t("daily.table.name")}</th>
                      <th className="px-6 py-3 text-right">
                        {t("daily.table.amount")}
                      </th>
                      <th className="px-6 py-3 text-center">
                        {t("daily.table.points")}
                      </th>
                      <th className="px-6 py-3 text-right">
                        {t("daily.table.redeemed")}
                      </th>
                      <th className="px-6 py-3 text-right">
                        {t("daily.table.time")}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-700">
                    {dailyData.transactions.map((tx, idx) => (
                      <tr
                        key={idx}
                        className="transition-colors hover:bg-slate-50/80"
                      >
                        <td className="px-6 py-3.5 text-center font-mono text-xs text-slate-400">
                          {(idx + 1).toString().padStart(2, "0")}
                        </td>
                        <td className="px-6 py-3.5 font-mono text-xs font-semibold text-indigo-700">
                          {tx.userId}
                        </td>
                        <td className="px-6 py-3.5 font-semibold text-slate-900">
                          {tx.name}
                        </td>
                        <td className="px-6 py-3.5 text-right font-bold text-slate-900">
                          {currencySymbol}
                          {Number(tx.transactionAmount || 0).toFixed(2)}
                        </td>
                        <td className="px-6 py-3.5">
                          <div className="flex items-center justify-center gap-3 text-xs font-bold">
                            <span className="inline-flex items-center gap-0.5 rounded bg-emerald-50 px-1.5 py-0.5 text-emerald-700">
                              <ArrowUpRight
                                className="h-3 w-3"
                                aria-hidden="true"
                              />{" "}
                              {tx.pointsEarned}
                            </span>
                            {tx.redeemPoints > 0 && (
                              <span className="inline-flex items-center gap-0.5 rounded bg-rose-50 px-1.5 py-0.5 text-rose-700">
                                <ArrowDownLeft
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />{" "}
                                {tx.redeemPoints}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-3.5 text-right">
                          <span
                            className={`inline-block rounded-md px-2 py-0.5 text-xs font-bold ${
                              (tx.redeemAmount ?? 0) === 0
                                ? "bg-slate-100 text-slate-500"
                                : "border border-amber-200/70 bg-amber-50 text-amber-800"
                            }`}
                          >
                            {currencySymbol}
                            {Number(tx.redeemAmount ?? 0).toFixed(2)}
                          </span>
                        </td>
                        <td className="px-6 py-3.5 text-right text-xs text-slate-500">
                          <div className="inline-flex items-center gap-1.5 font-medium">
                            <Clock
                              className="h-3.5 w-3.5 text-slate-400"
                              aria-hidden="true"
                            />
                            {format(
                              new Date(`2000-01-01 ${tx.time}`),
                              "h:mm a",
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card List */}
              <div className="divide-y divide-slate-100 md:hidden">
                {dailyData.transactions.map((tx, idx) => (
                  <div
                    key={idx}
                    className="p-5 transition-all hover:bg-slate-50/50"
                  >
                    <div className="mb-3 flex items-start justify-between gap-4">
                      <div>
                        <div className="mb-0.5 flex items-center gap-2">
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-500">
                            #{String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="font-mono text-xs font-bold text-indigo-700">
                            {tx.userId}
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-900">{tx.name}</h4>
                      </div>
                      <div className="text-right">
                        <p className="text-base font-extrabold text-slate-900">
                          {currencySymbol}
                          {Number(tx.transactionAmount || 0).toFixed(2)}
                        </p>
                        <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {format(
                            new Date(`2000-01-01 ${tx.time}`),
                            "h:mm a",
                          )}
                        </span>
                      </div>
                    </div>

                    <div className="mt-1 flex items-center justify-between gap-4 rounded-lg border border-slate-100 bg-slate-50/80 p-2.5 text-xs">
                      <div>
                        <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          {t("daily.table.points")}
                        </span>
                        <div className="flex items-center gap-2 text-[11px] font-bold">
                          <span className="inline-flex items-center gap-0.5 text-emerald-700">
                            +{tx.pointsEarned}
                          </span>
                          {tx.redeemPoints > 0 && (
                            <span className="inline-flex items-center gap-0.5 text-rose-700">
                              -{tx.redeemPoints}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          {t("daily.table.redeemed")}
                        </span>
                        <p
                          className={`text-xs font-bold ${
                            tx.redeemAmount > 0
                              ? "text-amber-800"
                              : "text-slate-500"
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
            </div>

            {/* End-of-Day Report Summary Bar */}
            <div className="flex flex-col items-center justify-between gap-4 rounded-lg border border-slate-800 bg-slate-900 p-6 text-white shadow-card sm:flex-row">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  {t("daily.summary.totalSalesToday")}
                </p>
                <p className="mt-1 text-3xl font-black tracking-tight text-white">
                  {currencySymbol}
                  {Number(dailyData.totalSales || 0).toLocaleString(
                    undefined,
                    { minimumFractionDigits: 2 },
                  )}
                </p>
              </div>
              <div className="rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-xs font-semibold text-slate-200 backdrop-blur-md">
                {t("daily.summary.endOfReport", {
                  date: date ? format(new Date(date), "LLL d, yyyy") : "",
                  defaultValue: `End of Report • ${
                    date ? format(new Date(date), "LLL d, yyyy") : ""
                  }`,
                })}
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200/90 bg-white py-24 text-center shadow-card">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
              <AlertCircle className="h-6 w-6 text-slate-400" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-slate-800">
              {t("daily.errors.noTransactions")}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {t("daily.errors.noTransactionsHint", {
                defaultValue:
                  "There are no transaction logs recorded for this selected date.",
              })}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DailyTransactionsPage;