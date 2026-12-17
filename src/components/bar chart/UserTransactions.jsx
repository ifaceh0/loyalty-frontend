// import React, { useEffect, useState } from "react";
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   Download, ShoppingBag, Banknote, Target, 
//   ArrowUpCircle, ArrowDownCircle, Calendar, 
//   ChevronLeft, ChevronRight, Filter
// } from 'lucide-react';
// import { FiLoader } from "react-icons/fi";
// import * as XLSX from "xlsx";
// import { useTranslation } from 'react-i18next';
// import { API_BASE_URL } from '../../apiConfig';
// import { getCurrencySymbol } from "../../utils/currency";
// import { fetchWithAuth } from "../../auth/fetchWithAuth";

// const UserTransactions = () => {
//   const { t } = useTranslation();
//   const userId = localStorage.getItem("id");

//   const [transactionsByShop, setTransactionsByShop] = useState({});
//   const [selectedShop, setSelectedShop] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [page, setPage] = useState(0);
//   const [totalPages, setTotalPages] = useState(1);
//   const [appliedDateRange, setAppliedDateRange] = useState({ from: "", to: "" });
//   const [pendingDateRange, setPendingDateRange] = useState({ from: "", to: "" });
//   const size = 20; 

//   const country = localStorage.getItem("country");
//   const currencySymbol = getCurrencySymbol(country);

//   useEffect(() => {
//     fetchTransactions();
//   }, [page, appliedDateRange.from, appliedDateRange.to]);

//   const fetchTransactions = async () => {
//     setLoading(true);
//     try {
//       let url = `${API_BASE_URL}/api/userDashboard/transactions/${userId}?page=${page}&size=${size}`;
//       if (appliedDateRange.from) url += `&fromDate=${appliedDateRange.from}`;
//       if (appliedDateRange.to)   url += `&toDate=${appliedDateRange.to}`;

//       const response = await fetchWithAuth(url, { credentials: "include" });
//       const data = await response.json();

//       if (!response.ok) throw new Error(data.message || t('transactions.errors.fetchFailed'));

//       const alreadyGrouped = data.content || {};
//       setTransactionsByShop(alreadyGrouped);
//       setTotalPages(data.totalPages || 1);

//       const shopNames = Object.keys(alreadyGrouped);
//       if (!selectedShop && shopNames.length > 0) setSelectedShop(shopNames[0]);

//       setLoading(false);
//     } catch (err) {
//       setError(t('transactions.errors.loadFailed'));
//       setLoading(false);
//     }
//   };

//   const handleApplyFilter = () => {
//     setAppliedDateRange(pendingDateRange);
//     setPage(0);
//   };

//   const handleShopChange = (e) => {
//     setSelectedShop(e.target.value);
//   };

//   const currentShopData = transactionsByShop[selectedShop] || { transactions: [], availablePoints: 0 };
//   const totalAmountSpent = currentShopData.transactions.reduce((sum, txn) => sum + (txn.transactionAmount || 0), 0).toFixed(2);
//   const totalRedeemedAmount = currentShopData.transactions.reduce((sum, txn) => sum + (txn.redeemAmount || 0), 0).toFixed(2);

//   const downloadExcel = () => {
//     if (!selectedShop || !currentShopData.transactions?.length) return;
//     const data = currentShopData.transactions.map((txn, index) => ({
//       "S.No": index + 1,
//       [t('transactions.table.date')]: new Date(txn.date).toLocaleDateString(),
//       [t('transactions.table.amount')]: txn.transactionAmount,
//       [t('transactions.table.pointsEarned')]: txn.pointsReceived,
//       [t('transactions.table.redeemPoints')]: txn.redeemPoint || 0,
//       [t('transactions.table.redeemAmount')]: txn.redeemAmount || 0,
//     }));
//     const worksheet = XLSX.utils.json_to_sheet(data);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, selectedShop);
//     XLSX.writeFile(workbook, `${selectedShop}_Txn.xlsx`);
//   };

//   const shopNames = Object.keys(transactionsByShop).sort();

//   return (
//     <div className="min-h-screen bg-slate-50/50 pb-12 font-sans text-slate-900">
//       <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
//         {/* Header Section */}
//         <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
//           <div>
//             <h1 className="text-3xl font-bold tracking-tight text-slate-800">
//               {t('transactions.title')}
//             </h1>
//             <p className="text-slate-500 mt-1 font-medium">{t('transactions.subtitle')}</p>
//           </div>
//           <button
//             onClick={downloadExcel}
//             disabled={!currentShopData.transactions?.length}
//             className="flex items-center justify-center gap-2 px-5 py-2 bg-white border border-slate-200 text-slate-700 rounded-full font-semibold text-sm shadow-sm hover:bg-slate-50 transition-all disabled:opacity-40"
//           >
//             <Download className="w-4 h-4" />
//             {t('transactions.exportButton')}
//           </button>
//         </div>

//         {/* Filters & Stats Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          
//           {/* Filters Panel */}
//           <div className="lg:col-span-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
//             <div className="flex items-center gap-2 mb-4 text-slate-400">
//               <Filter className="w-4 h-4" />
//               <span className="text-xs font-bold uppercase tracking-wider">{t('transactions.filters.title')}</span>
//             </div>
            
//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-1.5">{t('transactions.filters.merchant')}</label>
//                 <select
//                   value={selectedShop}
//                   onChange={handleShopChange}
//                   className="w-full bg-slate-50 border-none rounded py-2 px-4 text-sm focus:ring-2 focus:ring-indigo-500 transition-all"
//                 >
//                   {Object.keys(transactionsByShop).sort().map(shop => (
//                     <option key={shop} value={shop}>{shop}</option>
//                   ))}
//                 </select>
//               </div>

//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="block text-sm font-medium text-slate-700 mb-1.5">{t('transactions.filters.from')}</label>
//                   <input
//                     type="date"
//                     value={pendingDateRange.from}
//                     onChange={(e) => setPendingDateRange(p => ({ ...p, from: e.target.value }))}
//                     className="w-full bg-slate-50 border-none rounded-xl py-2 px-3 text-sm focus:ring-2 focus:ring-indigo-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-slate-700 mb-1.5">{t('transactions.filters.to')}</label>
//                   <input
//                     type="date"
//                     value={pendingDateRange.to}
//                     onChange={(e) => setPendingDateRange(p => ({ ...p, to: e.target.value }))}
//                     className="w-full bg-slate-50 border-none rounded-xl py-2 px-3 text-sm focus:ring-2 focus:ring-indigo-500"
//                   />
//                 </div>
//               </div>

//               <button
//                 onClick={handleApplyFilter}
//                 className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-full shadow-md shadow-indigo-100 transition-all active:scale-95"
//               >
//                 {t('transactions.filters.apply')}
//               </button>
//             </div>
//           </div>

//           {/* Stats Display */}
//           <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
//             <StatCard 
//               title={t('transactions.stats.availablePoints')}
//               value={`${currentShopData.availablePoints || 0} pts`}
//               icon={<Target className="w-5 h-5" />}
//               theme="bg-indigo-50 text-indigo-600"
//             />
//             <StatCard 
//               title={t('transactions.stats.amountSpent')}
//               value={`${currencySymbol}${totalAmountSpent}`}
//               icon={<Banknote className="w-5 h-5" />}
//               theme="bg-emerald-50 text-emerald-600"
//             />
//             <StatCard 
//               title={t('transactions.stats.redeemAmount')}
//               value={`${currencySymbol}${totalRedeemedAmount}`}
//               icon={<ArrowDownCircle className="w-5 h-5" />}
//               theme="bg-rose-50 text-rose-600"
//             />
//           </div>
//         </div>

//         {/* Content Area */}
//         <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
//           <AnimatePresence mode="wait">
//             {loading ? (
//               <LoadingState key="loading" text={t('transactions.loading')} />
//             ) : error ? (
//               <ErrorState key="error" message={error} />
//             ) : (
//               <motion.div 
//                 initial={{ opacity: 0 }} 
//                 animate={{ opacity: 1 }} 
//                 className="overflow-x-auto"
//               >
//                 <table className="w-full text-left border-collapse">
//                   <thead>
//                     <tr className="bg-slate-50/50 border-b border-slate-100">
//                       <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">{t('transactions.table.date')}</th>
//                       <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">{t('transactions.table.amount')}</th>
//                       <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">{t('transactions.table.activity')}</th>
//                       <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">{t('transactions.table.benefit')}</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-slate-50">
//                     {currentShopData.transactions.length > 0 ? (
//                       currentShopData.transactions.map((txn, i) => (
//                         <tr key={i} className="hover:bg-slate-50/80 transition-colors group">
//                           <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 font-medium">
//                             {new Date(txn.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
//                           </td>
//                           <td className="px-6 py-4 whitespace-nowrap">
//                             <span className="text-sm font-bold text-slate-800">{currencySymbol}{txn.transactionAmount}</span>
//                           </td>
//                           <td className="px-6 py-4 whitespace-nowrap">
//                             <div className="flex items-center gap-3">
//                               <span className="flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-lg">
//                                 <ArrowUpCircle className="w-3 h-3" /> {txn.pointsReceived}
//                               </span>
//                               {txn.redeemPoint > 0 && (
//                                 <span className="flex items-center gap-1 text-rose-600 text-xs font-bold bg-rose-50 px-2 py-1 rounded-lg">
//                                   <ArrowDownCircle className="w-3 h-3" /> {txn.redeemPoint}
//                                 </span>
//                               )}
//                             </div>
//                           </td>
//                           <td className="px-6 py-4 whitespace-nowrap">
//                             <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
//                               (txn.redeemAmount ?? 0) === 0 ? 'bg-slate-100 text-slate-500' : 'bg-amber-100 text-amber-700'
//                             }`}>
//                               {t('transactions.table.saved')} {currencySymbol}{Number(txn.redeemAmount || 0).toFixed(2)}
//                             </span>
//                           </td>
//                         </tr>
//                       ))
//                     ) : (
//                       <EmptyState colSpan={4} />
//                     )}
//                   </tbody>
//                 </table>

//                 {/* Modern Pagination */}
//                 <div className="px-6 py-5 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
//                   <span className="text-xs font-bold text-slate-400 uppercase">
//                     {t('transactions.pagination.page')} {page + 1} {t('transactions.pagination.of')} {totalPages}
//                   </span>
//                   <div className="flex gap-2">
//                     <PaginationButton 
//                       disabled={page === 0} 
//                       onClick={() => setPage(p => p - 1)}
//                       icon={<ChevronLeft className="w-4 h-4" />}
//                     />
//                     <PaginationButton 
//                       disabled={page >= totalPages - 1} 
//                       onClick={() => setPage(p => p + 1)}
//                       icon={<ChevronRight className="w-4 h-4" />}
//                     />
//                   </div>
//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       </div>
//     </div>
//   );
// };

// /* Sub-Components for Cleanliness */

// const StatCard = ({ title, value, icon, theme }) => (
//   <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
//     <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${theme}`}>
//       {icon}
//     </div>
//     <div>
//       <p className="text-sm font-medium text-slate-500">{title}</p>
//       <p className="text-2xl font-bold text-slate-900 tracking-tight mt-1">{value}</p>
//     </div>
//   </div>
// );

// const PaginationButton = ({ disabled, onClick, icon }) => (
//   <button 
//     disabled={disabled}
//     onClick={onClick}
//     className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm transition-all"
//   >
//     {icon}
//   </button>
// );

// const LoadingState = ({ text }) => (
//   <div className="flex flex-col items-center justify-center py-24">
//     <FiLoader className="w-8 h-8 text-indigo-500 animate-spin mb-4" />
//     <p className="text-slate-500 font-medium">{text}</p>
//   </div>
// );

// const ErrorState = ({ message }) => {
//   const { t } = useTranslation();

//   return (
//     <div className="p-12 text-center">
//       <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-50 text-rose-500 mb-4">
//         !
//       </div>
//       <p className="text-slate-800 font-bold">{t('transactions.errors.title')}</p>
//       <p className="text-slate-500 text-sm mt-1">{message}</p>
//     </div>
//   );
// };

// const EmptyState = ({ colSpan }) => {
//   const { t } = useTranslation();

//   return (
//     <tr>
//       <td colSpan={colSpan} className="py-20 text-center">
//         <div className="flex flex-col items-center opacity-40">
//           <ShoppingBag className="w-12 h-12 mb-3" />
//           <p className="text-lg font-bold">{t('transactions.noTransactions.title')}</p>
//           <p className="text-sm">{t('transactions.noTransactions.subtitle')}</p>
//         </div>
//       </td>
//     </tr>
//   );
// };
// export default UserTransactions;










import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  ShoppingBag,
  Banknote,
  Target,
  ArrowUpCircle,
  ArrowDownCircle,
  ChevronLeft,
  ChevronRight,
  Filter,
  AlertCircle,
} from "lucide-react";
import * as XLSX from "xlsx";
import { useTranslation } from "react-i18next";
import { API_BASE_URL } from "../../apiConfig";
import { getCurrencySymbol } from "../../utils/currency";
import { fetchWithAuth } from "../../auth/fetchWithAuth";

const UserTransactions = () => {
  const { t } = useTranslation();
  const userId = localStorage.getItem("id");

  const [transactionsByShop, setTransactionsByShop] = useState({});
  const [selectedShop, setSelectedShop] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [appliedDateRange, setAppliedDateRange] = useState({ from: "", to: "" });
  const [pendingDateRange, setPendingDateRange] = useState({ from: "", to: "" });
  const size = 20;

  const country = localStorage.getItem("country");
  const currencySymbol = getCurrencySymbol(country);

  useEffect(() => {
    fetchTransactions();
  }, [page, appliedDateRange.from, appliedDateRange.to]);

  const fetchTransactions = async () => {
    setLoading(true);
    setError("");
    try {
      let url = `${API_BASE_URL}/api/userDashboard/transactions/${userId}?page=${page}&size=${size}`;
      if (appliedDateRange.from) url += `&fromDate=${appliedDateRange.from}`;
      if (appliedDateRange.to) url += `&toDate=${appliedDateRange.to}`;

      const response = await fetchWithAuth(url, { credentials: "include" });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t("transactions.errors.fetchFailed"));
      }

      const alreadyGrouped = data.content || {};
      setTransactionsByShop(alreadyGrouped);
      setTotalPages(data.totalPages || 1);

      const shopNames = Object.keys(alreadyGrouped);
      if (shopNames.length > 0 && (!selectedShop || !alreadyGrouped[selectedShop])) {
        setSelectedShop(shopNames[0]);
      }

      setLoading(false);
    } catch {
      setError(t("transactions.errors.loadFailed"));
      setLoading(false);
    }
  };

  const handleApplyFilter = () => {
    setAppliedDateRange(pendingDateRange);
    setPage(0);
  };

  const handleResetDates = () => {
    const emptyRange = { from: "", to: "" };
    setPendingDateRange(emptyRange);
    setAppliedDateRange(emptyRange);
    setPage(0);
  };

  const handleShopChange = (e) => {
    setSelectedShop(e.target.value);
  };

  const currentShopData = transactionsByShop[selectedShop] || {
    transactions: [],
    availablePoints: 0,
  };
  const totalAmountSpent = currentShopData.transactions
    .reduce((sum, txn) => sum + (txn.transactionAmount || 0), 0)
    .toFixed(2);
  const totalRedeemedAmount = currentShopData.transactions
    .reduce((sum, txn) => sum + (txn.redeemAmount || 0), 0)
    .toFixed(2);

  const downloadExcel = () => {
    if (!selectedShop || !currentShopData.transactions?.length) return;
    const data = currentShopData.transactions.map((txn, index) => ({
      "S.No": index + 1,
      [t("transactions.table.date")]: new Date(txn.date).toLocaleDateString(),
      [t("transactions.table.amount")]: txn.transactionAmount,
      [t("transactions.table.pointsEarned")]: txn.pointsReceived,
      [t("transactions.table.redeemPoints")]: txn.redeemPoint || 0,
      [t("transactions.table.redeemAmount")]: txn.redeemAmount || 0,
    }));
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, selectedShop);
    XLSX.writeFile(workbook, `${selectedShop}_Txn.xlsx`);
  };

  const shopNames = Object.keys(transactionsByShop).sort();
  const hasDateFilter = Boolean(
    pendingDateRange.from ||
      pendingDateRange.to ||
      appliedDateRange.from ||
      appliedDateRange.to,
  );

  return (
    <div className="w-full space-y-6 text-slate-900 px-2 sm:px-4 py-2">
      {/* Header Section */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            {t("transactions.eyebrow", { defaultValue: "Rewards ledger" })}
          </p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
            {t("transactions.title")}
          </h2>
          <p className="mt-1 text-xs text-slate-500">{t("transactions.subtitle")}</p>
        </div>

        <button
          type="button"
          onClick={downloadExcel}
          disabled={!currentShopData.transactions?.length}
          className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-card transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 sm:self-auto"
        >
          <Download className="h-4 w-4 text-blue-700" aria-hidden="true" />
          <span>{t("transactions.exportButton")}</span>
        </button>
      </div>

      {/* Filters & Stats Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Filters Panel */}
        <div className="rounded-md border border-slate-200/90 bg-white p-5 shadow-card lg:col-span-4">
          <div className="mb-4 flex items-center gap-2 text-slate-500">
            <Filter className="h-4 w-4 text-blue-700" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              {t("transactions.filters.title")}
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="txn-merchant-select"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                {t("transactions.filters.merchant")}
              </label>
              <select
                id="txn-merchant-select"
                value={selectedShop}
                onChange={handleShopChange}
                className="w-full rounded-md border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-xs font-medium text-slate-800 transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                {shopNames.map((shop) => (
                  <option key={shop} value={shop}>
                    {shop}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="txn-date-from"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  {t("transactions.filters.from")}
                </label>
                <input
                  id="txn-date-from"
                  type="date"
                  value={pendingDateRange.from}
                  onChange={(e) =>
                    setPendingDateRange((p) => ({ ...p, from: e.target.value }))
                  }
                  className="w-full rounded-md border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs text-slate-800 transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label
                  htmlFor="txn-date-to"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  {t("transactions.filters.to")}
                </label>
                <input
                  id="txn-date-to"
                  type="date"
                  value={pendingDateRange.to}
                  onChange={(e) =>
                    setPendingDateRange((p) => ({ ...p, to: e.target.value }))
                  }
                  className="w-full rounded-md border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs text-slate-800 transition focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleApplyFilter}
                className="flex-1 cursor-pointer rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-card transition hover:bg-blue-700 active:scale-[0.98]"
              >
                {t("transactions.filters.apply")}
              </button>
              {hasDateFilter && (
                <button
                  type="button"
                  onClick={handleResetDates}
                  className="cursor-pointer rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  {t("transactions.filters.clear", { defaultValue: "Reset" })}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Stats Display */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8">
          <StatCard
            title={t("transactions.stats.availablePoints")}
            value={`${currentShopData.availablePoints || 0} pts`}
            icon={<Target className="h-5 w-5" aria-hidden="true" />}
            theme="bg-blue-50 text-blue-700"
            loading={loading}
          />
          <StatCard
            title={t("transactions.stats.amountSpent")}
            value={`${currencySymbol}${totalAmountSpent}`}
            icon={<Banknote className="h-5 w-5" aria-hidden="true" />}
            theme="bg-emerald-50 text-emerald-700"
            loading={loading}
          />
          <StatCard
            title={t("transactions.stats.redeemAmount")}
            value={`${currencySymbol}${totalRedeemedAmount}`}
            icon={<ArrowDownCircle className="h-5 w-5" aria-hidden="true" />}
            theme="bg-rose-50 text-rose-700"
            loading={loading}
          />
        </div>
      </div>

      {/* Content Area */}
      <div className="overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-card">
        <AnimatePresence mode="wait">
          {loading ? (
            <SkeletonTableState key="loading" />
          ) : error ? (
            <ErrorState key="error" message={error} />
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="overflow-x-auto"
            >
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-slate-50/70">
                    <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t("transactions.table.date")}
                    </th>
                    <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t("transactions.table.amount")}
                    </th>
                    <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t("transactions.table.activity")}
                    </th>
                    <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t("transactions.table.benefit")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentShopData.transactions.length > 0 ? (
                    currentShopData.transactions.map((txn, i) => (
                      <tr
                        key={txn.id ?? `${txn.date}-${i}`}
                        className="transition-colors hover:bg-blue-50/30"
                      >
                        <td className="px-6 py-4 text-xs font-medium whitespace-nowrap text-slate-700">
                          {new Date(txn.date).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-xs font-bold text-slate-900">
                            {currencySymbol}
                            {txn.transactionAmount}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2.5">
                            <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                              <ArrowUpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              {txn.pointsReceived}
                            </span>
                            {txn.redeemPoint > 0 && (
                              <span className="inline-flex items-center gap-1 rounded bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">
                                <ArrowDownCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                {txn.redeemPoint}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                              (txn.redeemAmount ?? 0) === 0
                                ? "bg-slate-100 text-slate-600"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {t("transactions.table.saved")} {currencySymbol}
                            {Number(txn.redeemAmount || 0).toFixed(2)}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <EmptyState colSpan={4} />
                  )}
                </tbody>
              </table>

              {/* Pagination */}
              <div className="flex items-center justify-between border-t border-slate-200/80 bg-slate-50/50 px-6 py-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {t("transactions.pagination.page")} {page + 1}{" "}
                  {t("transactions.pagination.of")} {totalPages}
                </span>
                <div className="flex gap-2">
                  <PaginationButton
                    disabled={page === 0}
                    onClick={() => setPage((p) => p - 1)}
                    ariaLabel={t("transactions.pagination.previous", {
                      defaultValue: "Previous page",
                    })}
                    icon={<ChevronLeft className="h-4 w-4" aria-hidden="true" />}
                  />
                  <PaginationButton
                    disabled={page >= totalPages - 1}
                    onClick={() => setPage((p) => p + 1)}
                    ariaLabel={t("transactions.pagination.next", {
                      defaultValue: "Next page",
                    })}
                    icon={<ChevronRight className="h-4 w-4" aria-hidden="true" />}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* Sub-Components */

const StatCard = ({ title, value, icon, theme, loading }) => (
  <div className="flex flex-col justify-between rounded-md border border-slate-200/90 bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover">
    <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded ${theme}`}>
      {icon}
    </div>
    <div>
      <p className="text-xs font-medium text-slate-500">{title}</p>
      {loading ? (
        <div className="mt-1.5 h-7 w-28 animate-pulse rounded bg-slate-200" />
      ) : (
        <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
      )}
    </div>
  </div>
);

const PaginationButton = ({ disabled, onClick, icon, ariaLabel }) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    aria-label={ariaLabel}
    className="cursor-pointer rounded-full border border-slate-200 bg-white p-2 text-slate-700 shadow-card transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-35"
  >
    {icon}
  </button>
);

const SkeletonTableState = () => (
  <div className="p-6" aria-busy="true">
    <div className="mb-4 h-10 w-full animate-pulse rounded-lg bg-slate-100" />
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, idx) => (
        <div
          key={idx}
          className="h-12 w-full animate-pulse rounded-lg bg-slate-100/80"
        />
      ))}
    </div>
  </div>
);

const ErrorState = ({ message }) => {
  const { t } = useTranslation();

  return (
    <div className="p-12 text-center">
      <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-rose-50 text-rose-600">
        <AlertCircle className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="text-base font-bold text-slate-900">
        {t("transactions.errors.title")}
      </p>
      <p className="mt-1 text-sm text-slate-500">{message}</p>
    </div>
  );
};

const EmptyState = ({ colSpan }) => {
  const { t } = useTranslation();

  return (
    <tr>
      <td colSpan={colSpan} className="py-16 text-center">
        <div className="flex flex-col items-center text-slate-400">
          <ShoppingBag className="mb-3 h-11 w-11" aria-hidden="true" />
          <p className="text-base font-bold text-slate-700">
            {t("transactions.noTransactions.title")}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {t("transactions.noTransactions.subtitle")}
          </p>
        </div>
      </td>
    </tr>
  );
};

export default UserTransactions;