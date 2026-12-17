// import React, { useEffect, useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import {
//   faArrowLeft,
//   faGift,
//   faUsers,
//   faTicketAlt,
//   faExternalLinkAlt,
//   faMapMarkerAlt,
//   faPhone
// } from '@fortawesome/free-solid-svg-icons';
// import { API_BASE_URL } from '../../apiConfig';
// import { fetchWithAuth } from "../../auth/fetchWithAuth";
// import { useTranslation } from 'react-i18next';

// const ShopDetails = () => {
//   const { t } = useTranslation();
//   const { state } = useLocation();
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();
//   const shop = state?.shop;

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   useEffect(() => {
//     if (shop?.shopId) {
//       fetchWithAuth(`${API_BASE_URL}/api/user/apps/${shop.shopId}`)
//         .then(res => res.json())
//         .then(data => {
//           setApplications(data);
//           setLoading(false);
//         })
//         .catch(err => {
//           console.error(err);
//           setLoading(false);
//         });
//     }
//   }, [shop]);

//   const appConfig = {
//     Loyalty: {
//       icon: faGift,
//       color: 'bg-orange-500',
//       description: t('shopDetails.appDescriptions.loyalty'),
//       url: 'https://loyalty.ifaceh.com'
//     },
//     Referral: {
//       icon: faUsers,
//       color: 'bg-blue-600',
//       description: t('shopDetails.appDescriptions.referral'),
//       url: 'https://referral-coupon.ifaceh.com'
//     },
//     Coupons: {
//       icon: faTicketAlt,
//       color: 'bg-emerald-500',
//       description: t('shopDetails.appDescriptions.coupons'),
//       url: 'https://referral-coupon.ifaceh.com'
//     }
//   };

//   if (!shop) {
//     return (
//       <div className="h-screen flex flex-col items-center justify-center p-6 text-center">
//         <h2 className="text-xl font-bold text-slate-800">
//           {t('shopDetails.notFound.title')}
//         </h2>
//         <button
//           onClick={() => navigate(-1)}
//           className="mt-4 text-indigo-600 font-bold underline"
//         >
//           {t('shopDetails.notFound.back')}
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] pb-12">
      
//       {/* Header */}
//       <header className="bg-white border-b border-slate-200">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
          
//           <button
//             onClick={() => navigate(-1)}
//             className="group mb-6 flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-all font-semibold text-sm"
//           >
//             <FontAwesomeIcon icon={faArrowLeft} className="group-hover:-translate-x-1 transition-transform" />
//             {t('shopDetails.header.back')}
//           </button>

//           <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 text-center md:text-left">
            
//             {/* Logo */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.8 }}
//               animate={{ opacity: 1, scale: 1 }}
//               className="w-24 h-24 rounded-xl bg-indigo-600 flex items-center justify-center text-white text-3xl md:text-5xl font-bold shadow-2xl shadow-indigo-100 overflow-hidden border-4 border-white"
//             >
//               {shop.logoUrl ? (
//                 <img
//                   src={`${API_BASE_URL}${shop.logoUrl}`}
//                   alt={shop.shopName}
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 shop.shopName.charAt(0)
//               )}
//             </motion.div>

//             {/* Info */}
//             <div className="flex-1">
//               <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-3">
//                 {shop.shopName}
//               </h1>

//               <div className="flex flex-wrap justify-center md:justify-start gap-y-2 gap-x-4 text-slate-500 text-sm md:text-base font-medium">
//                 <div className="flex items-center gap-2">
//                   <FontAwesomeIcon icon={faMapMarkerAlt} className="text-indigo-400" />
//                   <span>{shop.city}, {shop.country}</span>
//                 </div>

//                 <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-300 self-center" />

//                 <div className="flex items-center gap-2">
//                   <FontAwesomeIcon icon={faPhone} className="text-indigo-400" />
//                   <span>{shop.shopPhone}</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Main */}
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
//         <div className="bg-white rounded-xl md:rounded-[1rem] p-5 md:p-10 shadow-xl border border-slate-100">

//           {/* Title */}
//           <div className="mb-8 border-b border-slate-50 pb-6">
//             <h2 className="text-xl md:text-2xl font-bold text-slate-900">
//               {t('shopDetails.applications.title')}
//             </h2>
//             <p className="text-slate-500 mt-1 text-sm md:text-base italic">
//               {t('shopDetails.applications.subtitle')}
//             </p>
//           </div>

//           {/* Apps */}
//           {loading ? (
//             <p className="text-center text-slate-500">
//               {t('shopDetails.applications.loading')}
//             </p>
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
//               {applications.map((app, index) => {
//                 const config = appConfig[app.name];
//                 if (!config) return null;

//                 return (
//                   <motion.div
//                     key={app.id}
//                     initial={{ opacity: 0, y: 15 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     transition={{ delay: index * 0.1 }}
//                     className="group flex flex-col bg-slate-50 hover:bg-white rounded-xl p-6 transition-all hover:shadow-xl"
//                   >
//                     <div className="flex items-center gap-4 mb-4 md:flex-col md:items-start">
//                       <div className={`${config.color} w-10 h-10 rounded-lg flex items-center justify-center text-white`}>
//                         <FontAwesomeIcon icon={config.icon} />
//                       </div>

//                       <h3 className="text-lg font-bold text-slate-900">
//                         {app.name}
//                       </h3>

//                       <p className="text-emerald-600 text-sm font-medium">
//                         {t('shopDetails.applications.active')}
//                       </p>
//                     </div>

//                     <p className="text-slate-600 text-sm mb-6 flex-grow">
//                       {config.description}
//                     </p>

//                     <button
//                       onClick={() => window.open(config.url, '_blank')}
//                       className="w-full py-2 px-4 bg-white border text-slate-700 font-bold rounded-full flex items-center justify-center gap-2 hover:bg-slate-900 hover:text-white"
//                     >
//                       {t('shopDetails.applications.launch')}
//                       <FontAwesomeIcon icon={faExternalLinkAlt} className="text-[10px]" />
//                     </button>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           )}

//           {/* Footer */}
//           {applications.length > 0 && (
//             <div className="mt-12 pt-8 border-t border-slate-100">
//               <h3 className="text-lg font-semibold text-slate-900 mb-3">
//                 {t('shopDetails.footer.title')}
//               </h3>
//               <p className="text-slate-600 leading-relaxed">
//                 {t('shopDetails.footer.description', {
//                   shopName: shop.shopName
//                 })}
//               </p>
//             </div>
//           )}

//         </div>
//       </main>
//     </div>
//   );
// };

// export default ShopDetails;








import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowLeft,
  faGift,
  faUsers,
  faTicketAlt,
  faExternalLinkAlt,
  faMapMarkerAlt,
  faPhone,
  faStore,
  faCircleCheck,
} from '@fortawesome/free-solid-svg-icons';
import { API_BASE_URL } from '../../apiConfig';
import { fetchWithAuth } from '../../auth/fetchWithAuth';
import { useTranslation } from 'react-i18next';

const ShopDetails = () => {
  const { t } = useTranslation();
  const { state } = useLocation();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const shop = state?.shop;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (shop?.shopId) {
      fetchWithAuth(`${API_BASE_URL}/api/user/apps/${shop.shopId}`)
        .then((res) => res.json())
        .then((data) => {
          setApplications(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [shop]);

  const appConfig = {
    Loyalty: {
      icon: faGift,
      iconClasses: 'bg-amber-50 text-amber-600 ring-1 ring-inset ring-amber-600/15',
      description: t('shopDetails.appDescriptions.loyalty'),
      url: 'https://loyalty.ifaceh.com',
    },
    Referral: {
      icon: faUsers,
      iconClasses: 'bg-indigo-50 text-indigo-600 ring-1 ring-inset ring-indigo-600/15',
      description: t('shopDetails.appDescriptions.referral'),
      url: 'https://referral-coupon.ifaceh.com',
    },
    Coupons: {
      icon: faTicketAlt,
      iconClasses: 'bg-emerald-50 text-emerald-600 ring-1 ring-inset ring-emerald-600/15',
      description: t('shopDetails.appDescriptions.coupons'),
      url: 'https://referral-coupon.ifaceh.com',
    },
  };

  if (!shop) {
    return (
      <div className="min-h-[80vh] bg-slate-50/80 flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200/90 p-8 text-center shadow-card">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <FontAwesomeIcon icon={faStore} className="text-lg" aria-hidden="true" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">
            {t('shopDetails.notFound.title')}
          </h2>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-sm font-semibold text-white shadow-2xs transition-colors cursor-pointer"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="text-xs" aria-hidden="true" />
            <span>{t('shopDetails.notFound.back')}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/80 text-slate-900 font-sans antialiased pb-12">
      {/* Merchant Header Banner */}
      <header className="bg-white border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="mb-6">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300 transition-all cursor-pointer"
            >
              <FontAwesomeIcon
                icon={faArrowLeft}
                className="text-xs text-slate-400 group-hover:text-slate-700 group-hover:-translate-x-0.5 transition-all"
                aria-hidden="true"
              />
              <span>{t('shopDetails.header.back')}</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6 text-center sm:text-left">
            {/* Merchant Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-2xl sm:text-3xl font-bold shadow-card overflow-hidden ring-1 ring-inset ring-black/10 shrink-0"
            >
              {shop.logoUrl ? (
                <img
                  src={`${API_BASE_URL}${shop.logoUrl}`}
                  alt={shop.shopName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{shop.shopName?.charAt(0)?.toUpperCase() || '?'}</span>
              )}
            </motion.div>

            {/* Merchant Title & Metadata */}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 mb-2">
                <h1 className="text-xl font-bold tracking-tight text-slate-900 truncate">
                  {shop.shopName}
                </h1>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                  <FontAwesomeIcon icon={faCircleCheck} className="text-[11px] text-emerald-600" aria-hidden="true" />
                  <span>{t('shopDetails.applications.active')}</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 mt-3">
                <div className="inline-flex items-center gap-2 rounded bg-slate-50 border border-slate-200/80 px-3 py-1.5 text-xs font-medium text-slate-600">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="text-indigo-600 text-xs" aria-hidden="true" />
                  <span className="capitalize">
                    {shop.city}
                    {shop.country ? `, ${shop.country}` : ''}
                  </span>
                </div>

                {shop.shopPhone && (
                  <div className="inline-flex items-center gap-2 rounded bg-slate-50 border border-slate-200/80 px-3 py-1.5 text-xs font-medium text-slate-600">
                    <FontAwesomeIcon icon={faPhone} className="text-indigo-600 text-xs" aria-hidden="true" />
                    <span>{shop.shopPhone}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-6">
        {/* Applications Card Container */}
        <section
          aria-label={t('shopDetails.applications.title')}
          className="rounded-lg bg-white border border-slate-200/90 p-5 sm:p-8 shadow-card"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                {t('shopDetails.applications.title')}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {t('shopDetails.applications.subtitle')}
              </p>
            </div>

            {!loading && (
              <span className="inline-flex items-center self-start sm:self-auto rounded-full bg-indigo-50 border border-indigo-200/75 px-3 py-1 text-xs font-semibold text-indigo-800">
                {applications.length} {applications.length === 1 ? 'Program' : 'Programs'}
              </span>
            )}
          </div>

          {loading ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              aria-busy="true"
              aria-label={t('shopDetails.applications.loading')}
            >
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-6 flex flex-col justify-between h-56 animate-pulse"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-10 w-10 rounded-lg bg-slate-200/80" />
                      <div className="h-5 w-16 rounded-full bg-slate-200/70" />
                    </div>
                    <div className="h-5 w-28 rounded bg-slate-200/80 mb-2.5" />
                    <div className="h-3.5 w-full rounded bg-slate-100 mb-1.5" />
                    <div className="h-3.5 w-4/5 rounded bg-slate-100" />
                  </div>
                  <div className="h-9 w-full rounded-lg bg-slate-200/70 mt-4" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {applications.map((app, index) => {
                const config = appConfig[app.name];
                if (!config) return null;

                return (
                  <motion.div
                    key={app.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06, duration: 0.2 }}
                    className="group flex flex-col rounded-lg bg-slate-50/60 hover:bg-white border border-slate-200/85 hover:border-slate-300 p-5 sm:p-6 shadow-2xs hover:shadow-card-hover transition-all duration-200"
                  >
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div
                        className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${config.iconClasses}`}
                      >
                        <FontAwesomeIcon icon={config.icon} className="text-base" aria-hidden="true" />
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                        <span>{t('shopDetails.applications.active')}</span>
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 tracking-tight mb-2">
                      {app.name}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed mb-6 flex-grow">
                      {config.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => window.open(config.url, '_blank')}
                      className="w-full py-2.5 px-4 bg-white group-hover:bg-indigo-600 border border-slate-200 group-hover:border-indigo-600 text-slate-700 group-hover:text-white text-xs font-semibold rounded-full shadow-2xs transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>{t('shopDetails.applications.launch')}</span>
                      <FontAwesomeIcon
                        icon={faExternalLinkAlt}
                        className="text-[11px] opacity-75 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Program Overview Footer */}
          {applications.length > 0 && (
            <div className="mt-8 pt-6 border-t border-slate-100">
              <div className="rounded-lg bg-slate-50/90 border border-slate-200/75 p-4 sm:p-5">
                <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                  {t('shopDetails.footer.title')}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t('shopDetails.footer.description', {
                    shopName: shop.shopName,
                  })}
                </p>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default ShopDetails;