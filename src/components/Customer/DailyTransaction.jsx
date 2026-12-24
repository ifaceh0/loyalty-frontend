// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { 
//   Calendar, Loader2, ArrowRight, CheckCircle2, 
//   BarChart3, Zap, Info 
// } from 'lucide-react';
// import { useTranslation } from 'react-i18next';

// const DailyTransaction = () => {
//   const { t } = useTranslation();
//   const navigate = useNavigate();

//   const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
//   const [isLoadingDaily, setIsLoadingDaily] = useState(false);

//   const renderDailyData = () => {
//     const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    
//     if (!selectedDate || !dateRegex.test(selectedDate)) {
//       alert(t('daily.errors.invalidDateFormat'));
//       return;
//     }

//     const parsedDate = new Date(selectedDate);
//     if (isNaN(parsedDate.getTime())) {
//       alert(t('daily.errors.invalidDate'));
//       return;
//     }

//     navigate(`/shopkeeper/dashboard/daily-transactions/${selectedDate}`);
//   };

//   return (
//     <div className="min-h-screen bg-zinc-50/60 text-zinc-900 antialiased selection:bg-indigo-100 selection:text-indigo-900">
//       <div className="max-w-7xl mx-auto py-10 px-4 sm:px-0">
        
//         {/* Module Header Panel */}
//         <header className="mb-10">
//           <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-200/80 pb-6">
//             <div>
//               <div className="flex items-center gap-2 text-indigo-600 font-semibold text-xs uppercase tracking-wider mb-1">
//                 <Calendar className="w-3.5 h-3.5" />
//                 <span>{t('daily.page.title')}</span>
//               </div>
//               <h1 className="text-2xl md:text-3xl font-extrabold text-zinc-900 tracking-tight">
//                 {t('daily.page.subtitle')}
//               </h1>
//             </div>
//             <div className="text-left sm:text-right">
//               <p className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">Session Timeline</p>
//               <p className="text-zinc-600 text-sm font-medium mt-0.5">
//                 {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
//               </p>
//             </div>
//           </div>
//         </header>

//         {/* Layout Workspace Grid */}
//         <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
//           {/* Main Form Selection Module Card */}
//           <div className="lg:col-span-7 xl:col-span-8">
//             <div className="bg-white rounded-md border border-zinc-200 shadow-sm overflow-hidden">
//               <div className="p-6 md:p-10">
//                 <div className="max-w-xl">
//                   <h2 className="text-lg md:text-xl font-bold text-zinc-800 mb-2">
//                     {t('daily.page.description')}
//                   </h2>
//                   <p className="text-zinc-500 text-sm leading-relaxed mb-8">
//                     {t('daily.page.hint')}
//                   </p>

//                   {/* Operational Controls Frame */}
//                   <div className="flex flex-row sm:flex-row gap-3 items-stretch sm:items-center">
                    
//                     {/* Date Input Custom Box */}
//                     <div className="relative flex-1 sm:max-w-xs">
//                       <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4 pointer-events-none" />
//                       <input
//                         type="date"
//                         value={selectedDate}
//                         onChange={(e) => setSelectedDate(e.target.value)}
//                         className="w-full pl-11 pr-4 py-2 sm:py-2.5 bg-zinc-50/50 border border-zinc-200 rounded-md text-zinc-800 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 focus:outline-none transition-all font-semibold text-sm"
//                       />
//                     </div>

//                     {/* Report Execution Button */}
//                     <button
//                       onClick={renderDailyData}
//                       disabled={isLoadingDaily}
//                       className={`px-6 py-2 sm:py-2.5 rounded-full font-bold text-sm text-white shadow-sm transition-all flex items-center justify-center whitespace-nowrap gap-2
//                         ${isLoadingDaily 
//                           ? 'bg-zinc-300 cursor-wait' 
//                           : 'bg-zinc-900 hover:bg-zinc-800 active:scale-98'
//                         }`}
//                     >
//                       {isLoadingDaily ? (
//                         <>
//                           <Loader2 className="animate-spin w-4 h-4" />
//                           <span>{t('daily.buttons.loading')}</span>
//                         </>
//                       ) : (
//                         <>
//                           <span>{t('daily.buttons.viewReport')}</span>
//                           <ArrowRight className="w-4 h-4" />
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Polished Visual Preview Sandbox Area */}
//               <div className="bg-zinc-50/50 border-t border-zinc-100 p-6 md:p-8">
//                 <div className="grid grid-cols-3 gap-4 opacity-40">
//                   <div className="h-14 bg-zinc-200/70 rounded-md animate-pulse" />
//                   <div className="h-14 bg-zinc-200/70 rounded-md animate-pulse delay-75" />
//                   <div className="h-14 bg-zinc-200/70 rounded-md animate-pulse delay-150" />
//                 </div>
//                 <p className="text-center text-zinc-400 text-[11px] font-bold uppercase tracking-wider mt-4">
//                   {t('daily.report.previewPlaceholder')}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Right Information & Utility Cards Panel */}
//           <aside className="lg:col-span-5 xl:col-span-4 space-y-5">
            
//             {/* Contextual Premium Insight Highlight Box */}
//             <div className="bg-indigo-600 rounded-md p-6 text-white shadow-md relative overflow-hidden group border border-indigo-700">
//               <Zap className="absolute -right-6 -bottom-6 w-28 h-28 text-indigo-500/40 rotate-12 group-hover:scale-105 transition-transform duration-500" />
//               <div className="relative z-10">
//                 <h3 className="text-sm font-bold mb-4 flex items-center gap-2 tracking-wide uppercase text-indigo-100">
//                   <Info className="w-4 h-4 text-white" />
//                   {t('daily.dailyInsights.title')}
//                 </h3>
//                 <ul className="space-y-3 text-indigo-100/90 text-xs font-medium">
//                   <li className="flex items-start gap-2.5">
//                     <CheckCircle2 className="w-4 h-4 text-indigo-200 shrink-0 mt-0.5" />
//                     <span>{t('daily.dailyInsights.points.tracking')}</span>
//                   </li>
//                   <li className="flex items-start gap-2.5">
//                     <CheckCircle2 className="w-4 h-4 text-indigo-200 shrink-0 mt-0.5" />
//                     <span>{t('daily.dailyInsights.points.metrics')}</span>
//                   </li>
//                   <li className="flex items-start gap-2.5">
//                     <CheckCircle2 className="w-4 h-4 text-indigo-200 shrink-0 mt-0.5" />
//                     <span>{t('daily.dailyInsights.points.security')}</span>
//                   </li>
//                 </ul>
//               </div>
//             </div>

//             {/* Quick Operational Report Tips */}
//             <div className="bg-white rounded-md p-6 border border-zinc-200 shadow-sm">
//               <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-5 flex items-center gap-2">
//                 <BarChart3 className="w-4 h-4 text-indigo-600" />
//                 {t('daily.dailyReports.title')}
//               </h3>
//               <div className="space-y-4">
//                 <div className="group">
//                   <h4 className="text-xs font-bold text-zinc-800 group-hover:text-indigo-600 transition-colors">
//                     {t('daily.dailyReports.tips.compare.title')}
//                   </h4>
//                   <p className="text-zinc-500 text-[11px] leading-relaxed mt-0.5 font-medium">
//                     {t('daily.dailyReports.tips.compare.desc')}
//                   </p>
//                 </div>
//                 <div className="group border-t border-zinc-100 pt-3">
//                   <h4 className="text-xs font-bold text-zinc-800 group-hover:text-indigo-600 transition-colors">
//                     {t('daily.dailyReports.tips.export.title')}
//                   </h4>
//                   <p className="text-zinc-500 text-[11px] leading-relaxed mt-0.5 font-medium">
//                     {t('daily.dailyReports.tips.export.desc')}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </aside>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default DailyTransaction;








import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  Loader2,
  ArrowRight,
  CheckCircle2,
  BarChart3,
  Zap,
  Info,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const DailyTransaction = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [isLoadingDaily] = useState(false);

  const renderDailyData = () => {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

    if (!selectedDate || !dateRegex.test(selectedDate)) {
      alert(t("daily.errors.invalidDateFormat"));
      return;
    }

    const parsedDate = new Date(selectedDate);
    if (isNaN(parsedDate.getTime())) {
      alert(t("daily.errors.invalidDate"));
      return;
    }

    navigate(`/shopkeeper/dashboard/transactions/${selectedDate}`);
  };

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 antialiased selection:bg-indigo-100 selection:text-indigo-900">
      <div className="mx-auto max-w-7xl px-2 py-2 sm:px-4">
        {/* Module Header Panel */}
        <header className="mb-10">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-700">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t("daily.page.title")}</span>
              </div>
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
                {t("daily.page.subtitle")}
              </h1>
            </div>
            <div className="text-right sm:text-right">
              <p className="text-xs font-semibold tracking-wider text-slate-400">
                {t("daily.page.sessionTimeline", {
                  defaultValue: "Session Timeline",
                })}
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-600">
                {new Date().toLocaleDateString(undefined, {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
        </header>

        {/* Layout Workspace Grid */}
        <main className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Main Form Selection Module Card */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-card">
              <div className="p-6 md:p-10">
                <div className="max-w-xl">
                  <h2 className="mb-2 text-lg font-bold text-slate-900 md:text-xl">
                    {t("daily.page.description")}
                  </h2>
                  <p className="mb-8 text-xs leading-relaxed text-slate-600">
                    {t("daily.page.hint")}
                  </p>

                  <label
                    htmlFor="daily-transaction-date"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500"
                  >
                    {t("daily.page.selectDateLabel", {
                      defaultValue: "Report Date",
                    })}
                  </label>

                  {/* Operational Controls Frame */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="relative flex-1 sm:max-w-xs">
                      <Calendar
                        className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400"
                        aria-hidden="true"
                      />
                      <input
                        id="daily-transaction-date"
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full rounded-md border border-slate-200 bg-slate-50/70 py-2.5 pr-4 pl-11 text-xs font-semibold text-slate-900 transition-all focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-600/15"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={renderDailyData}
                      disabled={isLoadingDaily}
                      className={`inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-xs font-bold text-white shadow-card transition-all ${
                        isLoadingDaily
                          ? "cursor-wait bg-slate-300 text-slate-500"
                          : "bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99]"
                      }`}
                    >
                      {isLoadingDaily ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>{t("daily.buttons.loading")}</span>
                        </>
                      ) : (
                        <>
                          <span>{t("daily.buttons.viewReport")}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Report Preview Skeleton Area */}
              <div
                aria-busy="true"
                className="border-t border-slate-100 bg-slate-50/70 p-6 md:p-8"
              >
                <div className="grid grid-cols-3 gap-4 opacity-60">
                  <div className="h-14 animate-pulse rounded-md bg-slate-200/80" />
                  <div className="h-14 animate-pulse rounded-md bg-slate-200/80" />
                  <div className="h-14 animate-pulse rounded-md bg-slate-200/80" />
                </div>
                <p className="mt-4 text-center text-[11px] font-bold tracking-wider text-slate-400">
                  {t("daily.report.previewPlaceholder")}
                </p>
              </div>
            </div>
          </div>

          {/* Right Information & Utility Cards Panel */}
          <aside className="space-y-5 lg:col-span-5 xl:col-span-4">
            {/* Daily Insights Card */}
            <div className="group relative overflow-hidden rounded-lg border border-indigo-700 bg-indigo-600 p-6 text-white shadow-card">
              <Zap
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -bottom-6 h-28 w-28 rotate-12 text-indigo-400/30 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="relative z-10">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-indigo-50">
                  <Info className="h-4 w-4 text-white" aria-hidden="true" />
                  <span>{t("daily.dailyInsights.title")}</span>
                </h3>
                <ul className="space-y-3 text-xs font-medium text-indigo-100/95">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-indigo-200"
                      aria-hidden="true"
                    />
                    <span>{t("daily.dailyInsights.points.tracking")}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-indigo-200"
                      aria-hidden="true"
                    />
                    <span>{t("daily.dailyInsights.points.metrics")}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-indigo-200"
                      aria-hidden="true"
                    />
                    <span>{t("daily.dailyInsights.points.security")}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Quick Operational Report Tips */}
            <div className="rounded-lg border border-slate-200/90 bg-white p-6 shadow-card">
              <h3 className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                <BarChart3
                  className="h-4 w-4 text-indigo-700"
                  aria-hidden="true"
                />
                <span>{t("daily.dailyReports.title")}</span>
              </h3>
              <div className="space-y-4">
                <div className="group">
                  <h4 className="text-xs font-bold text-slate-900 transition-colors group-hover:text-indigo-700">
                    {t("daily.dailyReports.tips.compare.title")}
                  </h4>
                  <p className="mt-0.5 text-[11px] font-medium leading-relaxed text-slate-500">
                    {t("daily.dailyReports.tips.compare.desc")}
                  </p>
                </div>
                <div className="group border-t border-slate-100 pt-3">
                  <h4 className="text-xs font-bold text-slate-900 transition-colors group-hover:text-indigo-700">
                    {t("daily.dailyReports.tips.export.title")}
                  </h4>
                  <p className="mt-0.5 text-[11px] font-medium leading-relaxed text-slate-500">
                    {t("daily.dailyReports.tips.export.desc")}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
};

export default DailyTransaction;