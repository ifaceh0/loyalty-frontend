// import React, { useState } from 'react';
// import {
//   BookOpen,
//   TrendingUp,
//   Share2,
//   FileText,
//   LayoutDashboard,
//   Gift,
//   X,
//   CheckCircle,
//   ArrowRight,
// } from 'lucide-react';
// import { useTranslation } from 'react-i18next';
// import { motion, AnimatePresence } from 'framer-motion';

// // Refined animation variants
// const container = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.1,
//       delayChildren: 0.1,
//     },
//   },
// };

// const item = {
//   hidden: { opacity: 0, y: 20 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.5, ease: [0.21, 1.02, 0.73, 1] },
//   },
// };

// const resources = [
//   { key: 'howPointsWork', Icon: BookOpen, color: 'emerald' },
//   { key: 'businessBenefits', Icon: TrendingUp, color: 'blue' },
//   { key: 'referralGuide', Icon: Share2, color: 'indigo' },
//   { key: 'redemptionRules', Icon: FileText, color: 'orange' },
//   { key: 'dashboardFeatures', Icon: LayoutDashboard, color: 'rose' },
//   { key: 'promotions', Icon: Gift, color: 'green' },
// ];
// export default function Resources() {
//   const { t } = useTranslation();
//   const [modalOpen, setModalOpen] = useState(null);

//   const openModal = (resource) => setModalOpen(resource);
//   const closeModal = () => setModalOpen(null);

//   const getDetails = (key) => {
//     const data = t(`resources.${key}`, { returnObjects: true }) || {};
//     const result = [];
//     ['steps', 'stats', 'tips', 'rules', 'features', 'promos'].forEach((type) => {
//       const singularType = type.slice(0, -1);
//       (data[type] || []).forEach((text) => result.push({ type: singularType, text }));
//     });
//     return result;
//   };

//   return (
//     <>
//       <section className="py-16 md:py-24 px-4 md:px-6">
//         {/* max-w-5xl keeps the resource cards looking elegant and professional on laptops */}
//         <div className="max-w-7xl mx-auto">
//           <motion.div
//             initial={{ opacity: 0, y: 15 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-center mb-12 md:mb-20"
//           >
//             <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
//               {t('resources.title')}
//             </h2>
//             <p className="text-sm md:text-lg text-slate-500 max-w-xl mx-auto leading-relaxed font-light">
//               {t('resources.subtitle')}
//             </p>
//           </motion.div>

//           <motion.div
//             variants={container}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.1 }}
//             className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
//           >
//             {resources.map((resource, idx) => {
//               const Icon = resource.Icon;
//               const key = `resources.${resource.key}`;

//               return (
//                 <motion.button
//                   key={idx}
//                   variants={item}
//                   whileHover={{ y: -5 }}
//                   onClick={() => openModal({ ...resource, details: getDetails(resource.key) })}
//                   className="group relative flex flex-col text-left p-6 md:p-8 bg-white/70 backdrop-blur-sm rounded-xl md:rounded-[1rem] border border-blue-50 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-500"
//                 >
//                   <div className="mb-6 p-3 w-fit rounded-lg bg-blue-50 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
//                     <Icon className="w-5 h-5 md:w-6 md:h-6" />
//                   </div>

//                   <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
//                     {t(`${key}.title`)}
//                   </h3>

//                   <p className="text-slate-500 text-[13px] md:text-sm leading-relaxed mb-6 flex-grow font-medium line-clamp-2">
//                     {t(`${key}.desc`)}
//                   </p>

//                   <div className="flex items-center gap-2 text-blue-600 font-bold text-[12px] md:text-sm">
//                     <span className="relative overflow-hidden">
//                       {t('resources.readMore')}
//                       <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-200 transform translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
//                     </span>
//                     <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
//                   </div>
//                 </motion.button>
//               );
//             })}
//           </motion.div>
//         </div>
//       </section>

//       {/* REFINED MODAL: Mobile Bottom Sheet / Laptop Center Modal */}
//       <AnimatePresence>
//         {modalOpen && (
//           <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={closeModal}>
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
//             />
            
//             <motion.div
//               initial={{ opacity: 0, y: 100 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: 100 }}
//               transition={{ type: 'spring', damping: 25, stiffness: 300 }}
//               className="relative max-w-xl w-full bg-white rounded-t-[1rem] sm:rounded-[1rem] shadow-2xl overflow-hidden"
//               onClick={(e) => e.stopPropagation()}
//             >
//               {/* Refined Close Button */}
//               <button
//                 onClick={closeModal}
//                 className="absolute top-5 right-5 z-20 p-2 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-all"
//               >
//                 <X className="w-5 h-5" />
//               </button>

//               <div className="p-6 sm:p-10">
//                 <div className="flex items-center gap-4 mb-8">
//                   <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
//                     <modalOpen.Icon className="w-6 h-6 text-blue-600" />
//                   </div>
//                   <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
//                     {t(`resources.${modalOpen.key}.title`)}
//                   </h2>
//                 </div>

//                 <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
//                   {modalOpen.details.map((item, i) => (
//                     <div key={i} className={`p-4 rounded-xl border transition-all ${
//                       item.type === 'stat' ? 'bg-blue-50/50 border-blue-100' : 
//                       item.type === 'promo' ? 'bg-emerald-50/50 border-emerald-100' :
//                       'bg-slate-50/50 border-slate-100'
//                     }`}>
//                       <div className="flex gap-4">
//                         {item.type === 'step' && <CheckCircle className="w-5 h-5 text-blue-500 shrink-0" />}
//                         <p className={`text-[13px] md:text-sm leading-relaxed ${
//                           item.type === 'tip' ? 'italic text-slate-500' : 
//                           item.type === 'stat' ? 'font-bold text-blue-700' : 
//                           'text-slate-700 font-medium'
//                         }`}>
//                           {item.text}
//                         </p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>

//                 <div className="mt-8">
//                   <button
//                     onClick={closeModal}
//                     className="w-full sm:w-auto px-10 py-2 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
//                   >
//                     {t('resources.gotIt')}
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }









import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  TrendingUp,
  Share2,
  FileText,
  LayoutDashboard,
  Gift,
  X,
  CheckCircle,
  ArrowRight,
  Lightbulb,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const resources = [
  {
    key: 'howPointsWork',
    Icon: BookOpen,
    color: 'emerald',
    badgeClass: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70',
    hoverAccent: 'hover:border-emerald-300/80',
  },
  {
    key: 'businessBenefits',
    Icon: TrendingUp,
    color: 'blue',
    badgeClass: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200/70',
    hoverAccent: 'hover:border-blue-300/80',
  },
  {
    key: 'referralGuide',
    Icon: Share2,
    color: 'indigo',
    badgeClass: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200/70',
    hoverAccent: 'hover:border-indigo-300/80',
  },
  {
    key: 'redemptionRules',
    Icon: FileText,
    color: 'orange',
    badgeClass: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/70',
    hoverAccent: 'hover:border-amber-300/80',
  },
  {
    key: 'dashboardFeatures',
    Icon: LayoutDashboard,
    color: 'rose',
    badgeClass: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/70',
    hoverAccent: 'hover:border-rose-300/80',
  },
  {
    key: 'promotions',
    Icon: Gift,
    color: 'green',
    badgeClass: 'bg-teal-50 text-teal-700 ring-1 ring-teal-200/70',
    hoverAccent: 'hover:border-teal-300/80',
  },
];

const detailTypeConfig = {
  step: {
    wrapper: 'bg-slate-50/80 border-slate-200/80',
    text: 'text-slate-700 font-medium',
    Icon: CheckCircle,
    iconClass: 'text-emerald-600',
  },
  stat: {
    wrapper: 'bg-blue-50/60 border-blue-200/70',
    text: 'text-blue-900 font-semibold',
    Icon: TrendingUp,
    iconClass: 'text-blue-600',
  },
  tip: {
    wrapper: 'bg-amber-50/50 border-amber-200/70',
    text: 'text-slate-700',
    Icon: Lightbulb,
    iconClass: 'text-amber-600',
  },
  rule: {
    wrapper: 'bg-slate-50/80 border-slate-200/80',
    text: 'text-slate-700 font-medium',
    Icon: ShieldCheck,
    iconClass: 'text-indigo-600',
  },
  feature: {
    wrapper: 'bg-indigo-50/40 border-indigo-200/70',
    text: 'text-slate-800 font-medium',
    Icon: Sparkles,
    iconClass: 'text-indigo-600',
  },
  promo: {
    wrapper: 'bg-emerald-50/60 border-emerald-200/70',
    text: 'text-emerald-950 font-medium',
    Icon: Gift,
    iconClass: 'text-emerald-600',
  },
};

export default function Resources() {
  const { t } = useTranslation();
  const [modalOpen, setModalOpen] = useState(null);

  const openModal = (resource) => setModalOpen(resource);
  const closeModal = () => setModalOpen(null);

  const getDetails = (key) => {
    const data = t(`resources.${key}`, { returnObjects: true }) || {};
    const result = [];
    ['steps', 'stats', 'tips', 'rules', 'features', 'promos'].forEach((type) => {
      const singularType = type.slice(0, -1);
      (data[type] || []).forEach((text) => result.push({ type: singularType, text }));
    });
    return result;
  };

  useEffect(() => {
    if (!modalOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  const ActiveIcon = modalOpen?.Icon;

  return (
    <>
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/60 text-slate-900">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/70 text-xs font-semibold tracking-wide mb-4">
              <BookOpen className="w-3 h-3 text-blue-600" />
              <span>{t('resources.title')}</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mb-3">
              {t('resources.title')}
            </h2>

            <p className="text-sm text-slate-600 leading-relaxed">
              {t('resources.subtitle')}
            </p>
          </motion.div>

          {/* Resources Grid */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {resources.map((resource, idx) => {
              const Icon = resource.Icon;
              const translationPrefix = `resources.${resource.key}`;
              const details = getDetails(resource.key);

              return (
                <motion.article
                  key={resource.key}
                  variants={item}
                  className={`group bg-white rounded-md border border-slate-200/80 ${resource.hoverAccent} p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div
                        className={`w-11 h-11 rounded flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${resource.badgeClass}`}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.85} />
                      </div>

                      <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600 tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="text-sm font-semibold text-slate-900 tracking-tight mb-2 group-hover:text-blue-700 transition-colors">
                      {t(`${translationPrefix}.title`)}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed mb-6 line-clamp-2">
                      {t(`${translationPrefix}.desc`)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => openModal({ ...resource, details })}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer group/btn"
                    >
                      <span>{t('resources.readMore')}</span>
                      <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                    </button>

                    {details.length > 0 && (
                      <span className="text-xs font-medium text-slate-400 tabular-nums">
                        {details.length}
                      </span>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Resource Guide Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resource-modal-title"
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-2xs"
            />

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-full max-w-xl rounded-t-xl sm:rounded-lg bg-white border border-slate-200 shadow-xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="px-6 pt-6 pb-5 sm:px-7 sm:pt-7 border-b border-slate-100 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  {ActiveIcon && (
                    <div
                      className={`w-8 h-8 rounded flex items-center justify-center shrink-0 mt-0.5 ${modalOpen.badgeClass}`}
                    >
                      <ActiveIcon className="w-4 h-4" strokeWidth={1.85} />
                    </div>
                  )}
                  <div>
                    <h2
                      id="resource-modal-title"
                      className="text-sm font-bold tracking-tight text-slate-900"
                    >
                      {t(`resources.${modalOpen.key}.title`)}
                    </h2>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {t(`resources.${modalOpen.key}.desc`)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label={t('resources.gotIt')}
                  className="inline-flex items-center justify-center w-7 h-7 rounded bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200/80 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="px-6 py-5 sm:px-7">
                {modalOpen.details.length > 0 ? (
                  <div className="space-y-3 max-h-[52vh] overflow-y-auto pr-1">
                    {modalOpen.details.map((entry, i) => {
                      const config =
                        detailTypeConfig[entry.type] || detailTypeConfig.step;
                      const EntryIcon = config.Icon;

                      return (
                        <div
                          key={i}
                          className={`p-3 rounded-md border transition-colors ${config.wrapper}`}
                        >
                          <div className="flex items-start gap-3">
                            <EntryIcon
                              className={`w-3 h-3 mt-0.5 shrink-0 ${config.iconClass}`}
                            />
                            <p
                              className={`text-xs leading-relaxed ${config.text}`}
                            >
                              {entry.text}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-xs text-slate-600 leading-relaxed py-2">
                    {t(`resources.${modalOpen.key}.desc`)}
                  </p>
                )}

                <div className="flex items-center justify-end pt-5 mt-5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2.5 sm:py-2 rounded-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                  >
                    {t('resources.gotIt')}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}