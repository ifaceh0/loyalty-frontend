// //translated version below
// import React, { useState, useEffect } from "react";
// import { Phone, Mail, Search, Send, MailPlus,Store, CheckCircle2, AlertCircle, QrCode, X } from "lucide-react";
// import { motion, AnimatePresence } from 'framer-motion';
// import QrScanner from "./QrScanner";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import {
//   faCheckCircle,
//   faExclamationCircle,
//   faExclamationTriangle,
//   faXmark,
//   faArrowRotateLeft,
//   faDollarSign,
//   faMoneyBillWave,
//   faUser,
//   faCoins,
//   faIdCard,
// } from "@fortawesome/free-solid-svg-icons";
// import { useTranslation } from "react-i18next";
// import { API_BASE_URL } from '../../apiConfig';
// import { getCurrencySymbol } from "../../utils/currency";
// import { fetchWithAuth } from "../../auth/fetchWithAuth";

// const PRIMARY_COLOR = "blue-600";
// const ACCENT_COLOR = "cyan-500";
// const SUCCESS_COLOR = "green-600";
// const ERROR_COLOR = "red-600";
// const INFO_COLOR = "blue-500";

// const CustomerLookup = () => {
//   const { t } = useTranslation();

//   const [phone, setPhone] = useState("");
//   const [email, setEmail] = useState("");
//   const [inviteEmail, setInviteEmail] = useState("");
//   const [sendingInvite, setSendingInvite] = useState(false);
//   const [showScanner, setShowScanner] = useState(false);
//   const [showNotFound, setShowNotFound] = useState(false);
//   const [shopId, setShopId] = useState(null);
//   const [shopName, setShopName] = useState("");
//   const [loading, setLoading] = useState({ phone: false, email: false });

//   const [foundCustomer, setFoundCustomer] = useState(null);       
//   const [scannedData, setScannedData] = useState(null);             
//   const [purchaseAmount, setPurchaseAmount] = useState("");
//   const [error, setError] = useState(null);
//   const [guidance, setGuidance] = useState("");
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isConfirming, setIsConfirming] = useState(false);
//   const [successAnimation, setSuccessAnimation] = useState(false);
//   const [associated, setAssociated] = useState(true);
//   const [showErrorPopup, setShowErrorPopup] = useState(false);
//   const [showSuccessPopup, setShowSuccessPopup] = useState(false);
//   const [successTitle, setSuccessTitle] = useState(t("customerLookup.success.processedTitle"));
//   const [successMessage, setSuccessMessage] = useState("");
//   const [successIconColor, setSuccessIconColor] = useState(INFO_COLOR);
//   const [eligibleReward, setEligibleReward] = useState(0);
//   const [showClaimIntentPopup, setShowClaimIntentPopup] = useState(false);
//   const [minRewardAmount, setMinRewardAmount] = useState(0);
//   const [intentToClaim, setIntentToClaim] = useState(false);
//   const [showPreviewPopup, setShowPreviewPopup] = useState(false);
//   const [previewData, setPreviewData] = useState(null);
//   const [isCheckingEligibility, setIsCheckingEligibility] = useState(false);
//   const [showConfirmClaimPopup, setShowConfirmClaimPopup] = useState(false);
//   const [allowedApps, setAllowedApps] = useState([]);
//   const country = localStorage.getItem("country");
//   const currencySymbol = getCurrencySymbol(country);

//   useEffect(() => {
//     const id = localStorage.getItem("id");
//     const name = localStorage.getItem("name");
//     if (id) setShopId(Number(id));
//     if (name) setShopName(name);
//     try {
//       const stored = localStorage.getItem("allowedApplications");
//       if (stored) {
//         const parsed = JSON.parse(stored);
//         if (Array.isArray(parsed)) {
//           setAllowedApps(parsed.map((a) => String(a).toLowerCase().trim()));
//         }
//       }
//     } catch (_) {
//       // ignore bad JSON
//     }
//   }, []);

//   const playBeep = () => {
//     const ctx = new AudioContext();
//     const osc = ctx.createOscillator();
//     osc.type = "sine";
//     osc.frequency.setValueAtTime(1000, ctx.currentTime);
//     osc.connect(ctx.destination);
//     osc.start();
//     osc.stop(ctx.currentTime + 0.2);
//   };
//   const playErrorSound = () => {
//     const ctx = new AudioContext();
//     const osc = ctx.createOscillator();
//     osc.type = "sawtooth";
//     osc.frequency.setValueAtTime(400, ctx.currentTime);
//     osc.connect(ctx.destination);
//     osc.start();
//     osc.stop(ctx.currentTime + 0.4);
//   };

//   const handleSearch = async (type) => {
//     let value = type === "phone" ? phone.trim() : email.trim();

//     if (type === "phone") {
//       const digitsOnly = value.replace(/\D/g, "");
//       if (digitsOnly.length !== 10) {
//         alert(t("customerLookup.alerts.phone10Digits"));
//         return;
//       }
//       value = digitsOnly;
//     } else {
//       if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
//         alert(t("customerLookup.alerts.validEmail"));
//         return;
//       }
//     }

//     if (!shopId) {
//       alert(t("customerLookup.alerts.shopIdMissing"));
//       return;
//     }

//     setLoading((prev) => ({ ...prev, [type]: true }));
//     setError(null);

//     try {
//       const query = type === "phone" ? `phone=${value}` : `email=${encodeURIComponent(value)}`;
//       const endpoint = type === "phone" ? "search_by_phone" : "search_by_email";

//       console.log("Searching with:", { type, query, shopId }); 

//       const res = await fetchWithAuth(
//         `${API_BASE_URL}/api/shop/${endpoint}?shopId=${shopId}&${query}`, {
//           credentials: "include",
//         });

//       if (!res.ok) {
//         const text = await res.text();
//         throw new Error(text || t("customerLookup.alerts.notFound"));
//       }

//       const user = await res.json();
//       console.log("Backend response:", user);

//       const parsed = {
//         userId: user.userId,
//         userName: `${user.firstName || ""} ${user.lastName || ""}`.trim(),
//         phone: user.phone,
//         email: user.email,
//         shopId: user.profile?.shopId ?? shopId,
//         shopName: shopName,
//         availableBalance: user.profile?.availablePoints ?? 0,
//         associated: true,
//       };

//       setFoundCustomer(parsed);
//       await handleAfterLookup(parsed);
//     } catch (e) {
//       console.error("Search failed:", e);
//       setShowNotFound(true);
//     } finally {
//       setLoading((prev) => ({ ...prev, [type]: false }));
//       if (type === "phone") setPhone("");
//       else setEmail("");
//     }
//   };

//   const handleSendInvite = async () => {
//     const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail.trim());
//     if (!isValid) return alert(t("customerLookup.alerts.validEmail"));
//     if (!shopId || !shopName) return alert(t("customerLookup.alerts.shopDetailsMissing"));

//     setSendingInvite(true);
//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/dashboard/invite`, {
//         credentials: "include",
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email: inviteEmail, shopId, shopName }),
//       });
//       if (!res.ok) throw new Error("Failed");
//       alert(t("customerLookup.alerts.inviteSuccess"));
//       setInviteEmail("");
//     } catch {
//       alert(t("customerLookup.alerts.inviteFailed"));
//     } finally {
//       setSendingInvite(false);
//     }
//   };

//   const handleAfterLookup = async (parsed) => {
//     playBeep();
//     navigator.vibrate?.(200);
//     setError(null);

//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/qrcode/decode`, {
//         credentials: "include",
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(parsed),
//       });
//       if (!res.ok) {
//         const err = await res.json();
//         throw new Error(err.message || t("customerLookup.alerts.verificationFailed"));
//       }
//       const verified = await res.json();
//       const full = { ...parsed, ...verified };
//       setScannedData(full);
//       setAssociated(verified.associated ?? true);
//       setGuidance(t("customerLookup.guidance.enterAmount"));

//       // eligibility
//       setIsCheckingEligibility(true);
//       await checkRewardEligibility(full.userId, parsed.shopId);
//       setIsCheckingEligibility(false);
//     } catch (e) {
//       setError(t("customerLookup.alerts.verificationFailed"));
//       setShowErrorPopup(true);
//       playErrorSound();
//     }
//   };

//   const checkRewardEligibility = async (userId, shopId) => {
//     try {
//       const url = `${API_BASE_URL}/api/qrcode/check-eligible?userId=${userId}&shopId=${shopId}`;
//       const res = await fetchWithAuth(url, {
//         credentials: "include",
//       });
//       if (!res.ok) throw new Error("Eligibility check failed");
//       const data = await res.json();
//       setEligibleReward(data.eligibleAmount || 0);
//       setMinRewardAmount(data.minRewardAmount || 0);
//       if (data.eligibleAmount > 0) setShowClaimIntentPopup(true);
//     } catch (e) {
//       console.error(e);
//       setError(e.message);
//       setShowErrorPopup(true);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);
//     const amt = parseFloat(purchaseAmount);
//     if (isNaN(amt) || amt <= 0) {
//       setError(t("customerLookup.validation.amountPositive", { currency : currencySymbol }));
//       setShowErrorPopup(true);
//       return;
//     }
//     if (intentToClaim && amt < minRewardAmount) {
//       setError(t("customerLookup.validation.minAmountRequired", { currency: currencySymbol, amount: minRewardAmount.toFixed(2) }));
//       setShowErrorPopup(true);
//       return;
//     }

//     setIsSubmitting(true);
//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/qrcode/add-points`, {
//         credentials: "include",
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           userId: scannedData.userId,
//           shopId: scannedData.shopId,
//           dollarAmount: Math.round(amt),
//           intentToClaim,
//         }),
//       });
//       if (!res.ok) throw new Error((await res.text()) || "Failed");
//       const preview = await res.json();
//       setPreviewData(preview);
//       setSuccessAnimation(true);
//       setTimeout(() => setSuccessAnimation(false), 1000);
//       setShowPreviewPopup(true);
//     } catch (e) {
//       setError(e.message || "Failed");
//       setShowErrorPopup(true);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleConfirmProcess = async () => {
//     if (!previewData || !scannedData) return;
//     setIsConfirming(true);

//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/qrcode/process-purchase`, {
//         credentials: "include",
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           userId: scannedData.userId,
//           shopId: scannedData.shopId,
//           dollarAmount: previewData.originalDollarAmount,
//           intentToClaim,
//         }),
//       });
//       if (!res.ok) throw new Error((await res.text()) || "Failed");
//       const result = await res.json();

//       setScannedData((prev) => ({ ...prev, verifiedBalance: result.newBalance }));

//       setSuccessTitle(t("customerLookup.success.processedTitle"));
//       setSuccessMessage(
//         result.claimed
//           ? t("customerLookup.success.claimedMessage", {
//               currency: currencySymbol,
//               claimed: result.claimedAmount.toFixed(2),
//               net: result.adjustedDollarAmount,
//               points: result.adjustedPoints,
//               balance: result.newBalance,
//             })
//           : t("customerLookup.success.normalMessage", {
//               currency: currencySymbol,
//               amount: (result.adjustedDollarAmount || previewData.originalDollarAmount).toFixed(2),
//               points: result.adjustedPoints || result.earnedPoints,
//               balance: result.newBalance,

//               signupBonusText: result.signupBonusAdded > 0 
//                 ? t("customerLookup.success.signupBonusText", { signupBonus: result.signupBonusAdded })
//                 : "",  
//             })
//       );
//       setSuccessIconColor(SUCCESS_COLOR);
//       setShowSuccessPopup(true);
//       setShowPreviewPopup(false);
//       setPreviewData(null);
//       setPurchaseAmount("");
//     } catch (e) {
//       setError(e.message || "Failed");
//       setShowErrorPopup(true);
//     } finally {
//       setIsConfirming(false);        
//     }
//   };

//   const goToOtherApp = async (appName) => {
//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/auth/generate-transfer-token`, {
//         method: "POST",
//         credentials: "include",
//         headers: { "Content-Type": "application/json" },
//       });

//       if (!res.ok) {
//         const err = await res.json().catch(() => ({}));
//         throw new Error(err.error || "Failed to generate transfer token");
//       }

//       const data = await res.json();
//       const baseUrl = import.meta.env.VITE_REFERRAL_FRONTEND_URL;

//       if (!baseUrl) {
//         alert("Referral frontend URL is not configured");
//         return;
//       }

//       window.location.href = `${baseUrl}/sso-login?token=${data.transferToken}&app=${appName}`;
//     } catch (err) {
//       console.error(err);
//       alert(err.message || "Unable to switch application");
//     }
//   };

//   const resetAll = () => {
//     setFoundCustomer(null);
//     setScannedData(null);
//     setPurchaseAmount("");
//     setError(null);
//     setGuidance("");
//     setSuccessAnimation(false);
//     setAssociated(true);
//     setShowErrorPopup(false);
//     setShowSuccessPopup(false);
//     setEligibleReward(0);
//     setShowClaimIntentPopup(false);
//     setIntentToClaim(false);
//     setMinRewardAmount(0);
//     setShowPreviewPopup(false);
//     setPreviewData(null);
//     setIsCheckingEligibility(false);
//     setShowConfirmClaimPopup(false);
//   };

//   const isPopupOpen =
//     showErrorPopup ||
//     showSuccessPopup ||
//     showClaimIntentPopup ||
//     showPreviewPopup ||
//     showConfirmClaimPopup ||
//     isCheckingEligibility;

//   if (showScanner) {
//     return <QrScanner onClose={() => setShowScanner(false)} />;
//   }

//   const hasReferral = allowedApps.includes("referral");
//   const hasCoupon = allowedApps.includes("coupon");

//   if (scannedData) {
//     return (
//       <div className="fixed inset-0 flex items-center justify-center bg-gray-900/90 z-50">
//         <div className="relative w-full max-w-2xl px-6">
          
//           {!isPopupOpen && (
//             <motion.div 
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={{ opacity: 1, scale: 1 }}
//               className="bg-white rounded-[0.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] w-full max-h-[90vh] flex flex-col z-10 overflow-hidden border border-slate-100"
//             >
//               {/* Clean Header */}
//               <nav className="bg-white/80 backdrop-blur-md px-8 py-3 flex justify-between items-center sticky top-0 z-20 border-b border-slate-100 shadow-md">
//                 <div className="flex items-center gap-3">
//                   <div className={`w-2 h-8 rounded-full bg-${PRIMARY_COLOR}`} />
//                   <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
//                     {t("customerLookup.transaction.title")}
//                   </h2>
//                 </div>
//                 <button
//                   onClick={resetAll}
//                   className="group bg-slate-50 text-slate-400 p-2 rounded-full hover:bg-rose-50 hover:text-rose-500 transition-all duration-300"
//                   aria-label={t("customerLookup.buttons.close")}
//                 >
//                   <FontAwesomeIcon icon={faXmark} className="w-5 h-5 transition-transform group-hover:rotate-90" />
//                 </button>
//               </nav>

//               <div className="p-8 overflow-y-auto flex-1">
//                 <div className="max-w-2xl mx-auto space-y-6">
                  
//                   {/* Customer Detail Card */}
//                   <div className="bg-white rounded-[0.5rem] p-6 ring-1 ring-slate-100 shadow-sm border-b-4 border-slate-50">
//                     <div className="flex items-center gap-4 mb-4">
//                       <div className={`w-12 h-12 rounded-xl bg-${PRIMARY_COLOR}/10 flex items-center justify-center`}>
//                         <FontAwesomeIcon icon={faIdCard} className={`text-${PRIMARY_COLOR} text-xl`} />
//                       </div>
//                       <div>
//                         <h3 className="text-xl font-bold text-slate-800 tracking-tight">
//                           {t("customerLookup.transaction.details")}
//                         </h3>
//                         <p className="text-sm text-slate-400">{t("customerLookup.customer.info")}</p>
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//                       {/* Identity Info */}
//                       <div className="space-y-3">
//                         <div className="bg-slate-100 p-3 rounded-xl border border-white">
//                           <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
//                             {t("customerLookup.customer.name")}
//                           </span>
//                           <p className="text-slate-800 font-bold text-lg">
//                             {scannedData.userName || t("customerLookup.na")}
//                           </p>
//                         </div>
                        
//                         <div className="grid grid-cols-2 gap-2">
//                           <div className="text-sm">
//                             <span className="text-slate-400 block text-[10px] uppercase font-bold">{t("qrScanner.customer.shop")}</span>
//                             <span className={`font-bold text-${SUCCESS_COLOR}`}>{scannedData.shopName}</span>
//                           </div>
//                           <div className="text-sm">
//                             <span className="text-slate-400 block text-[10px] uppercase font-bold">{t("qrScanner.customer.phone")}</span>
//                             <span className="text-slate-600 font-semibold">{scannedData.phone || t("qrScanner.na")}</span>
//                           </div>
//                           <div className="text-sm">
//                             <span className="text-slate-400 block text-[10px] uppercase font-bold">{t("qrScanner.customer.email")}</span>
//                             <span className="text-slate-600 font-semibold">{scannedData.email || t("qrScanner.na")}</span>
//                           </div>
//                         </div>
//                       </div>

//                       {/* Points Balance Card */}
//                       <div className={`p-6 rounded-xl border-2 transition-all duration-500 flex flex-col items-center justify-center text-center
//                         ${successAnimation ? `bg-emerald-50 border-emerald-500 scale-105 shadow-lg` : `bg-blue-50/50 border-${ACCENT_COLOR}/20`}
//                       `}>
//                         <FontAwesomeIcon icon={faCoins} className={`text-${ACCENT_COLOR} text-2xl mb-3`} />
//                         <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-1">
//                           {t("customerLookup.points.available")}
//                         </span>
//                         <span className={`text-4xl font-black text-${PRIMARY_COLOR}`}>
//                           {scannedData.verifiedBalance ?? scannedData.availableBalance ?? 0}
//                         </span>
//                         <p className="text-[10px] text-slate-400 mt-2 leading-tight">{t("customerLookup.points.updateNote")}</p>
//                       </div>
//                     </div>

//                     {/* Form Section */}
//                     <form onSubmit={handleSubmit} className="mt-10 pt-8 border-t border-slate-50 space-y-6">
//                       <div className="space-y-2">
//                         <label className="text-sm font-bold text-slate-700 ml-2">
//                           {t("customerLookup.purchase.enterAmount", { currency: currencySymbol })}
//                         </label>
//                         <div className="relative group">
//                           <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xl group-focus-within:text-blue-500 transition-colors">
//                             {currencySymbol}
//                           </span>
//                           <input
//                             type="number"
//                             min="01"
//                             step="1"
//                             placeholder="0"
//                             value={purchaseAmount}
//                             onChange={(e) => {
//                               const v = e.target.value;
//                               if (v === "" || parseFloat(v) <= 0) setPurchaseAmount("");
//                               else setPurchaseAmount(v);
//                             }}
//                             required
//                             className="w-full pl-12 pr-6 py-2 bg-slate-100 shadow-inner border-2 border-transparent rounded-md text-2xl font-black text-slate-800 placeholder-slate-300 focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all duration-300"
//                           />
//                         </div>
//                       </div>

//                       {!associated && (
//                         <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl border border-amber-100/50">
//                           <div className="w-8 h-8 rounded-full bg-amber-200/50 flex items-center justify-center">
//                             <FontAwesomeIcon icon={faUser} className="text-amber-600 text-xs" />
//                           </div>
//                           <p className="text-xs text-amber-800 font-medium italic">
//                             {t("customerLookup.newCustomerNote")}
//                           </p>
//                         </div>
//                       )}

//                       <button
//                         type="submit"
//                         disabled={isSubmitting || !purchaseAmount || parseFloat(purchaseAmount) <= 0}
//                         className={`w-full py-2 bg-slate-900 text-white rounded-full text-lg font-bold shadow-xl transition-all duration-300 active:scale-95 disabled:opacity-30 disabled:grayscale
//                           ${!isSubmitting && 'hover:bg-blue-600 hover:shadow-blue-200'}
//                         `}
//                       >
//                         {isSubmitting ? (
//                           <div className="flex items-center justify-center gap-3">
//                             <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                             <span>{t("customerLookup.buttons.processing")}</span>
//                           </div>
//                         ) : t("customerLookup.buttons.submitPreview")}
//                       </button>
//                     </form>
//                   </div>

//                   {/* Search Another Action */}
//                   <div className="flex justify-center pb-4">
//                     <button
//                       onClick={resetAll}
//                       className="flex items-center gap-2 px-8 py-2 bg-white text-slate-500 shadow-sm font-bold rounded-full border border-slate-100 hover:bg-slate-50 hover:text-slate-600 transition-all duration-300 shadow-sm"
//                     >
//                       <FontAwesomeIcon icon={faArrowRotateLeft} className="text-xs" />
//                       <span className="text-sm">{t("customerLookup.buttons.searchAnother")}</span>
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           )}

//           {showSuccessPopup && (
//             <div className="absolute inset-0 flex items-center justify-center z-50">
//               <div className={`bg-white p-8 rounded-xl shadow-2xl text-center w-full max-w-sm border-t-8 border-t-${SUCCESS_COLOR} animate-fade-in`}>
//                 <FontAwesomeIcon icon={faCheckCircle} className={`text-${successIconColor} text-5xl mb-4`} />
//                 <h3 className={`text-2xl font-bold text-gray-800 mb-2`}>{successTitle}</h3>
//                 {successMessage && <p className="text-md text-gray-600 mt-1 mb-4 whitespace-pre-line">{successMessage}</p>}
//                 <button
//                   onClick={() => { setShowSuccessPopup(false); resetAll(); }}
//                   className={`mt-4 w-full bg-${PRIMARY_COLOR} hover:bg-blue-800 text-white font-semibold px-5 py-2 rounded-full transition duration-200`}
//                 >
//                   {t("customerLookup.buttons.done")}
//                 </button>
//               </div>
//             </div>
//           )}

//           {showErrorPopup && (
//             <div className="absolute inset-0 flex items-center justify-center z-50">
//               <div className={`bg-white p-8 rounded-xl shadow-2xl text-center w-full max-w-sm border-t-8 border-t-${ERROR_COLOR} animate-fade-in`}>
//                 <FontAwesomeIcon icon={faExclamationTriangle} className={`text-${ERROR_COLOR} text-5xl mb-4`} />
//                 <h3 className="text-2xl font-bold text-red-700 mb-2">{t("customerLookup.error.title")}</h3>
//                 <p className="text-md text-gray-600 mt-1 mb-4">{error || t("customerLookup.error.generic")}</p>
//                 <button
//                   onClick={() => { setShowErrorPopup(false); setError(null); resetAll(); }}
//                   className={`mt-4 w-full bg-${ERROR_COLOR} hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-full transition duration-200`}
//                 >
//                   {t("customerLookup.buttons.closeRestart")}
//                 </button>
//               </div>
//             </div>
//           )}

//           {showClaimIntentPopup && (
//             <div className="absolute inset-0 flex items-center justify-center z-50">
//               <div className={`bg-white p-8 rounded-xl shadow-2xl text-center w-full max-w-sm border-t-8 border-t-${ACCENT_COLOR} animate-fade-in`}>
//                 <FontAwesomeIcon icon={faMoneyBillWave} className={`text-${ACCENT_COLOR} text-5xl mb-4`} />
//                 <h3 className="text-2xl font-bold text-gray-800 mb-2">{t("customerLookup.claim.eligibleTitle")}</h3>
//                 <p className="text-md text-gray-700 mb-3" dangerouslySetInnerHTML={{ __html: t("customerLookup.claim.eligibleText", { currency: currencySymbol, amount: eligibleReward.toFixed(2) }) }} />
//                 <p className="text-sm text-gray-600 mb-4" dangerouslySetInnerHTML={{ __html: t("customerLookup.claim.minSpend", { currency: currencySymbol, amount: minRewardAmount.toFixed(2) }) }} />
//                 <button
//                   onClick={() => { setShowClaimIntentPopup(false); setShowConfirmClaimPopup(true); }}
//                   className={`w-full bg-${SUCCESS_COLOR} hover:bg-green-700 text-white font-bold px-5 py-2 rounded-full shadow-md transition duration-200 mb-3`}
//                 >
//                   {t("customerLookup.claim.yesProceed")}
//                 </button>
//                 <button
//                   onClick={() => { setIntentToClaim(false); setShowClaimIntentPopup(false); }}
//                   className={`w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold px-5 py-2 rounded-full transition duration-200`}
//                 >
//                   {t("customerLookup.claim.noPointsOnly")}
//                 </button>
//               </div>
//             </div>
//           )}

//           {showConfirmClaimPopup && (
//             <div className="absolute inset-0 flex items-center justify-center z-50">
//               <div className={`bg-white p-8 rounded-xl shadow-2xl text-center w-full max-w-sm border-t-8 border-t-${ACCENT_COLOR} animate-fade-in`}>
//                 <FontAwesomeIcon icon={faMoneyBillWave} className={`text-${ACCENT_COLOR} text-5xl mb-4`} />
//                 <h3 className="text-2xl font-bold text-gray-800 mb-2">{t("customerLookup.claim.confirmationTitle")}</h3>
//                 <p className="text-md text-gray-700 mb-4">{t("customerLookup.claim.confirmText",  { currency: currencySymbol, amount: eligibleReward.toFixed(2) })}</p>
//                 <button
//                   onClick={() => { setIntentToClaim(true); setShowConfirmClaimPopup(false); }}
//                   className={`w-full bg-${SUCCESS_COLOR} hover:bg-green-700 text-white font-bold px-5 py-2 rounded-full shadow-md transition duration-200 mb-3`}
//                 >
//                   {t("customerLookup.claim.yesClaim")}
//                 </button>
//                 <button
//                   onClick={() => { setIntentToClaim(false); setShowConfirmClaimPopup(false); }}
//                   className={`w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold px-5 py-2 rounded-full transition duration-200`}
//                 >
//                   {t("customerLookup.claim.noCancel")}
//                 </button>
//               </div>
//             </div>
//           )}

//           {showPreviewPopup && previewData && (
//             <div className="absolute inset-0 flex items-center justify-center z-50">
//               <div className={`bg-white p-8 rounded-xl shadow-2xl text-center w-full max-w-sm border-t-8 border-t-${INFO_COLOR} animate-fade-in`}>
//                 <FontAwesomeIcon icon={faMoneyBillWave} className={`text-${INFO_COLOR} text-5xl mb-4`} />
//                 <h3 className="text-2xl font-bold text-gray-800 mb-2">{t("customerLookup.preview.title")}</h3>
//                 <p className="text-md text-gray-700 mb-3" dangerouslySetInnerHTML={{ __html: t("customerLookup.preview.amount",  { currency: currencySymbol, amount: previewData.originalDollarAmount }) }} />
//                 <p className="text-md text-gray-700 mb-3" dangerouslySetInnerHTML={{ __html: t("customerLookup.preview.points", { points: previewData.claimed ? previewData.adjustedPoints : previewData.earnedPoints }) }} />
//                 {previewData.claimed && (
//                   <p className="text-md text-gray-700 mb-3" dangerouslySetInnerHTML={{ __html: t("customerLookup.preview.claimed", { currency: currencySymbol, amount: previewData.claimedAmount.toFixed(2) }) }} />
//                 )}
//                 {previewData.signupBonus > 0 && (
//                   <p className="text-md text-gray-700 mb-4" dangerouslySetInnerHTML={{ __html: t("customerLookup.preview.signupBonus", { bonus: previewData.signupBonus }) }} />
//                 )}
//                 <button
//                   onClick={handleConfirmProcess}
//                   disabled={isConfirming}                     
//                   className={`w-full bg-${SUCCESS_COLOR} hover:bg-green-700 text-white font-bold px-5 py-2 rounded-full shadow-md transition duration-200 mb-3 disabled:opacity-60`}
//                 >
//                   {isConfirming ? t("customerLookup.buttons.processing") : t("customerLookup.preview.process")}
//                 </button>
//                 <button
//                   onClick={() => { setShowPreviewPopup(false); setPreviewData(null); }}
//                   className={`w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold px-5 py-2 rounded-full transition duration-200`}
//                 >
//                   {t("customerLookup.buttons.cancel")}
//                 </button>
//               </div>
//             </div>
//           )}

//           {isCheckingEligibility && (
//             <div className="absolute inset-0 flex flex-col items-center justify-center z-50 bg-white/90">
//               <div className="animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-blue-500 mb-4"></div>
//               <p className="text-lg font-semibold text-gray-700">{t("customerLookup.checkingEligibility")}</p>
//             </div>
//           )}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen p-4 sm:p-6 md:p-8">
//       <motion.div 
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="flex justify-center mt-2 mb-8 sm:mb-20 px-3 md:px-0"
//       >
//         <div className="relative group max-w-7xl w-full">
//           {/* Subtle Background Glow */}
//           <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-[0.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition duration-1000"></div>
          
//           {/* <div className="relative bg-white/80 backdrop-blur-md ring-1 ring-slate-200/60 rounded-xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-center gap-4 border border-white/50"> */}
//           <div className="relative backdrop-blur-md p-6 shadow-sm flex flex-col md:flex-row items-center justify-center gap-4 border border-white/50">
            
//             {/* Shop Icon / Avatar */}
//             <div className="w-12 h-12 rounded-md bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center shadow-inner">
//               <Store className="w-6 h-6 text-blue-500" strokeWidth={1.5} />
//             </div>

//             <div className="text-center md:text-left space-y-1">
//               <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">
//                 {t("customerLookup.currentlyManaging") || "Currently Managing"}
//               </p>
//               <h1 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">
//                 {t("customerLookup.shopName")}:{" "}
//                 <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
//                   {shopName || t("customerLookup.defaultShopName")}
//                 </span>
//               </h1>
//             </div>

//             {/* Live Status Badge + Switch buttons */}
//             <div className="md:ml-auto flex flex-wrap items-center gap-2">
//               <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full border border-emerald-100">
//                 <span className="relative flex h-2 w-2">
//                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
//                   <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
//                 </span>
//                 <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
//                   {t("customerLookup.statusActive") || "Active Session"}
//                 </span>
//               </div>

//               {hasReferral && (
//                 <button
//                   onClick={() => goToOtherApp("referral")}
//                   className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100 hover:bg-indigo-100 transition"
//                 >
//                   Go to Referral
//                 </button>
//               )}

//               {hasCoupon && (
//                 <button
//                   onClick={() => goToOtherApp("coupon")}
//                   className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-orange-50 text-orange-700 rounded-full border border-orange-100 hover:bg-orange-100 transition"
//                 >
//                   Go to Coupon
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       </motion.div>

//       <div className="grid grid-cols-1 gap-4 md:gap-6 md:grid-cols-4 max-w-7xl mx-auto px-3 md:px-0">
//         {/* QR Scanner */}
        

//         <motion.div 
//           whileHover={{ y: -5 }}
//           className="relative group bg-white rounded-[0.5rem] p-6 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 ring-1 ring-slate-200/60 transition-all duration-500 text-center overflow-hidden"
//         >
//           {/* Modern Floating Badge */}
//           <div className="absolute top-2 inset-x-0 flex justify-center">
//             <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest bg-blue-50 text-blue-600 px-3 py-1 rounded-full ring-1 ring-blue-100 animate-pulse">
//               <span className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
//               {t("customerLookup.recommended")}
//             </span>
//           </div>

//           {/* Icon Container */}
//           <div className="mt-6 mb-4 relative">
//             <div className="w-16 h-16 mx-auto bg-blue-50 rounded-md flex items-center justify-center group-hover:scale-110 transition-transform duration-500 group-hover:rotate-3">
//               <QrCode className="text-blue-600" size={40} strokeWidth={1.5} />
//             </div>
//             {/* Decorative Soft Glow behind icon */}
//             <div className="absolute inset-0 bg-blue-400/20 blur-3xl rounded-full -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
//           </div>

//           <div className="space-y-3 mb-6">
//             <h2 className="text-xl font-bold text-slate-800 tracking-tight flex items-center justify-center gap-2">
//               <span className="text-blue-500">⚡</span>
//               {t("customerLookup.cards.quickScan.title")}
//             </h2>
//             <p className="text-slate-500 text-sm leading-relaxed max-w-[200px] mx-auto font-light">
//               {t("customerLookup.cards.quickScan.desc")}
//             </p>
//           </div>

//           <button
//             onClick={() => setShowScanner(true)}
//             className="w-full py-2 px-6 bg-slate-900 text-white rounded-full font-bold text-sm hover:bg-blue-600 shadow-lg shadow-slate-200 hover:shadow-blue-200 transition-all duration-300 active:scale-95"
//           >
//             {t("customerLookup.cards.quickScan.button")}
//           </button>
//         </motion.div>
            
//         {/* Phone */}
//         <motion.div 
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="relative bg-white rounded-[0.5rem] p-6 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 ring-1 ring-slate-200/60 transition-all duration-500"
//         >
//           {/* Card Header */}
//           <div className="flex items-center gap-3 mb-6">
//             <div className="w-10 h-10 rounded-md bg-indigo-50 flex items-center justify-center">
//               <Phone className="w-5 h-5 text-indigo-600" strokeWidth={2} />
//             </div>
//             <h2 className="text-xl font-bold text-slate-800 tracking-tight">
//               {t("customerLookup.cards.phone.title")}
//             </h2>
//           </div>

//           <div className="space-y-4">
//             <div className="relative">
//               <input
//                 type="text"
//                 inputMode="numeric"
//                 value={phone}
//                 onChange={(e) => {
//                   let value = e.target.value.replace(/\D/g, "");
//                   if (value.length > 10) value = value.slice(0, 10);
//                   setPhone(value);
//                 }}
//                 placeholder={t("customerLookup.cards.phone.placeholder")}
//                 maxLength={10}
//                 className={`
//                   w-full px-6 py-2.5 rounded-md bg-slate-100 shadow-inner border-2 transition-all duration-300
//                   placeholder:text-slate-400 text-slate-700 font-medium focus:outline-none
//                   ${phone && phone.length !== 10 
//                     ? "border-rose-100 bg-rose-50/30 focus:border-rose-400" 
//                     : "border-transparent focus:bg-white focus:border-indigo-500 focus:shadow-lg focus:shadow-indigo-500/10"
//                   }
//                 `}
//               />
              
//               {/* Dynamic Validation Icon */}
//               {phone.length === 10 && (
//                 <motion.div 
//                   initial={{ scale: 0 }} 
//                   animate={{ scale: 1 }}
//                   className="absolute right-4 top-1/3 -translate-y-1/2 text-emerald-500"
//                 >
//                   <CheckCircle2 size={20} />
//                 </motion.div>
//               )}
//             </div>

//             {phone && phone.length !== 10 && (
//               <motion.div 
//                 initial={{ opacity: 0, x: -10 }} 
//                 animate={{ opacity: 1, x: 0 }}
//                 className="flex items-center gap-2 px-2 text-rose-500"
//               >
//                 <AlertCircle size={14} />
//                 <p className="text-xs font-medium">{t("customerLookup.cards.phone.error")}</p>
//               </motion.div>
//             )}

//             <button
//               onClick={() => handleSearch("phone")}
//               disabled={!phone.trim() || loading.phone}
//               className={`
//                 w-full py-2 rounded-full font-bold text-sm transition-all duration-300
//                 flex items-center justify-center gap-2 active:scale-[0.98]
//                 ${loading.phone 
//                   ? "bg-slate-100 text-slate-400 cursor-wait" 
//                   : "bg-slate-900 text-white hover:bg-indigo-600 shadow-lg shadow-slate-200 hover:shadow-indigo-200"
//                 }
//               `}
//             >
//               {loading.phone ? (
//                 <div className="w-5 h-5 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin" />
//               ) : (
//                 <Search size={18} strokeWidth={2.5} />
//               )}
//               <span>{loading.phone ? t("customerLookup.buttons.searching") : t("customerLookup.buttons.search")}</span>
//             </button>
//           </div>

//           <div className="mt-6 flex items-start gap-2 px-2 opacity-60">
//             <div className="w-1 h-1 rounded-full bg-slate-400 mt-1.5 shrink-0" />
//             <p className="text-[11px] leading-relaxed text-slate-500 font-medium italic">
//               {t("customerLookup.cards.phone.note")}
//             </p>
//           </div>
//         </motion.div>

//         {/* Email */}
//         <motion.div 
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="relative bg-white rounded-[0.5rem] p-6 shadow-sm hover:shadow-xl hover:shadow-sky-500/5 ring-1 ring-slate-200/60 transition-all duration-500"
//         >
//           {/* Card Header */}
//           <div className="flex items-center gap-3 mb-6">
//             <div className="w-10 h-10 rounded-md bg-sky-50 flex items-center justify-center">
//               <Mail className="w-5 h-5 text-sky-600" strokeWidth={2} />
//             </div>
//             <h2 className="text-xl font-bold text-slate-800 tracking-tight">
//               {t("customerLookup.cards.email.title")}
//             </h2>
//           </div>

//           <div className="space-y-4">
//             <div className="relative group">
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder={t("customerLookup.cards.email.placeholder")}
//                 className="w-full px-6 py-2.5 rounded-md bg-slate-100 shadow-inner border-2 border-transparent transition-all duration-300 placeholder:text-slate-400 text-slate-700 font-medium focus:outline-none focus:bg-white focus:border-sky-400 focus:shadow-lg focus:shadow-sky-500/10"
//               />
//             </div>

//             <button
//               onClick={() => handleSearch("email")}
//               disabled={!email.trim() || loading.email}
//               className={`
//                 w-full py-2 rounded-full font-bold text-sm transition-all duration-300
//                 flex items-center justify-center gap-2 active:scale-[0.98]
//                 ${loading.email 
//                   ? "bg-slate-100 text-slate-400 cursor-wait" 
//                   : "bg-slate-900 text-white hover:bg-sky-600 shadow-lg shadow-slate-200 hover:shadow-sky-200"
//                 }
//               `}
//             >
//               {loading.email ? (
//                 <div className="w-5 h-5 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin" />
//               ) : (
//                 <Search size={18} strokeWidth={2.5} />
//               )}
//               <span>
//                 {loading.email ? t("customerLookup.buttons.searching") : t("customerLookup.buttons.search")}
//               </span>
//             </button>
//           </div>

//           <div className="mt-6 flex items-start gap-2 px-2 opacity-60">
//             <div className="w-1 h-1 rounded-full bg-slate-400 mt-1.5 shrink-0" />
//             <p className="text-[11px] leading-relaxed text-slate-500 font-medium italic">
//               {t("customerLookup.cards.email.note")}
//             </p>
//           </div>
//         </motion.div>

//         {/* Invite */}
//         <motion.div 
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="relative bg-white rounded-[0.5rem] p-6 shadow-sm hover:shadow-xl hover:shadow-violet-500/5 ring-1 ring-slate-200/60 transition-all duration-500"
//         >
//           {/* Card Header */}
//           <div className="flex items-center gap-3 mb-6">
//             <div className="w-10 h-10 rounded-md bg-violet-50 flex items-center justify-center">
//               <Send className="w-5 h-5 text-violet-600 -rotate-12 translate-x-0.5" strokeWidth={2} />
//             </div>
//             <h2 className="text-xl font-bold text-slate-800 tracking-tight">
//               {t("customerLookup.cards.invite.title")}
//             </h2>
//           </div>

//           <div className="space-y-4">
//             <div className="relative group">
//               <input
//                 type="email"
//                 value={inviteEmail}
//                 onChange={(e) => setInviteEmail(e.target.value)}
//                 placeholder={t("customerLookup.cards.invite.placeholder")}
//                 className="w-full px-6 py-2.5 rounded-md bg-slate-100 shadow-inner border-2 border-transparent transition-all duration-300 placeholder:text-slate-400 text-slate-700 font-medium focus:outline-none focus:bg-white focus:border-violet-400 focus:shadow-lg focus:shadow-violet-500/10"
//               />
//             </div>

//             <button
//               onClick={handleSendInvite}
//               disabled={!inviteEmail.trim() || sendingInvite}
//               className={`
//                 w-full py-2 rounded-full font-bold text-sm transition-all duration-300
//                 flex items-center justify-center gap-2 active:scale-[0.98]
//                 ${sendingInvite 
//                   ? "bg-slate-100 text-slate-400 cursor-wait" 
//                   : "bg-slate-900 text-white hover:bg-violet-600 shadow-lg shadow-slate-200 hover:shadow-violet-200"
//                 }
//               `}
//             >
//               {sendingInvite ? (
//                 <div className="w-5 h-5 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin" />
//               ) : (
//                 <MailPlus size={18} strokeWidth={2.5} />
//               )}
//               <span>
//                 {sendingInvite ? t("customerLookup.buttons.sending") : t("customerLookup.cards.invite.button")}
//               </span>
//             </button>
//           </div>

//           <div className="mt-6 flex items-start gap-2 px-2 opacity-60">
//             <div className="w-1 h-1 rounded-full bg-slate-400 mt-1.5 shrink-0" />
//             <p className="text-[11px] leading-relaxed text-slate-500 font-medium italic">
//               {t("customerLookup.cards.invite.note")}
//             </p>
//           </div>
//         </motion.div>
//       </div>

//       {/* Not Found Modal */}
//       {showNotFound && (
//         <motion.div 
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-4"
//         >
//           <motion.div 
//             initial={{ scale: 0.9, opacity: 0, y: 20 }}
//             animate={{ scale: 1, opacity: 1, y: 0 }}
//             className="bg-white rounded-[0.5rem] w-full max-w-sm p-8 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.14)] relative overflow-hidden text-center"
//           >
//             {/* Subtle Background Accent */}
//             <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-rose-400/20 via-rose-500 to-rose-400/20" />

//             {/* Main Alert Icon */}
//             <div className="mx-auto w-20 h-20 bg-rose-50 rounded-xl flex items-center justify-center mb-6">
//               <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
//                 <AlertCircle className="w-8 h-8 text-rose-500" strokeWidth={1.5} />
//               </div>
//             </div>

//             {/* Content */}
//             <div className="space-y-3">
//               <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
//                 {t("customerLookup.notFound.title")}
//               </h2>
//               <div className="space-y-2 px-2">
//                 <p className="text-slate-600 font-semibold leading-relaxed">
//                   {t("customerLookup.notFound.message1")}
//                 </p>
//                 <p className="text-slate-400 text-sm font-medium">
//                   {t("customerLookup.notFound.message2")}
//                 </p>
//               </div>
//             </div>

//             {/* Modern Soft Button */}
//             <button
//               onClick={() => setShowNotFound(false)}
//               className="mt-10 w-full py-2 bg-slate-900 hover:bg-rose-600 text-white rounded-full font-bold transition-all duration-300 shadow-lg shadow-slate-200 hover:shadow-rose-200 active:scale-95 flex items-center justify-center gap-2"
//             >
//               <span>{t("customerLookup.notFound.closeButton")}</span>
//             </button>

//             <button 
//               onClick={() => setShowNotFound(false)}
//               className="absolute top-6 right-6 text-slate-300 hover:text-slate-500 transition-colors"
//             >
//               <X size={20} />
//             </button>
//           </motion.div>
//         </motion.div>
//       )}
//     </div>
//   );
// };

// export default CustomerLookup;










import React, { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  Search,
  Send,
  MailPlus,
  Store,
  CheckCircle2,
  AlertCircle,
  QrCode,
  X,
  ArrowLeft,
  UserCheck,
  Coins,
  Receipt,
  Sparkles,
  ShieldCheck,
  Info,
  RotateCcw,
  Award,
  Loader2,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import QrScanner from "./QrScanner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckCircle,
  faExclamationTriangle,
  faMoneyBillWave,
  faUser,
  faIdCard,
} from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
import { API_BASE_URL } from "../../apiConfig";
import { getCurrencySymbol } from "../../utils/currency";
import { fetchWithAuth } from "../../auth/fetchWithAuth";

const INFO_COLOR = "blue-500";
const SUCCESS_COLOR = "green-600";
const ERROR_COLOR = "red-600";

const WORKFLOW_STEPS = [
  {
    step: "1",
    titleKey: "customerLookup.workflow.step1Title",
    defaultTitle: "Identify Customer",
    descKey: "customerLookup.workflow.step1Desc",
    defaultDesc:
      "Scan a customer QR code or look up their profile using a registered phone number or email address.",
    Icon: QrCode,
  },
  {
    step: "2",
    titleKey: "customerLookup.workflow.step2Title",
    defaultTitle: "Verify Customer",
    descKey: "customerLookup.workflow.step2Desc",
    defaultDesc:
      "Customer identity, shop association, and current loyalty points balance are verified.",
    Icon: UserCheck,
  },
  {
    step: "3",
    titleKey: "customerLookup.workflow.step3Title",
    defaultTitle: "Enter Purchase Amount",
    descKey: "customerLookup.workflow.step3Desc",
    defaultDesc:
      "Enter the purchase amount and review reward eligibility or transaction preview details.",
    Icon: Receipt,
  },
  {
    step: "4",
    titleKey: "customerLookup.workflow.step4Title",
    defaultTitle: "Confirm Transaction",
    descKey: "customerLookup.workflow.step4Desc",
    defaultDesc:
      "Confirm the transaction to record points earned or rewards claimed and update the balance.",
    Icon: ShieldCheck,
  },
];

const CustomerLookup = () => {
  const { t } = useTranslation();

  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [sendingInvite, setSendingInvite] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [showNotFound, setShowNotFound] = useState(false);
  const [shopId, setShopId] = useState(null);
  const [shopName, setShopName] = useState("");
  const [loading, setLoading] = useState({ phone: false, email: false });

  const [foundCustomer, setFoundCustomer] = useState(null);
  const [scannedData, setScannedData] = useState(null);
  const [purchaseAmount, setPurchaseAmount] = useState("");
  const [error, setError] = useState(null);
  const [guidance, setGuidance] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [successAnimation, setSuccessAnimation] = useState(false);
  const [associated, setAssociated] = useState(true);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [successTitle, setSuccessTitle] = useState(
    t("customerLookup.success.processedTitle")
  );
  const [successMessage, setSuccessMessage] = useState("");
  const [successIconColor, setSuccessIconColor] = useState(INFO_COLOR);
  const [eligibleReward, setEligibleReward] = useState(0);
  const [showClaimIntentPopup, setShowClaimIntentPopup] = useState(false);
  const [minRewardAmount, setMinRewardAmount] = useState(0);
  const [intentToClaim, setIntentToClaim] = useState(false);
  const [showPreviewPopup, setShowPreviewPopup] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [isCheckingEligibility, setIsCheckingEligibility] = useState(false);
  const [showConfirmClaimPopup, setShowConfirmClaimPopup] = useState(false);
  const [allowedApps, setAllowedApps] = useState([]);
  const country = localStorage.getItem("country");
  const currencySymbol = getCurrencySymbol(country);

  useEffect(() => {
    const id = localStorage.getItem("id");
    const name = localStorage.getItem("name");
    if (id) setShopId(Number(id));
    if (name) setShopName(name);
    try {
      const stored = localStorage.getItem("allowedApplications");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setAllowedApps(parsed.map((a) => String(a).toLowerCase().trim()));
        }
      }
    } catch (_) {
      // ignore bad JSON
    }
  }, []);

  const playBeep = () => {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1000, ctx.currentTime);
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  };

  const playErrorSound = () => {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
  };

  const handleSearch = async (type) => {
    let value = type === "phone" ? phone.trim() : email.trim();

    if (type === "phone") {
      const digitsOnly = value.replace(/\D/g, "");
      if (digitsOnly.length !== 10) {
        alert(t("customerLookup.alerts.phone10Digits"));
        return;
      }
      value = digitsOnly;
    } else {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        alert(t("customerLookup.alerts.validEmail"));
        return;
      }
    }

    if (!shopId) {
      alert(t("customerLookup.alerts.shopIdMissing"));
      return;
    }

    setLoading((prev) => ({ ...prev, [type]: true }));
    setError(null);

    try {
      const query =
        type === "phone"
          ? `phone=${value}`
          : `email=${encodeURIComponent(value)}`;
      const endpoint =
        type === "phone" ? "search_by_phone" : "search_by_email";

      console.log("Searching with:", { type, query, shopId });

      const res = await fetchWithAuth(
        `${API_BASE_URL}/api/shop/${endpoint}?shopId=${shopId}&${query}`,
        {
          credentials: "include",
        }
      );

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || t("customerLookup.alerts.notFound"));
      }

      const user = await res.json();
      console.log("Backend response:", user);

      const parsed = {
        userId: user.userId,
        userName: `${user.firstName || ""} ${user.lastName || ""}`.trim(),
        phone: user.phone,
        email: user.email,
        shopId: user.profile?.shopId ?? shopId,
        shopName: shopName,
        availableBalance: user.profile?.availablePoints ?? 0,
        associated: true,
      };

      setFoundCustomer(parsed);
      await handleAfterLookup(parsed);
    } catch (e) {
      console.error("Search failed:", e);
      setShowNotFound(true);
    } finally {
      setLoading((prev) => ({ ...prev, [type]: false }));
      if (type === "phone") setPhone("");
      else setEmail("");
    }
  };

  const handleSendInvite = async () => {
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail.trim());
    if (!isValid) return alert(t("customerLookup.alerts.validEmail"));
    if (!shopId || !shopName)
      return alert(t("customerLookup.alerts.shopDetailsMissing"));

    setSendingInvite(true);
    try {
      const res = await fetchWithAuth(`${API_BASE_URL}/api/dashboard/invite`, {
        credentials: "include",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: inviteEmail, shopId, shopName }),
      });
      if (!res.ok) throw new Error("Failed");
      alert(t("customerLookup.alerts.inviteSuccess"));
      setInviteEmail("");
    } catch {
      alert(t("customerLookup.alerts.inviteFailed"));
    } finally {
      setSendingInvite(false);
    }
  };

  const handleAfterLookup = async (parsed) => {
    playBeep();
    navigator.vibrate?.(200);
    setError(null);

    try {
      const res = await fetchWithAuth(`${API_BASE_URL}/api/qrcode/decode`, {
        credentials: "include",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(
          err.message || t("customerLookup.alerts.verificationFailed")
        );
      }
      const verified = await res.json();
      const full = { ...parsed, ...verified };
      setScannedData(full);
      setAssociated(verified.associated ?? true);
      setGuidance(t("customerLookup.guidance.enterAmount"));

      // eligibility
      setIsCheckingEligibility(true);
      await checkRewardEligibility(full.userId, parsed.shopId);
      setIsCheckingEligibility(false);
    } catch (e) {
      setError(t("customerLookup.alerts.verificationFailed"));
      setShowErrorPopup(true);
      playErrorSound();
    }
  };

  const checkRewardEligibility = async (userId, shopId) => {
    try {
      const url = `${API_BASE_URL}/api/qrcode/check-eligible?userId=${userId}&shopId=${shopId}`;
      const res = await fetchWithAuth(url, {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Eligibility check failed");
      const data = await res.json();
      setEligibleReward(data.eligibleAmount || 0);
      setMinRewardAmount(data.minRewardAmount || 0);
      if (data.eligibleAmount > 0) setShowClaimIntentPopup(true);
    } catch (e) {
      console.error(e);
      setError(e.message);
      setShowErrorPopup(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const amt = parseFloat(purchaseAmount);
    if (isNaN(amt) || amt <= 0) {
      setError(
        t("customerLookup.validation.amountPositive", {
          currency: currencySymbol,
        })
      );
      setShowErrorPopup(true);
      return;
    }
    if (intentToClaim && amt < minRewardAmount) {
      setError(
        t("customerLookup.validation.minAmountRequired", {
          currency: currencySymbol,
          amount: minRewardAmount.toFixed(2),
        })
      );
      setShowErrorPopup(true);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetchWithAuth(`${API_BASE_URL}/api/qrcode/add-points`, {
        credentials: "include",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: scannedData.userId,
          shopId: scannedData.shopId,
          dollarAmount: Math.round(amt),
          intentToClaim,
        }),
      });
      if (!res.ok) throw new Error((await res.text()) || "Failed");
      const preview = await res.json();
      setPreviewData(preview);
      setSuccessAnimation(true);
      setTimeout(() => setSuccessAnimation(false), 1000);
      setShowPreviewPopup(true);
    } catch (e) {
      setError(e.message || "Failed");
      setShowErrorPopup(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmProcess = async () => {
    if (!previewData || !scannedData) return;
    setIsConfirming(true);

    try {
      const res = await fetchWithAuth(
        `${API_BASE_URL}/api/qrcode/process-purchase`,
        {
          credentials: "include",
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: scannedData.userId,
            shopId: scannedData.shopId,
            dollarAmount: previewData.originalDollarAmount,
            intentToClaim,
          }),
        }
      );
      if (!res.ok) throw new Error((await res.text()) || "Failed");
      const result = await res.json();

      setScannedData((prev) => ({
        ...prev,
        verifiedBalance: result.newBalance,
      }));

      setSuccessTitle(t("customerLookup.success.processedTitle"));
      setSuccessMessage(
        result.claimed
          ? t("customerLookup.success.claimedMessage", {
              currency: currencySymbol,
              claimed: result.claimedAmount.toFixed(2),
              net: result.adjustedDollarAmount,
              points: result.adjustedPoints,
              balance: result.newBalance,
            })
          : t("customerLookup.success.normalMessage", {
              currency: currencySymbol,
              amount: (
                result.adjustedDollarAmount || previewData.originalDollarAmount
              ).toFixed(2),
              points: result.adjustedPoints || result.earnedPoints,
              balance: result.newBalance,
              signupBonusText:
                result.signupBonusAdded > 0
                  ? t("customerLookup.success.signupBonusText", {
                      signupBonus: result.signupBonusAdded,
                    })
                  : "",
            })
      );
      setSuccessIconColor(SUCCESS_COLOR);
      setShowSuccessPopup(true);
      setShowPreviewPopup(false);
      setPreviewData(null);
      setPurchaseAmount("");
    } catch (e) {
      setError(e.message || "Failed");
      setShowErrorPopup(true);
    } finally {
      setIsConfirming(false);
    }
  };

  const goToOtherApp = async (appName) => {
    try {
      const res = await fetchWithAuth(
        `${API_BASE_URL}/api/auth/generate-transfer-token`,
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Failed to generate transfer token");
      }

      const data = await res.json();
      const baseUrl = import.meta.env.VITE_REFERRAL_FRONTEND_URL;

      if (!baseUrl) {
        alert("Referral frontend URL is not configured");
        return;
      }

      window.location.href = `${baseUrl}/sso-login?token=${data.transferToken}&app=${appName}`;
    } catch (err) {
      console.error(err);
      alert(err.message || "Unable to switch application");
    }
  };

  const resetAll = () => {
    setFoundCustomer(null);
    setScannedData(null);
    setPurchaseAmount("");
    setError(null);
    setGuidance("");
    setSuccessAnimation(false);
    setAssociated(true);
    setShowErrorPopup(false);
    setShowSuccessPopup(false);
    setEligibleReward(0);
    setShowClaimIntentPopup(false);
    setIntentToClaim(false);
    setMinRewardAmount(0);
    setShowPreviewPopup(false);
    setPreviewData(null);
    setIsCheckingEligibility(false);
    setShowConfirmClaimPopup(false);
  };

  const isPopupOpen =
    showErrorPopup ||
    showSuccessPopup ||
    showClaimIntentPopup ||
    showPreviewPopup ||
    showConfirmClaimPopup ||
    isCheckingEligibility;

  if (showScanner) {
    return <QrScanner onClose={() => setShowScanner(false)} />;
  }

  const hasReferral = allowedApps.includes("referral");
  const hasCoupon = allowedApps.includes("coupon");

  if (scannedData) {
    const currentPoints =
      scannedData.verifiedBalance ?? scannedData.availableBalance ?? 0;

    return (
      <div className="min-h-screen w-full bg-[#F8FAFC] text-[#0F172A] flex flex-col">
        {/* Full-Screen Transaction Workspace Header */}
        <header className="relative w-full">
          <div className="max-w-7xl mx-auto px-2 sm:px-4 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F1F5F9] transition-colors shrink-0"
                aria-label={t("customerLookup.buttons.close")}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="text-md font-semibold text-[#0F172A] tracking-tight truncate">
                    {t("customerLookup.transaction.title")}
                  </h1>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-[#4F46E5] border border-indigo-200/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5]" />
                    {t("customerLookup.transaction.activeBadge") ||
                      "Active Transaction"}
                  </span>
                </div>
                <p className="text-xs text-[#64748B] truncate">
                  {t("customerLookup.transaction.subtitle") ||
                    "Review customer details and record a purchase."}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 self-end sm:self-auto">
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#64748B] bg-white border border-[#E2E8F0] hover:bg-[#F1F5F9] hover:text-[#0F172A] transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t("customerLookup.buttons.searchAnother")}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Full-Screen Transaction Content */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-2 sm:px-4 py-6 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Customer Profile & Loyalty Points Balance */}
            <div className="lg:col-span-7 space-y-6">
              {/* Customer Profile Card */}
              <section className="bg-white rounded-lg border border-[#E2E8F0] p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#4F46E5] shrink-0">
                      <FontAwesomeIcon icon={faIdCard} className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-semibold text-[#0F172A]">
                        {t("customerLookup.transaction.details")}
                      </h2>
                      <p className="text-xs text-[#64748B]">
                        {t("customerLookup.customer.info")}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      associated
                        ? "bg-emerald-50 text-[#059669] border-emerald-200/80"
                        : "bg-amber-50 text-[#D97706] border-amber-200/80"
                    }`}
                  >
                    {associated
                      ? t("customerLookup.customer.associatedStatus") ||
                        "Associated Customer"
                      : t("customerLookup.customer.unassociatedStatus") ||
                        "New Association"}
                  </span>
                </div>

                {/* Two-Column Customer Information Layout */}
                <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]/80">
                    <dt className="text-xs font-medium text-[#64748B]">
                      {t("customerLookup.customer.name")}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#0F172A] break-words">
                      {scannedData.userName || t("customerLookup.na")}
                    </dd>
                  </div>

                  <div className="p-3.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]/80">
                    <dt className="text-xs font-medium text-[#64748B]">
                      {t("qrScanner.customer.shop")}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#0F172A] break-words">
                      {scannedData.shopName || shopName || t("customerLookup.na")}
                    </dd>
                  </div>

                  <div className="p-3.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]/80">
                    <dt className="text-xs font-medium text-[#64748B]">
                      {t("qrScanner.customer.phone")}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#0F172A] break-words">
                      {scannedData.phone || t("customerLookup.na")}
                    </dd>
                  </div>

                  <div className="p-3.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]/80">
                    <dt className="text-xs font-medium text-[#64748B]">
                      {t("qrScanner.customer.email")}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#0F172A] break-all">
                      {scannedData.email || t("customerLookup.na")}
                    </dd>
                  </div>
                </dl>
              </section>

              {/* Loyalty Points Balance Card */}
              <motion.section
                animate={
                  successAnimation ? { scale: [1, 1.015, 1] } : { scale: 1 }
                }
                transition={{ duration: 0.35 }}
                className={`rounded-lg border p-5 sm:p-6 transition-colors ${
                  successAnimation
                    ? "bg-emerald-50/80 border-emerald-300"
                    : "bg-indigo-50/70 border-indigo-200/80"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3730A3]">
                      <Coins className="w-4 h-4 text-[#4F46E5]" />
                      <span>{t("customerLookup.points.available")}</span>
                    </div>
                    <p className="text-xs text-[#64748B] max-w-md">
                      {t("customerLookup.points.updateNote")}
                    </p>
                  </div>

                  <div className="sm:text-right shrink-0">
                    <div
                      className={`text-3xl sm:text-4xl font-bold tracking-tight ${
                        successAnimation ? "text-[#059669]" : "text-[#3730A3]"
                      }`}
                    >
                      {currentPoints}
                    </div>
                    <span className="text-xs font-medium text-[#64748B]">
                      {t("customerLookup.points.verifiedLabel") ||
                        "Verified Balance"}
                    </span>
                  </div>
                </div>
              </motion.section>

              {/* Customer Association Notice */}
              {!associated && (
                <div
                  role="status"
                  className="rounded-lg bg-amber-50 border border-amber-200 p-4 sm:p-5 flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded bg-amber-100 text-[#D97706] flex items-center justify-center shrink-0 mt-0.5">
                    <FontAwesomeIcon icon={faUser} className="w-4 h-4" />
                  </div>
                  <div className="text-sm text-amber-900 leading-relaxed">
                    <p className="font-semibold text-[#D97706] mb-0.5">
                      {t("customerLookup.newCustomerTitle") ||
                        "New Customer Notice"}
                    </p>
                    <p>{t("customerLookup.newCustomerNote")}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Purchase Transaction Form */}
            <div className="lg:col-span-5">
              <section className="bg-white rounded-lg border border-[#E2E8F0] p-5 sm:p-6">
                <div className="pb-4 border-b border-slate-100">
                  <h2 className="text-base font-semibold text-[#0F172A]">
                    {t("customerLookup.purchase.sectionTitle") ||
                      "Record Purchase"}
                  </h2>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {guidance ||
                      t("customerLookup.guidance.enterAmount") ||
                      "Enter the purchase amount to preview points and rewards."}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-5 space-y-5">
                  <div>
                    <label
                      htmlFor="purchase-amount-input"
                      className="block text-xs font-medium text-[#0F172A] mb-2"
                    >
                      {t("customerLookup.purchase.enterAmount", {
                        currency: currencySymbol,
                      })}
                    </label>
                    <div className="relative flex items-center">
                      <span
                        aria-hidden="true"
                        className="absolute left-4 text-base font-semibold text-[#64748B] select-none pointer-events-none"
                      >
                        {currencySymbol}
                      </span>
                      <input
                        id="purchase-amount-input"
                        type="number"
                        min="01"
                        step="1"
                        placeholder="0"
                        value={purchaseAmount}
                        onChange={(e) => {
                          const v = e.target.value;
                          if (v === "" || parseFloat(v) <= 0)
                            setPurchaseAmount("");
                          else setPurchaseAmount(v);
                        }}
                        required
                        className="w-full pl-10 pr-4 py-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-lg font-semibold text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-500/15 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {intentToClaim && eligibleReward > 0 && (
                    <div className="rounded-md bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-[#059669] flex items-center justify-between gap-2">
                      <span className="font-medium">
                        {t("customerLookup.claim.rewardSelected") ||
                          "Reward claim enabled"}
                      </span>
                      <span className="font-semibold">
                        {currencySymbol}
                        {Number(eligibleReward).toFixed(2)}
                      </span>
                    </div>
                  )}

                  <div className="pt-1 space-y-3">
                    <button
                      type="submit"
                      disabled={
                        isSubmitting ||
                        !purchaseAmount ||
                        parseFloat(purchaseAmount) <= 0
                      }
                      className="w-full py-2.5 px-4 rounded-full bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-semibold transition-colors disabled:opacity-45 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{t("customerLookup.buttons.processing")}</span>
                        </>
                      ) : (
                        <span>{t("customerLookup.buttons.submitPreview")}</span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={resetAll}
                      className="w-full py-1.5 px-4 rounded-full bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#E2E8F0] text-xs font-medium transition-colors flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4 text-[#64748B]" />
                      <span>{t("customerLookup.buttons.searchAnother")}</span>
                    </button>
                  </div>
                </form>
              </section>
            </div>
          </div>
        </main>

        {/* Transaction Dialogs */}
        <AnimatePresence>
          {showSuccessPopup && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.18 }}
                className="bg-white rounded-lg border border-emerald-200 max-w-md w-full p-6 shadow-xl"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                    <FontAwesomeIcon
                      icon={faCheckCircle}
                      className={`text-${successIconColor} w-5 h-5 text-[#059669]`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#059669]">
                      {t("customerLookup.success.badge") ||
                        "Transaction Confirmed"}
                    </span>
                    <h3 className="text-lg font-semibold text-[#0F172A] mt-0.5">
                      {successTitle}
                    </h3>
                    {successMessage && (
                      <p className="text-sm text-[#64748B] mt-2 whitespace-pre-line leading-relaxed">
                        {successMessage}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setShowSuccessPopup(false);
                      resetAll();
                    }}
                    className="w-full sm:w-auto px-5 py-2 rounded-full bg-[#059669] hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                  >
                    {t("customerLookup.buttons.done")}
                  </button>
                </div>
              </motion.div>
            </div>
          )}

          {showErrorPopup && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.18 }}
                className="bg-white rounded-lg border border-red-200 max-w-md w-full p-6 shadow-xl"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded bg-red-50 border border-red-200 flex items-center justify-center shrink-0">
                    <FontAwesomeIcon
                      icon={faExclamationTriangle}
                      className={`text-${ERROR_COLOR} w-5 h-5 text-[#DC2626]`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-semibold text-[#DC2626]">
                      {t("customerLookup.error.title")}
                    </h3>
                    <p className="text-sm text-[#64748B] mt-1.5 leading-relaxed">
                      {error || t("customerLookup.error.generic")}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setShowErrorPopup(false);
                      setError(null);
                      resetAll();
                    }}
                    className="w-full sm:w-auto px-5 py-2 rounded-full bg-[#DC2626] hover:bg-red-700 text-white text-xs font-semibold transition-colors"
                  >
                    {t("customerLookup.buttons.closeRestart")}
                  </button>
                </div>
              </motion.div>
            </div>
          )}

          {showClaimIntentPopup && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.18 }}
                className="bg-white rounded-lg border border-emerald-200 max-w-md w-full p-6 shadow-xl"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-[#059669]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#059669]">
                      {t("customerLookup.claim.badge") || "Reward Available"}
                    </span>
                    <h3 className="text-lg font-semibold text-[#0F172A] mt-0.5">
                      {t("customerLookup.claim.eligibleTitle")}
                    </h3>
                    <p
                      className="text-sm text-[#0F172A] mt-2 leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: t("customerLookup.claim.eligibleText", {
                          currency: currencySymbol,
                          amount: eligibleReward.toFixed(2),
                        }),
                      }}
                    />
                    <p
                      className="text-xs sm:text-sm text-[#64748B] mt-2 leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: t("customerLookup.claim.minSpend", {
                          currency: currencySymbol,
                          amount: minRewardAmount.toFixed(2),
                        }),
                      }}
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIntentToClaim(false);
                      setShowClaimIntentPopup(false);
                    }}
                    className="w-full sm:w-auto px-4 py-2 rounded-full bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#E2E8F0] text-xs font-medium transition-colors"
                  >
                    {t("customerLookup.claim.noPointsOnly")}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowClaimIntentPopup(false);
                      setShowConfirmClaimPopup(true);
                    }}
                    className="w-full sm:w-auto px-4 py-2 rounded-full bg-[#059669] hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                  >
                    {t("customerLookup.claim.yesProceed")}
                  </button>
                </div>
              </motion.div>
            </div>
          )}

          {showConfirmClaimPopup && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.18 }}
                className="bg-white rounded-lg border border-[#E2E8F0] max-w-md w-full p-6 shadow-xl"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                    <FontAwesomeIcon
                      icon={faMoneyBillWave}
                      className="w-5 h-5 text-[#D97706]"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-semibold text-[#0F172A]">
                      {t("customerLookup.claim.confirmationTitle")}
                    </h3>
                    <p className="text-sm text-[#64748B] mt-1.5 leading-relaxed">
                      {t("customerLookup.claim.confirmText", {
                        currency: currencySymbol,
                        amount: eligibleReward.toFixed(2),
                      })}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIntentToClaim(false);
                      setShowConfirmClaimPopup(false);
                    }}
                    className="w-full sm:w-auto px-4 py-2 rounded-full bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#E2E8F0] text-xs font-medium transition-colors"
                  >
                    {t("customerLookup.claim.noCancel")}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIntentToClaim(true);
                      setShowConfirmClaimPopup(false);
                    }}
                    className="w-full sm:w-auto px-4 py-2 rounded-full bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-semibold transition-colors"
                  >
                    {t("customerLookup.claim.yesClaim")}
                  </button>
                </div>
              </motion.div>
            </div>
          )}

          {showPreviewPopup && previewData && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.18 }}
                className="bg-white rounded-lg border border-[#E2E8F0] max-w-md w-full p-6 shadow-xl"
              >
                <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-indigo-50 border border-indigo-200/80 flex items-center justify-center text-[#4F46E5]">
                      <Receipt className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#0F172A]">
                        {t("customerLookup.preview.title")}
                      </h3>
                      <p className="text-xs text-[#64748B]">
                        {t("customerLookup.preview.subtitle") ||
                          "Review amounts and loyalty points before confirming."}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Structured Summary: Amounts vs Points */}
                <div className="mt-4 space-y-3">
                  <div className="rounded-md bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 space-y-2 text-sm">
                    <div
                      className="flex items-center justify-between gap-2 text-[#0F172A] font-medium"
                      dangerouslySetInnerHTML={{
                        __html: t("customerLookup.preview.amount", {
                          currency: currencySymbol,
                          amount: previewData.originalDollarAmount,
                        }),
                      }}
                    />
                    {previewData.claimed && (
                      <div
                        className="flex items-center justify-between gap-2 text-[#059669] font-medium pt-2 border-t border-[#E2E8F0]"
                        dangerouslySetInnerHTML={{
                          __html: t("customerLookup.preview.claimed", {
                            currency: currencySymbol,
                            amount: previewData.claimedAmount.toFixed(2),
                          }),
                        }}
                      />
                    )}
                  </div>

                  <div className="rounded-md bg-indigo-50/70 border border-indigo-200/80 p-3.5 space-y-2 text-sm">
                    <div
                      className="flex items-center justify-between gap-2 text-[#3730A3] font-semibold"
                      dangerouslySetInnerHTML={{
                        __html: t("customerLookup.preview.points", {
                          points: previewData.claimed
                            ? previewData.adjustedPoints
                            : previewData.earnedPoints,
                        }),
                      }}
                    />
                    {previewData.signupBonus > 0 && (
                      <div
                        className="flex items-center justify-between gap-2 text-[#059669] font-medium pt-2 border-t border-indigo-200/70"
                        dangerouslySetInnerHTML={{
                          __html: t("customerLookup.preview.signupBonus", {
                            bonus: previewData.signupBonus,
                          }),
                        }}
                      />
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setShowPreviewPopup(false);
                      setPreviewData(null);
                    }}
                    className="w-full sm:w-auto px-4 py-2 rounded-full bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#E2E8F0] text-xs font-medium transition-colors"
                  >
                    {t("customerLookup.buttons.cancel")}
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmProcess}
                    disabled={isConfirming}
                    className="w-full sm:w-auto px-5 py-2 rounded-full bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-semibold transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isConfirming && (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    )}
                    <span>
                      {isConfirming
                        ? t("customerLookup.buttons.processing")
                        : t("customerLookup.preview.process")}
                    </span>
                  </button>
                </div>
              </motion.div>
            </div>
          )}

          {isCheckingEligibility && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="bg-white rounded-lg border border-[#E2E8F0] max-w-sm w-full p-6 shadow-xl text-center"
              >
                <div className="w-11 h-11 rounded bg-indigo-50 border border-indigo-200/80 flex items-center justify-center mx-auto mb-3.5 text-[#4F46E5]">
                  <Loader2 className="w-5 h-5 animate-spin" />
                </div>
                <p className="text-base font-semibold text-[#0F172A]">
                  {t("customerLookup.checkingEligibility")}
                </p>
                <p className="text-xs text-[#64748B] mt-1">
                  {t("customerLookup.checkingEligibilitySubtext") ||
                    "Verifying available loyalty rewards for this customer."}
                </p>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-[#0F172A]">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-2 space-y-4">
        {/* A. Shopkeeper Workspace Header */}
        <motion.header
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white rounded-lg border border-[#E2E8F0] px-5 py-4 sm:px-6 sm:py-5"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl font-semibold text-[#0F172A] tracking-tight">
                  {t("customerLookup.header.title") || "Customer Engagement"}
                </h1>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-[#059669] border border-emerald-200/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                  {t("customerLookup.statusActive") || "Active Session"}
                </span>
              </div>
              <p className="text-xs text-[#64748B]">
                {t("customerLookup.header.subtitle") ||
                  "Manage customer lookups, loyalty transactions, and customer invitations."}
              </p>
              <div className="pt-1 flex items-center gap-2 text-xs sm:text-sm text-[#64748B]">
                <Store className="w-4 h-4 text-[#4F46E5] shrink-0" />
                <span>{t("customerLookup.shopName")}:</span>
                <span className="font-semibold text-[#0F172A]">
                  {shopName || t("customerLookup.defaultShopName")}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              {hasReferral && (
                <button
                  type="button"
                  onClick={() => goToOtherApp("referral")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-indigo-50 text-[#3730A3] border border-indigo-200/80 hover:bg-indigo-100/80 transition-colors"
                >
                  <span>
                    {t("customerLookup.nav.goToReferral") || "Go to Referral"}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              )}

              {hasCoupon && (
                <button
                  type="button"
                  onClick={() => goToOtherApp("coupon")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-[#F1F5F9] text-[#0F172A] border border-[#E2E8F0] hover:bg-slate-200/70 transition-colors"
                >
                  <span>
                    {t("customerLookup.nav.goToCoupon") || "Go to Coupon"}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#64748B]" />
                </button>
              )}
            </div>
          </div>
        </motion.header>

        {/* B. Main Interaction Workspace + Workflow Guidance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interaction Cards Grid */}
          <section className="lg:col-span-8 bg-white rounded-lg border border-[#E2E8F0] p-5 sm:p-6">
            <div className="pb-5 border-b border-slate-100">
              <h2 className="text-base font-semibold text-[#0F172A]">
                {t("customerLookup.interaction.title") ||
                  "Customer Interaction"}
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                {t("customerLookup.interaction.subtitle") ||
                  "Scan a customer pass, search existing profiles, or invite a new customer."}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {/* 1. QR Scanner (Primary Recommended Action) */}
              <div className="rounded-md border border-indigo-200 bg-indigo-50/35 p-5 flex flex-col justify-between transition-colors hover:border-indigo-300">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded bg-[#4F46E5] text-white flex items-center justify-center shrink-0">
                      <QrCode className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-100 text-[#3730A3]">
                      <Sparkles className="w-3 h-3" />
                      {t("customerLookup.recommended")}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    {t("customerLookup.cards.quickScan.title")}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                    {t("customerLookup.cards.quickScan.desc")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowScanner(true)}
                  className="mt-5 w-full py-2 px-4 rounded-full bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <QrCode className="w-4 h-4" />
                  <span>{t("customerLookup.cards.quickScan.button")}</span>
                </button>
              </div>

              {/* 2. Phone Lookup */}
              <div className="rounded-md border border-[#E2E8F0] bg-white p-5 flex flex-col justify-between transition-colors hover:border-slate-300">
                <div>
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-10 h-10 rounded bg-[#F1F5F9] text-[#4F46E5] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-[#0F172A]">
                      {t("customerLookup.cards.phone.title")}
                    </h3>
                  </div>

                  <div className="space-y-2.5">
                    <div className="relative">
                      <input
                        type="text"
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) => {
                          let value = e.target.value.replace(/\D/g, "");
                          if (value.length > 10) value = value.slice(0, 10);
                          setPhone(value);
                        }}
                        placeholder={t("customerLookup.cards.phone.placeholder")}
                        maxLength={10}
                        className={`w-full px-3.5 py-2.5 pr-10 rounded-md bg-[#F8FAFC] border text-xs font-medium text-[#0F172A] placeholder:text-slate-400 focus:bg-white outline-none transition-colors ${
                          phone && phone.length !== 10
                            ? "border-red-300 focus:border-[#DC2626]"
                            : "border-[#E2E8F0] focus:border-[#4F46E5]"
                        }`}
                      />
                      {phone.length === 10 && (
                        <CheckCircle2 className="w-4 h-4 text-[#059669] absolute right-3.5 top-1/2 -translate-y-1/2" />
                      )}
                    </div>

                    {phone && phone.length !== 10 && (
                      <div className="flex items-center gap-1.5 text-xs text-[#DC2626]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{t("customerLookup.cards.phone.error")}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <button
                    type="button"
                    onClick={() => handleSearch("phone")}
                    disabled={!phone.trim() || loading.phone}
                    className="w-full py-2 px-4 rounded-full bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-semibold transition-colors disabled:opacity-45 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading.phone ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Search className="w-4 h-4" />
                    )}
                    <span>
                      {loading.phone
                        ? t("customerLookup.buttons.searching")
                        : t("customerLookup.buttons.search")}
                    </span>
                  </button>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {t("customerLookup.cards.phone.note")}
                  </p>
                </div>
              </div>

              {/* 3. Email Lookup */}
              <div className="rounded-md border border-[#E2E8F0] bg-white p-5 flex flex-col justify-between transition-colors hover:border-slate-300">
                <div>
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-10 h-10 rounded bg-[#F1F5F9] text-[#4F46E5] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-[#0F172A]">
                      {t("customerLookup.cards.email.title")}
                    </h3>
                  </div>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("customerLookup.cards.email.placeholder")}
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-medium text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:border-[#4F46E5] outline-none transition-colors"
                  />
                </div>

                <div className="mt-5 space-y-3">
                  <button
                    type="button"
                    onClick={() => handleSearch("email")}
                    disabled={!email.trim() || loading.email}
                    className="w-full py-2 px-4 rounded-full bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-semibold transition-colors disabled:opacity-45 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading.email ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Search className="w-4 h-4" />
                    )}
                    <span>
                      {loading.email
                        ? t("customerLookup.buttons.searching")
                        : t("customerLookup.buttons.search")}
                    </span>
                  </button>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {t("customerLookup.cards.email.note")}
                  </p>
                </div>
              </div>

              {/* 4. Customer Invitation */}
              <div className="rounded-md border border-[#E2E8F0] bg-white p-5 flex flex-col justify-between transition-colors hover:border-slate-300">
                <div>
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-10 h-10 rounded bg-[#F1F5F9] text-[#4F46E5] flex items-center justify-center shrink-0">
                      <Send className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-[#0F172A]">
                      {t("customerLookup.cards.invite.title")}
                    </h3>
                  </div>

                  <input
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder={t("customerLookup.cards.invite.placeholder")}
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-medium text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:border-[#4F46E5] outline-none transition-colors"
                  />
                </div>

                <div className="mt-5 space-y-3">
                  <button
                    type="button"
                    onClick={handleSendInvite}
                    disabled={!inviteEmail.trim() || sendingInvite}
                    className="w-full py-2 px-4 rounded-full bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-semibold transition-colors disabled:opacity-45 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {sendingInvite ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <MailPlus className="w-4 h-4" />
                    )}
                    <span>
                      {sendingInvite
                        ? t("customerLookup.buttons.sending")
                        : t("customerLookup.cards.invite.button")}
                    </span>
                  </button>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {t("customerLookup.cards.invite.note")}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Workflow Guidance Panel */}
          <aside className="lg:col-span-4 bg-white rounded-lg border border-[#E2E8F0] p-5 sm:p-6 space-y-5">
            <div className="pb-4 border-b border-slate-100">
              <h2 className="text-base font-semibold text-[#0F172A]">
                {t("customerLookup.workflow.heading") ||
                  "How Customer Transactions Work"}
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                {t("customerLookup.workflow.subheading") ||
                  "Follow these steps at checkout to look up a customer and record loyalty points."}
              </p>
            </div>

            <ol className="space-y-4">
              {WORKFLOW_STEPS.map(
                ({ step, titleKey, defaultTitle, descKey, defaultDesc, Icon }) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded bg-indigo-50 border border-indigo-200/70 text-[#4F46E5] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-[#4F46E5]">
                          {step}.
                        </span>
                        <h3 className="text-sm font-semibold text-[#0F172A]">
                          {t(titleKey) || defaultTitle}
                        </h3>
                      </div>
                      <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                        {t(descKey) || defaultDesc}
                      </p>
                    </div>
                  </li>
                )
              )}
            </ol>

            <div className="rounded-md bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
              <p className="text-xs text-[#64748B] leading-relaxed">
                {t("customerLookup.workflow.systemNote") ||
                  "Customer profiles, association status, reward eligibility, and loyalty point balances are retrieved directly from the connected loyalty system."}
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* Not Found Dialog */}
      <AnimatePresence>
        {showNotFound && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18 }}
              className="bg-white rounded-lg border border-[#E2E8F0] max-w-md w-full p-6 shadow-xl relative"
            >
              <button
                type="button"
                onClick={() => setShowNotFound(false)}
                aria-label={t("customerLookup.notFound.closeButton")}
                className="absolute top-4 right-4 p-1.5 rounded text-slate-400 hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-start gap-3.5 pr-6">
                <div className="w-10 h-10 rounded bg-red-50 border border-red-200 flex items-center justify-center text-[#DC2626] shrink-0">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-[#0F172A]">
                    {t("customerLookup.notFound.title")}
                  </h2>
                  <p className="text-sm font-medium text-[#0F172A] mt-1.5 leading-relaxed">
                    {t("customerLookup.notFound.message1")}
                  </p>
                  <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                    {t("customerLookup.notFound.message2")}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowNotFound(false)}
                  className="w-full sm:w-auto px-5 py-2 rounded-full bg-[#0F172A] hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
                >
                  {t("customerLookup.notFound.closeButton")}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CustomerLookup;