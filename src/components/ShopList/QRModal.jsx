// import React from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import {
//   faXmark,
//   faQrcode,
//   faDownload,
//   faCircleCheck,
// } from '@fortawesome/free-solid-svg-icons';
// import { useTranslation } from 'react-i18next';

// export default function QRModal({ shop, qrData, isOpen, onClose }) {
//   const { t } = useTranslation();

//   if (!isOpen || !shop || !qrData) return null;

//   const handleDownload = () => {
//     const link = document.createElement('a');
//     link.href = qrData.qrCode;
//     link.download = `${shop.shopName}_QRCode.png`;
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   return (
//     <AnimatePresence>
//       {/* Overlay Backdrop */}
//       <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 sm:p-6">
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           className="absolute inset-0"
//           onClick={onClose}
//         />

//         {/* Modal Container */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95, y: 20 }}
//           animate={{ opacity: 1, scale: 1, y: 0 }}
//           exit={{ opacity: 0, scale: 0.95, y: 20 }}
//           transition={{ type: 'spring', damping: 25, stiffness: 300 }}
//           className="bg-white w-full max-w-md max-h-[90vh] rounded-xl shadow-2xl overflow-hidden relative border border-slate-200 z-10 flex flex-col"
//         >
//           {/* Header - Stays Fixed at Top */}
//           <div className="px-6 pt-6 pb-4 flex justify-between items-start bg-white shrink-0">
//             <div className="space-y-1">
//               <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
//                 {t('qrModal.title')}
//               </h2>
//               <div className="flex items-center gap-1.5">
//                 <span className="text-sm text-slate-500 font-medium truncate max-w-[200px]">
//                     {shop.shopName}
//                 </span>
//                 <FontAwesomeIcon icon={faCircleCheck} className="text-indigo-500 text-[10px]" />
//               </div>
//             </div>
//             <button
//               onClick={onClose}
//               className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all shrink-0"
//             >
//               <FontAwesomeIcon icon={faXmark} className="text-lg" />
//             </button>
//           </div>

//           {/* Scrollable Body Content */}
//           <div className="px-6 pb-6 overflow-y-auto flex-1 space-y-6">
            
//             {/* Primary QR Focus Section */}
//             <div className="flex flex-col items-center pt-4">
//               <div className="bg-white p-5 rounded-3xl ring-1 ring-slate-200 shadow-sm">
//                 <img
//                   src={qrData.qrCode}
//                   alt="QR Code"
//                   className="w-44 h-44 sm:w-52 sm:h-52 object-contain"
//                 />
//               </div>
              
//               <button
//                 onClick={handleDownload}
//                 className="mt-4 flex items-center gap-2 px-4 py-2 text-slate-600 font-semibold text-xs hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
//               >
//                 <FontAwesomeIcon icon={faDownload} />
//                 {t('qrModal.downloadButton')}
//               </button>
//             </div>

//             {/* Account Information */}
//             <div className="space-y-3 pt-4 border-t border-slate-100">
//               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
//                 {t('qrModal.accountDetails')}
//               </span>
              
//               <div className="space-y-2">
//                 <div className="flex justify-between items-center">
//                   <span className="text-xs text-slate-500">{t('qrModal.customerId')}</span>
//                   <span className="text-xs font-mono font-bold text-slate-900 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
//                     {qrData.customerId}
//                   </span>
//                 </div>

//                 <div className="flex justify-between items-center pt-2 border-t border-slate-50">
//                   <span className="text-xs font-medium text-slate-900">{t('qrModal.availablePoints')}</span>
//                   <div className="flex items-baseline gap-1">
//                     <span className="text-xl font-bold text-slate-900 tracking-tighter">
//                       {qrData.availablePoints}
//                     </span>
//                     <span className="text-[10px] font-bold text-slate-400 uppercase">
//                       {t('qrModal.points')}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Professional Tip Section */}
//             <div className="bg-indigo-50/50 rounded-xl p-3 flex gap-3 items-start border border-indigo-100/50">
//               <div className="mt-0.5 text-indigo-500">
//                 <FontAwesomeIcon icon={faQrcode} className="text-sm" />
//               </div>
//               <p className="text-[12px] text-slate-600 leading-relaxed">
//                 {t('qrModal.checkout')}
//               </p>
//             </div>
//           </div>

//           {/* Footer - Stays Fixed at Bottom */}
//           <div className="px-6 py-4 bg-white border-t border-slate-50 shrink-0">
//             <button
//               onClick={onClose}
//               className="w-full py-2 bg-slate-900 text-white rounded-full font-bold text-sm hover:bg-slate-800 transition-all active:scale-[0.99] shadow-lg shadow-slate-200"
//             >
//               {t('qrModal.done')}
//             </button>
//           </div>
//         </motion.div>
//       </div>
//     </AnimatePresence>
//   );
// }






import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faXmark,
  faQrcode,
  faDownload,
  faCircleCheck,
} from '@fortawesome/free-solid-svg-icons';
import { useTranslation } from 'react-i18next';

export default function QRModal({ shop, qrData, isOpen, onClose }) {
  const { t } = useTranslation();

  if (!isOpen || !shop || !qrData) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = qrData.qrCode;
    link.download = `${shop.shopName}_QRCode.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      {/* Overlay Backdrop */}
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 backdrop-blur-xs p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0"
          onClick={onClose}
        />

        {/* Modal Container */}
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t('qrModal.title')}
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 14 }}
          transition={{ type: 'spring', damping: 26, stiffness: 320 }}
          className="bg-white w-full max-w-md max-h-[90vh] rounded-lg shadow-2xl overflow-hidden relative border border-slate-200/90 z-10 flex flex-col"
        >
          {/* Header */}
          <div className="px-6 pt-5 pb-4 flex justify-between items-start gap-3 bg-white border-b border-slate-100 shrink-0">
            <div className="min-w-0 space-y-1">
              <h2 className="text-lg font-bold text-slate-900 tracking-tight truncate">
                {t('qrModal.title')}
              </h2>
              <div className="flex items-center gap-1.5 text-slate-500">
                <span className="text-sm font-medium truncate">
                  {shop.shopName}
                </span>
                <FontAwesomeIcon
                  icon={faCircleCheck}
                  className="text-blue-600 text-xs shrink-0"
                  aria-hidden="true"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-8 h-8 rounded flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30 transition-colors shrink-0 cursor-pointer"
            >
              <FontAwesomeIcon icon={faXmark} className="text-base" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="px-6 py-5 overflow-y-auto flex-1 space-y-5 bg-slate-50/40">
            {/* Primary QR Display Card */}
            <div className="rounded-lg bg-white border border-slate-200/85 p-5 shadow-card flex flex-col items-center">
              <div className="bg-white p-3.5 rounded-xl border border-slate-200/90 shadow-2xs">
                <img
                  src={qrData.qrCode}
                  alt="QR Code"
                  className="w-44 h-44 sm:w-48 sm:h-48 object-contain"
                />
              </div>

              <button
                type="button"
                onClick={handleDownload}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-white hover:bg-blue-50/70 hover:border-blue-200 text-slate-700 hover:text-blue-700 font-semibold text-xs transition-all cursor-pointer"
              >
                <FontAwesomeIcon icon={faDownload} className="text-xs" aria-hidden="true" />
                <span>{t('qrModal.downloadButton')}</span>
              </button>
            </div>

            {/* Account & Points Summary */}
            <div className="rounded-lg bg-white border border-slate-200/85 p-4 shadow-card space-y-3">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                {t('qrModal.accountDetails')}
              </span>

              <div className="flex items-center justify-between gap-3 py-1">
                <span className="text-xs font-medium text-slate-500">
                  {t('qrModal.customerId')}
                </span>
                <span className="text-xs font-mono font-semibold text-slate-800 bg-slate-100/90 px-2.5 py-1 rounded-md border border-slate-200/70">
                  {qrData.customerId}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                <span className="text-xs font-semibold text-slate-700">
                  {t('qrModal.availablePoints')}
                </span>
                <div className="flex items-baseline gap-1.5 tabular-nums">
                  <span className="text-xl font-bold text-blue-700 tracking-tight">
                    {qrData.availablePoints}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                    {t('qrModal.points')}
                  </span>
                </div>
              </div>
            </div>

            {/* Checkout Guidance Note */}
            <div className="bg-blue-50/75 rounded-lg p-3.5 flex gap-3 items-start border border-blue-200/70">
              <div className="mt-0.5 text-blue-600 shrink-0">
                <FontAwesomeIcon icon={faQrcode} className="text-sm" aria-hidden="true" />
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('qrModal.checkout')}
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-white border-t border-slate-200/80 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-full font-semibold text-xs shadow-2xs transition-colors cursor-pointer"
            >
              {t('qrModal.done')}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}