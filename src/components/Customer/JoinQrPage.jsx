// import React, { useCallback, useEffect, useRef, useState } from "react";
// import { QRCodeSVG } from "qrcode.react";
// import { motion, MotionConfig } from "motion/react";
// import {
//   AlertCircle,
//   Check,
//   Copy,
//   Download,
//   ExternalLink,
//   Layers,
//   Lightbulb,
//   Printer,
//   QrCode,
//   RefreshCw,
//   ScanLine,
//   Share2,
//   Sparkles,
//   Store,
// } from "lucide-react";
// import { API_BASE_URL } from "../../apiConfig";
// import { fetchWithAuth } from "../../auth/fetchWithAuth";

// const HOW_IT_WORKS_STEPS = [
//   {
//     step: "01",
//     title: "Display your QR code",
//     description:
//       "Place it at your counter or share it with customers so it is easy to spot in-store.",
//     icon: QrCode,
//     badgeClass: "bg-indigo-50 text-indigo-700 ring-indigo-200/70",
//   },
//   {
//     step: "02",
//     title: "Customer scans the QR",
//     description:
//       "Customers open your shop's joining page directly from their phone camera.",
//     icon: ScanLine,
//     badgeClass: "bg-violet-50 text-violet-700 ring-violet-200/70",
//   },
//   {
//     step: "03",
//     title: "Customer joins your programs",
//     description:
//       "They choose an available Loyalty, Referral, or Coupon experience to get started.",
//     icon: Sparkles,
//     badgeClass: "bg-blue-50 text-blue-700 ring-blue-200/70",
//   },
// ];

// const HELPFUL_TIPS = [
//   "Place the QR code where customers can easily see it.",
//   "Print it and display it near the billing counter.",
//   "Customers can scan it using their phone camera.",
//   "Keep the QR code clean and unobstructed.",
// ];

// const slugifyShopName = (name) => {
//   if (!name || typeof name !== "string") return "shop-join-qr";
//   const cleaned = name
//     .toLowerCase()
//     .trim()
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/^-+|-+$/g, "");
//   return cleaned ? `${cleaned}-join-qr` : "shop-join-qr";
// };

// const LoadingSkeleton = () => (
//   <div className="space-y-6" aria-busy="true" aria-label="Loading join QR code">
//     {/* Header skeleton */}
//     <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2">
//       <div className="space-y-2">
//         <div className="h-7 w-48 rounded-lg bg-slate-200/80 animate-pulse" />
//         <div className="h-4 w-72 rounded-md bg-slate-200/65 animate-pulse" />
//       </div>
//       <div className="h-8 w-40 rounded-full bg-slate-200/75 animate-pulse" />
//     </div>

//     {/* Two-column QR & actions skeleton */}
//     <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
//       <div className="lg:col-span-6 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xs animate-pulse flex flex-col items-center">
//         <div className="h-4 w-32 rounded bg-slate-200/70 mb-3" />
//         <div className="h-6 w-44 rounded bg-slate-200/80 mb-6" />
//         <div className="h-64 w-64 rounded-2xl bg-slate-200/75 mb-5" />
//         <div className="h-4 w-56 rounded bg-slate-200/65" />
//       </div>

//       <div className="lg:col-span-6 space-y-5">
//         <div className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-xs animate-pulse space-y-4">
//           <div className="h-5 w-32 rounded bg-slate-200/80" />
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
//             {[0, 1, 2, 3].map((idx) => (
//               <div key={idx} className="h-20 rounded-xl bg-slate-200/65" />
//             ))}
//           </div>
//         </div>
//         <div className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-xs animate-pulse space-y-3">
//           <div className="h-4 w-28 rounded bg-slate-200/75" />
//           <div className="h-11 w-full rounded-xl bg-slate-200/65" />
//         </div>
//       </div>
//     </div>
//   </div>
// );

// const ErrorPanel = ({ message, onRetry, isRetrying }) => (
//   <motion.div
//     initial={{ opacity: 0, y: 12 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.3, ease: "easeOut" }}
//     role="alert"
//     className="max-w-xl mx-auto my-8 rounded-2xl bg-white border border-rose-200/80 shadow-sm p-8 text-center"
//   >
//     <div className="mx-auto mb-4 h-12 w-12 rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-100 flex items-center justify-center">
//       <AlertCircle className="w-6 h-6" aria-hidden="true" />
//     </div>
//     <h2 className="text-xl font-bold tracking-tight text-slate-900">
//       Unable to Load Join QR
//     </h2>
//     <p className="mt-2 text-sm text-slate-600 leading-relaxed">{message}</p>
//     <div className="mt-6 flex justify-center">
//       <button
//         type="button"
//         onClick={onRetry}
//         disabled={isRetrying}
//         className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold shadow-xs transition-all duration-150 active:scale-[0.99] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
//       >
//         <RefreshCw
//           className={`w-4 h-4 ${isRetrying ? "animate-spin" : ""}`}
//           aria-hidden="true"
//         />
//         <span>{isRetrying ? "Retrying..." : "Retry"}</span>
//       </button>
//     </div>
//   </motion.div>
// );

// const JoinQrPage = () => {
//   const [joinUrl, setJoinUrl] = useState("");
//   const [companyName, setCompanyName] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [copied, setCopied] = useState(false);
//   const [feedback, setFeedback] = useState("");
//   const activeControllerRef = useRef(null);
//   const copyTimerRef = useRef(null);
//   const feedbackTimerRef = useRef(null);

//   const showTransientFeedback = useCallback((msg) => {
//     setFeedback(msg);
//     if (feedbackTimerRef.current) {
//       clearTimeout(feedbackTimerRef.current);
//     }
//     feedbackTimerRef.current = setTimeout(() => {
//       setFeedback("");
//     }, 2600);
//   }, []);

//   const loadJoinLink = useCallback(async () => {
//     if (activeControllerRef.current) {
//       activeControllerRef.current.abort();
//     }

//     const controller = new AbortController();
//     activeControllerRef.current = controller;

//     try {
//       setLoading(true);
//       setError("");

//       const res = await fetchWithAuth(`${API_BASE_URL}/api/shop/join-link`, {
//         credentials: "include",
//         signal: controller.signal,
//       });

//       if (controller.signal.aborted) return;

//       if (!res.ok) {
//         const body = await res.json().catch(() => ({}));
//         throw new Error(body.error || "Could not load join link");
//       }

//       const data = await res.json();
//       if (controller.signal.aborted) return;

//       const resolvedUrl = typeof data?.joinUrl === "string" ? data.joinUrl.trim() : "";
//       if (!resolvedUrl) {
//         setJoinUrl("");
//         setCompanyName(data?.companyName || "");
//         setError("Your customer join link is not available right now.");
//         return;
//       }

//       setJoinUrl(resolvedUrl);
//       setCompanyName(typeof data?.companyName === "string" ? data.companyName : "");
//     } catch (err) {
//       if (controller.signal.aborted || err?.name === "AbortError") {
//         return;
//       }
//       console.error("JoinQrPage load error:", err);
//       setJoinUrl("");
//       setError("We couldn't load your shop's join QR code. Please try again.");
//     } finally {
//       if (!controller.signal.aborted) {
//         setLoading(false);
//       }
//     }
//   }, []);

//   useEffect(() => {
//     loadJoinLink();

//     return () => {
//       if (activeControllerRef.current) {
//         activeControllerRef.current.abort();
//       }
//       if (copyTimerRef.current) {
//         clearTimeout(copyTimerRef.current);
//       }
//       if (feedbackTimerRef.current) {
//         clearTimeout(feedbackTimerRef.current);
//       }
//     };
//   }, [loadJoinLink]);

//   const copyToClipboard = useCallback(
//     async (text, successLabel = "Copied!") => {
//       if (!text) return false;

//       try {
//         if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
//           await navigator.clipboard.writeText(text);
//           return true;
//         }
//       } catch (err) {
//         console.error("Clipboard writeText failed, trying fallback:", err);
//       }

//       try {
//         const textarea = document.createElement("textarea");
//         textarea.value = text;
//         textarea.setAttribute("readonly", "");
//         textarea.style.position = "fixed";
//         textarea.style.left = "-9999px";
//         document.body.appendChild(textarea);
//         textarea.select();
//         const successful = document.execCommand("copy");
//         document.body.removeChild(textarea);
//         if (!successful) {
//           throw new Error("execCommand copy returned false");
//         }
//         return true;
//       } catch (fallbackErr) {
//         console.error("Clipboard fallback failed:", fallbackErr);
//         showTransientFeedback("Unable to copy automatically. Please copy the link manually.");
//         return false;
//       }
//     },
//     [showTransientFeedback]
//   );

//   const handleCopyLink = useCallback(async () => {
//     if (!joinUrl) return;
//     const ok = await copyToClipboard(joinUrl);
//     if (ok) {
//       setCopied(true);
//       showTransientFeedback("Join link copied to clipboard.");
//       if (copyTimerRef.current) {
//         clearTimeout(copyTimerRef.current);
//       }
//       copyTimerRef.current = setTimeout(() => {
//         setCopied(false);
//       }, 2200);
//     }
//   }, [copyToClipboard, joinUrl, showTransientFeedback]);

//   const handleDownloadSvg = useCallback(() => {
//     if (!joinUrl) return;
//     const svg = document.getElementById("shop-join-qr");
//     if (!svg) {
//       showTransientFeedback("QR graphic is not ready yet.");
//       return;
//     }

//     try {
//       const serializer = new XMLSerializer();
//       let source = serializer.serializeToString(svg);
//       if (!source.match(/^<svg[^>]+xmlns="http\:\/\/www\.w3\.org\/2000\/svg"/)) {
//         source = source.replace(
//           /^<svg/,
//           '<svg xmlns="http://www.w3.org/2000/svg"'
//         );
//       }
//       if (!source.match(/^<svg[^>]+xmlns:xlink="http\:\/\/www\.w3\.org\/1999\/xlink"/)) {
//         source = source.replace(
//           /^<svg/,
//           '<svg xmlns:xlink="http://www.w3.org/1999/xlink"'
//         );
//       }

//       const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
//       const url = URL.createObjectURL(blob);
//       const link = document.createElement("a");
//       link.href = url;
//       link.download = `${slugifyShopName(companyName)}.svg`;
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
//       URL.revokeObjectURL(url);
//       showTransientFeedback("Downloaded SVG QR code.");
//     } catch (err) {
//       console.error("SVG download error:", err);
//       showTransientFeedback("Could not download QR code.");
//     }
//   }, [companyName, joinUrl, showTransientFeedback]);

//   const handlePrintQr = useCallback(() => {
//     if (!joinUrl) return;
//     window.print();
//   }, [joinUrl]);

//   const handleShareLink = useCallback(async () => {
//     if (!joinUrl) return;

//     if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
//       try {
//         await navigator.share({
//           title: companyName ? `${companyName} — Interface Hub` : "Join on Interface Hub",
//           text: companyName
//             ? `Scan or visit this link to join ${companyName} on Interface Hub.`
//             : "Scan or visit this link to join on Interface Hub.",
//           url: joinUrl,
//         });
//         showTransientFeedback("Share sheet opened.");
//         return;
//       } catch (err) {
//         if (err?.name === "AbortError") {
//           return;
//         }
//         console.error("Native share failed, falling back to clipboard:", err);
//       }
//     }

//     const ok = await copyToClipboard(joinUrl);
//     if (ok) {
//       setCopied(true);
//       showTransientFeedback("Share unavailable — join link copied to clipboard.");
//       if (copyTimerRef.current) {
//         clearTimeout(copyTimerRef.current);
//       }
//       copyTimerRef.current = setTimeout(() => {
//         setCopied(false);
//       }, 2200);
//     }
//   }, [companyName, copyToClipboard, joinUrl, showTransientFeedback]);

//   const actionItems = [
//     {
//       key: "copy",
//       label: copied ? "Copied!" : "Copy Join Link",
//       description: copied
//         ? "Link is ready to paste anywhere"
//         : "Copy your customer join URL",
//       icon: copied ? Check : Copy,
//       onClick: handleCopyLink,
//       accent: copied
//         ? "border-emerald-300 bg-emerald-50/70 text-emerald-700"
//         : "border-slate-200/90 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 text-slate-900",
//       iconBox: copied
//         ? "bg-emerald-600 text-white"
//         : "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
//     },
//     {
//       key: "download",
//       label: "Download QR",
//       description: "Save crisp vector SVG for print",
//       icon: Download,
//       onClick: handleDownloadSvg,
//       accent:
//         "border-slate-200/90 bg-white hover:border-violet-300 hover:bg-violet-50/40 text-slate-900",
//       iconBox:
//         "bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white",
//     },
//     {
//       key: "print",
//       label: "Print QR",
//       description: "Open print-ready counter sheet",
//       icon: Printer,
//       onClick: handlePrintQr,
//       accent:
//         "border-slate-200/90 bg-white hover:border-blue-300 hover:bg-blue-50/40 text-slate-900",
//       iconBox:
//         "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
//     },
//     {
//       key: "share",
//       label: "Share Join Link",
//       description: "Send via device share or copy",
//       icon: Share2,
//       onClick: handleShareLink,
//       accent:
//         "border-slate-200/90 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 text-slate-900",
//       iconBox:
//         "bg-slate-100 text-slate-700 group-hover:bg-indigo-600 group-hover:text-white",
//     },
//   ];

//   return (
//     <MotionConfig reducedMotion="user">
//       {/* Dedicated print-only sheet */}
//       {joinUrl && (
//         <div className="hidden print:flex print:flex-col print:items-center print:justify-center print:min-h-screen print:p-8 print:bg-white print:text-slate-900">
//           <div className="text-center max-w-md w-full border border-slate-300 rounded-xl p-8">
//             {/* <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 mb-1">
//               Interface Hub
//             </p> */}
//             <h1 className="text-2xl font-bold text-slate-900">
//               {companyName || "Customer Join QR"}
//             </h1>
//             <p className="mt-2 text-sm text-slate-600">
//               Scan this code with your phone camera to join your shop.
//             </p>
//             <div className="mt-6 inline-flex items-center justify-center p-4 bg-white border border-slate-200 rounded-xl">
//               <QRCodeSVG value={joinUrl} size={280} includeMargin />
//             </div>
//             <p className="mt-5 text-xs text-slate-500 break-all">{joinUrl}</p>
//           </div>
//         </div>
//       )}

//       {/* Interactive dashboard view */}
//       <div className="print:hidden w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//         {loading ? (
//           <LoadingSkeleton />
//         ) : error || !joinUrl ? (
//           <ErrorPanel
//             message={error || "No join link was returned for your shop."}
//             onRetry={loadJoinLink}
//             isRetrying={loading}
//           />
//         ) : (
//           <motion.div
//             initial={{ opacity: 0, y: 12 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
//             className="space-y-6"
//           >
//             {/* A. Page Heading */}
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-1">
//               <div>
//                 <div className="flex items-center gap-2.5">
//                   <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-indigo-600 text-white shadow-xs">
//                     <QrCode className="w-5 h-5" aria-hidden="true" />
//                   </span>
//                   <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
//                     Customer Join QR
//                   </h1>
//                 </div>
//                 <p className="mt-1.5 text-sm sm:text-base text-slate-600">
//                   Help your customers connect with your shop in seconds.
//                 </p>
//               </div>

//               <div className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-emerald-50/90 border border-emerald-200/80 px-3.5 py-1.5 text-xs font-semibold text-emerald-700">
//                 <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
//                 <span>Your join QR is ready</span>
//               </div>
//             </div>

//             {/* B & C. Two-Column Main QR & Actions Layout */}
//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
//               {/* Left Side: Prominent QR Code Display Card */}
//               <motion.section
//                 initial={{ opacity: 0, y: 14 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
//                 aria-label="Customer QR code display"
//                 className="lg:col-span-6 relative overflow-hidden rounded-xl bg-white border border-slate-200/90 shadow-sm p-6 sm:p-8"
//               >
//                 {/* Subtle decorative gradient wash */}
//                 <div
//                   aria-hidden="true"
//                   className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gradient-to-br from-indigo-100/70 via-violet-100/50 to-blue-100/60 blur-2xl"
//                 />

//                 <div className="relative z-10 flex flex-col items-center text-center">
//                   {/* Top bar: Brand + Active status */}
//                   {/* <div className="w-full flex items-center justify-between gap-2 mb-5">
//                     <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
//                       <span className="h-6 w-6 rounded-lg bg-gradient-to-tr from-indigo-600 via-violet-600 to-blue-500 text-white flex items-center justify-center">
//                         <Layers className="w-3.5 h-3.5" aria-hidden="true" />
//                       </span>
//                       <span>Interface Hub</span>
//                     </div>

//                     <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 text-xs font-semibold text-emerald-700">
//                       <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
//                       <span>Active</span>
//                     </span>
//                   </div> */}

//                   {/* Shop / Company Name */}
//                   {companyName && (
//                     <div className="inline-flex items-center gap-2 rounded-full bg-slate-50 border border-slate-200/80 px-3.5 py-1.5 text-sm font-semibold text-slate-800 mb-4 max-w-full">
//                       <Store className="w-4 h-4 text-indigo-600 shrink-0" aria-hidden="true" />
//                       <span className="truncate">{companyName}</span>
//                     </div>
//                   )}

//                   {/* SCAN TO JOIN Label */}
//                   <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 mb-3">
//                     SCAN TO JOIN
//                   </p>

//                   {/* Clean QR Frame */}
//                   <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 shadow-xs ring-4 ring-indigo-50/70">
//                     <QRCodeSVG
//                       id="shop-join-qr"
//                       value={joinUrl}
//                       size={240}
//                       includeMargin
//                       className="block h-auto max-w-full"
//                     />
//                   </div>

//                   {/* Short Scan Instruction */}
//                   <p className="mt-5 text-sm text-slate-600 max-w-xs leading-relaxed">
//                     Scan this code with your phone camera to join your shop.
//                   </p>
//                 </div>
//               </motion.section>

//               {/* Right Side: Action Panel + Join Link Section */}
//               <div className="lg:col-span-6 space-y-6">
//                 <section
//                   aria-label="QR code actions"
//                   className="rounded-xl bg-white border border-slate-200/90 shadow-sm p-6"
//                 >
//                   <div className="flex items-center justify-between gap-2 mb-4">
//                     <div>
//                       <h2 className="text-base font-bold text-slate-900">
//                         QR Actions
//                       </h2>
//                       <p className="text-xs text-slate-500 mt-0.5">
//                         Copy, download, print, or share your customer join link.
//                       </p>
//                     </div>
//                     {feedback && (
//                       <motion.span
//                         initial={{ opacity: 0, scale: 0.96 }}
//                         animate={{ opacity: 1, scale: 1 }}
//                         className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 border border-indigo-200/80 px-2.5 py-1 text-xs font-medium text-indigo-700"
//                         role="status"
//                         aria-live="polite"
//                       >
//                         <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
//                         <span>{feedback}</span>
//                       </motion.span>
//                     )}
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
//                     {actionItems.map((item, index) => {
//                       const IconComp = item.icon;
//                       return (
//                         <motion.button
//                           key={item.key}
//                           type="button"
//                           onClick={item.onClick}
//                           initial={{ opacity: 0, y: 10 }}
//                           animate={{ opacity: 1, y: 0 }}
//                           transition={{
//                             duration: 0.3,
//                             delay: 0.08 + index * 0.05,
//                             ease: [0.22, 1, 0.36, 1],
//                           }}
//                           whileHover={{ y: -2 }}
//                           whileTap={{ scale: 0.985 }}
//                           className={`group text-left rounded-xl border p-4 shadow-2xs transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${item.accent}`}
//                         >
//                           <div className="flex items-start gap-3">
//                             <span
//                               className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 transition-colors duration-150 ${item.iconBox}`}
//                             >
//                               <IconComp className="w-4 h-4" aria-hidden="true" />
//                             </span>
//                             <div className="min-w-0 flex-1">
//                               <p className="text-sm font-semibold leading-snug">
//                                 {item.label}
//                               </p>
//                               <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
//                                 {item.description}
//                               </p>
//                             </div>
//                           </div>
//                         </motion.button>
//                       );
//                     })}
//                   </div>
//                 </section>

//                 {/* D. Join Link Section */}
//                 <section
//                   aria-label="Join link URL"
//                   className="rounded-xl bg-white border border-slate-200/90 shadow-sm p-6"
//                 >
//                   <div className="flex items-center justify-between gap-2 mb-2.5">
//                     <label
//                       htmlFor="join-link-input"
//                       className="text-sm font-bold text-slate-900"
//                     >
//                       Join Link
//                     </label>
//                     <a
//                       href={joinUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
//                     >
//                       <span>Open link</span>
//                       <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
//                     </a>
//                   </div>

//                   <div className="flex items-stretch gap-2">
//                     <input
//                       id="join-link-input"
//                       type="text"
//                       readOnly
//                       value={joinUrl}
//                       onFocus={(e) => e.currentTarget.select()}
//                       className="min-w-0 flex-1 rounded-full border border-slate-200 bg-slate-50/90 px-3.5 py-2 text-xs sm:text-sm font-mono text-slate-700 truncate focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400"
//                     />
//                     <button
//                       type="button"
//                       onClick={handleCopyLink}
//                       aria-label={copied ? "Join link copied" : "Copy join link"}
//                       className="inline-flex items-center justify-center gap-1.5 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1.5 text-xs sm:text-sm font-semibold shadow-2xs transition-colors duration-150 shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
//                     >
//                       {copied ? (
//                         <>
//                           <Check className="w-4 h-4" aria-hidden="true" />
//                           <span>Copied!</span>
//                         </>
//                       ) : (
//                         <>
//                           <Copy className="w-4 h-4" aria-hidden="true" />
//                           <span>Copy</span>
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </section>
//               </div>
//             </div>

//             {/* E. How It Works Section */}
//             <section
//               aria-labelledby="how-it-works-title"
//               className="rounded-xl bg-white border border-slate-200/90 shadow-sm p-6"
//             >
//               <div className="mb-5">
//                 <h2
//                   id="how-it-works-title"
//                   className="text-base sm:text-lg font-bold text-slate-900"
//                 >
//                   How it works
//                 </h2>
//                 <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
//                   A simple flow from counter display to customer sign-up.
//                 </p>
//               </div>

//               <div className="relative grid grid-cols-1 md:grid-cols-3 gap-5">
//                 {/* Connecting line on desktop */}
//                 <div
//                   aria-hidden="true"
//                   className="hidden md:block absolute top-6 left-[16.66%] right-[16.66%] h-0.5 bg-gradient-to-r from-indigo-200 via-violet-200 to-blue-200"
//                 />

//                 {HOW_IT_WORKS_STEPS.map((item) => {
//                   const StepIcon = item.icon;
//                   return (
//                     <div
//                       key={item.step}
//                       className="relative z-10 rounded-xl bg-slate-50/70 border border-slate-200/75 p-4"
//                     >
//                       <div className="flex items-center justify-between gap-2 mb-3">
//                         <span
//                           className={`h-11 w-11 rounded-full ring-1 flex items-center justify-center bg-white ${item.badgeClass}`}
//                         >
//                           <StepIcon className="w-5 h-5" aria-hidden="true" />
//                         </span>
//                         <span className="text-xs font-bold tracking-wider text-slate-400">
//                           STEP {item.step}
//                         </span>
//                       </div>
//                       <h3 className="text-sm font-bold text-slate-900">
//                         {item.title}
//                       </h3>
//                       <p className="mt-1 text-xs text-slate-600 leading-relaxed">
//                         {item.description}
//                       </p>
//                     </div>
//                   );
//                 })}
//               </div>
//             </section>

//             {/* F. Helpful Tips */}
//             <section
//               aria-labelledby="helpful-tips-title"
//               className="rounded-xl bg-gradient-to-r from-indigo-50/70 via-violet-50/50 to-blue-50/70 border border-indigo-200/60 p-6"
//             >
//               <div className="flex items-center gap-2 mb-3.5">
//                 <span className="h-8 w-8 rounded-full bg-white text-indigo-600 ring-1 ring-indigo-200/70 flex items-center justify-center">
//                   <Lightbulb className="w-4 h-4" aria-hidden="true" />
//                 </span>
//                 <h2
//                   id="helpful-tips-title"
//                   className="text-base font-bold text-slate-900"
//                 >
//                   Helpful tips for best results
//                 </h2>
//               </div>

//               <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                 {HELPFUL_TIPS.map((tip) => (
//                   <li
//                     key={tip}
//                     className="flex items-start gap-2.5 rounded-md bg-white/85 border border-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-700"
//                   >
//                     <span
//                       aria-hidden="true"
//                       className="mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-600 shrink-0"
//                     />
//                     <span>{tip}</span>
//                   </li>
//                 ))}
//               </ul>
//             </section>
//           </motion.div>
//         )}
//       </div>
//     </MotionConfig>
//   );
// };

// export default JoinQrPage;









import React, { useCallback, useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { motion, MotionConfig } from "motion/react";
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  ExternalLink,
  Lightbulb,
  Printer,
  QrCode,
  RefreshCw,
  ScanLine,
  Share2,
  Sparkles,
  Store,
} from "lucide-react";
import { API_BASE_URL } from "../../apiConfig";
import { fetchWithAuth } from "../../auth/fetchWithAuth";

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Display your QR code",
    description:
      "Place it at your counter or share it with customers so it is easy to spot in-store.",
    icon: QrCode,
    badgeClass: "bg-indigo-50 text-indigo-700 ring-indigo-200/80",
  },
  {
    step: "02",
    title: "Customer scans the QR",
    description:
      "Customers open your shop's joining page directly from their phone camera.",
    icon: ScanLine,
    badgeClass: "bg-violet-50 text-violet-700 ring-violet-200/80",
  },
  {
    step: "03",
    title: "Customer joins your programs",
    description:
      "They choose an available Loyalty, Referral, or Coupon experience to get started.",
    icon: Sparkles,
    badgeClass: "bg-blue-50 text-blue-700 ring-blue-200/80",
  },
];

const HELPFUL_TIPS = [
  "Place the QR code where customers can easily see it.",
  "Print it and display it near the billing counter.",
  "Customers can scan it using their phone camera.",
  "Keep the QR code clean and unobstructed.",
];

const slugifyShopName = (name) => {
  if (!name || typeof name !== "string") return "shop-join-qr";
  const cleaned = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned ? `${cleaned}-join-qr` : "shop-join-qr";
};

const LoadingSkeleton = () => (
  <div
    className="space-y-6"
    aria-busy="true"
    aria-label="Loading join QR code"
  >
    <div className="flex flex-col justify-between gap-4 pb-2 sm:flex-row sm:items-center">
      <div className="space-y-2">
        <div className="h-7 w-48 animate-pulse rounded-lg bg-slate-200/80" />
        <div className="h-4 w-72 animate-pulse rounded-md bg-slate-200/65" />
      </div>
      <div className="h-8 w-40 animate-pulse rounded-full bg-indigo-100/80" />
    </div>

    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="flex animate-pulse flex-col items-center rounded-xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-8 lg:col-span-6">
        <div className="mb-3 h-4 w-32 rounded bg-slate-200/70" />
        <div className="mb-6 h-6 w-44 rounded bg-slate-200/80" />
        <div className="mb-5 h-64 w-64 rounded-2xl bg-slate-200/75" />
        <div className="h-4 w-56 rounded bg-slate-200/65" />
      </div>

      <div className="space-y-5 lg:col-span-6">
        <div className="animate-pulse space-y-4 rounded-xl border border-slate-200/90 bg-white p-6 shadow-card">
          <div className="h-5 w-32 rounded bg-slate-200/80" />
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="h-20 rounded-xl bg-slate-200/65" />
            ))}
          </div>
        </div>
        <div className="animate-pulse space-y-3 rounded-xl border border-slate-200/90 bg-white p-6 shadow-card">
          <div className="h-4 w-28 rounded bg-slate-200/75" />
          <div className="h-11 w-full rounded-xl bg-slate-200/65" />
        </div>
      </div>
    </div>
  </div>
);

const ErrorPanel = ({ message, onRetry, isRetrying }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
    role="alert"
    className="mx-auto my-8 max-w-xl rounded-xl border border-rose-200/90 bg-white p-8 text-center shadow-card"
  >
    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-700 ring-1 ring-rose-200/80">
      <AlertCircle className="h-6 w-6" aria-hidden="true" />
    </div>
    <h2 className="text-xl font-bold tracking-tight text-slate-900">
      Unable to Load Join QR
    </h2>
    <p className="mt-2 text-sm leading-relaxed text-slate-600">{message}</p>
    <div className="mt-6 flex justify-center">
      <button
        type="button"
        onClick={onRetry}
        disabled={isRetrying}
        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-card transition-all duration-150 hover:bg-indigo-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
      >
        <RefreshCw
          className={`h-4 w-4 ${isRetrying ? "animate-spin" : ""}`}
          aria-hidden="true"
        />
        <span>{isRetrying ? "Retrying..." : "Retry"}</span>
      </button>
    </div>
  </motion.div>
);

const JoinQrPage = () => {
  const [joinUrl, setJoinUrl] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState("");
  const activeControllerRef = useRef(null);
  const copyTimerRef = useRef(null);
  const feedbackTimerRef = useRef(null);

  const showTransientFeedback = useCallback((msg) => {
    setFeedback(msg);
    if (feedbackTimerRef.current) {
      clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = setTimeout(() => {
      setFeedback("");
    }, 2600);
  }, []);

  const loadJoinLink = useCallback(async () => {
    if (activeControllerRef.current) {
      activeControllerRef.current.abort();
    }

    const controller = new AbortController();
    activeControllerRef.current = controller;

    try {
      setLoading(true);
      setError("");

      const res = await fetchWithAuth(`${API_BASE_URL}/api/shop/join-link`, {
        credentials: "include",
        signal: controller.signal,
      });

      if (controller.signal.aborted) return;

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Could not load join link");
      }

      const data = await res.json();
      if (controller.signal.aborted) return;

      const resolvedUrl =
        typeof data?.joinUrl === "string" ? data.joinUrl.trim() : "";
      if (!resolvedUrl) {
        setJoinUrl("");
        setCompanyName(data?.companyName || "");
        setError("Your customer join link is not available right now.");
        return;
      }

      setJoinUrl(resolvedUrl);
      setCompanyName(
        typeof data?.companyName === "string" ? data.companyName : "",
      );
    } catch (err) {
      if (controller.signal.aborted || err?.name === "AbortError") {
        return;
      }
      console.error("JoinQrPage load error:", err);
      setJoinUrl("");
      setError("We couldn't load your shop's join QR code. Please try again.");
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    loadJoinLink();

    return () => {
      if (activeControllerRef.current) {
        activeControllerRef.current.abort();
      }
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      if (feedbackTimerRef.current) {
        clearTimeout(feedbackTimerRef.current);
      }
    };
  }, [loadJoinLink]);

  const copyToClipboard = useCallback(
    async (text) => {
      if (!text) return false;

      try {
        if (
          navigator.clipboard &&
          typeof navigator.clipboard.writeText === "function"
        ) {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch (err) {
        console.error("Clipboard writeText failed, trying fallback:", err);
      }

      try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        const successful = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (!successful) {
          throw new Error("execCommand copy returned false");
        }
        return true;
      } catch (fallbackErr) {
        console.error("Clipboard fallback failed:", fallbackErr);
        showTransientFeedback(
          "Unable to copy automatically. Please copy the link manually.",
        );
        return false;
      }
    },
    [showTransientFeedback],
  );

  const handleCopyLink = useCallback(async () => {
    if (!joinUrl) return;
    const ok = await copyToClipboard(joinUrl);
    if (ok) {
      setCopied(true);
      showTransientFeedback("Join link copied to clipboard.");
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2200);
    }
  }, [copyToClipboard, joinUrl, showTransientFeedback]);

  const handleDownloadSvg = useCallback(() => {
    if (!joinUrl) return;
    const svg = document.getElementById("shop-join-qr");
    if (!svg) {
      showTransientFeedback("QR graphic is not ready yet.");
      return;
    }

    try {
      const serializer = new XMLSerializer();
      let source = serializer.serializeToString(svg);
      if (!source.match(/^<svg[^>]+xmlns="http\:\/\/www\.w3\.org\/2000\/svg"/)) {
        source = source.replace(
          /^<svg/,
          '<svg xmlns="http://www.w3.org/2000/svg"',
        );
      }
      if (
        !source.match(
          /^<svg[^>]+xmlns:xlink="http\:\/\/www\.w3\.org\/1999\/xlink"/,
        )
      ) {
        source = source.replace(
          /^<svg/,
          '<svg xmlns:xlink="http://www.w3.org/1999/xlink"',
        );
      }

      const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${slugifyShopName(companyName)}.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showTransientFeedback("Downloaded SVG QR code.");
    } catch (err) {
      console.error("SVG download error:", err);
      showTransientFeedback("Could not download QR code.");
    }
  }, [companyName, joinUrl, showTransientFeedback]);

  const handlePrintQr = useCallback(() => {
    if (!joinUrl) return;
    window.print();
  }, [joinUrl]);

  const handleShareLink = useCallback(async () => {
    if (!joinUrl) return;

    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      try {
        await navigator.share({
          title: companyName
            ? `${companyName} — Interface Hub`
            : "Join on Interface Hub",
          text: companyName
            ? `Scan or visit this link to join ${companyName} on Interface Hub.`
            : "Scan or visit this link to join on Interface Hub.",
          url: joinUrl,
        });
        showTransientFeedback("Share sheet opened.");
        return;
      } catch (err) {
        if (err?.name === "AbortError") {
          return;
        }
        console.error("Native share failed, falling back to clipboard:", err);
      }
    }

    const ok = await copyToClipboard(joinUrl);
    if (ok) {
      setCopied(true);
      showTransientFeedback("Share unavailable — join link copied to clipboard.");
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2200);
    }
  }, [companyName, copyToClipboard, joinUrl, showTransientFeedback]);

  const actionItems = [
    {
      key: "copy",
      label: copied ? "Copied!" : "Copy Join Link",
      description: copied
        ? "Link is ready to paste anywhere"
        : "Copy your customer join URL",
      icon: copied ? Check : Copy,
      onClick: handleCopyLink,
      accent: copied
        ? "border-emerald-300 bg-emerald-50/80 text-emerald-800"
        : "border-slate-200/90 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 text-slate-900",
      iconBox: copied
        ? "bg-emerald-600 text-white"
        : "bg-indigo-50 text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white",
    },
    {
      key: "download",
      label: "Download QR",
      description: "Save crisp vector SVG for print",
      icon: Download,
      onClick: handleDownloadSvg,
      accent:
        "border-slate-200/90 bg-white hover:border-violet-300 hover:bg-violet-50/40 text-slate-900",
      iconBox:
        "bg-violet-50 text-violet-700 group-hover:bg-violet-600 group-hover:text-white",
    },
    {
      key: "print",
      label: "Print QR",
      description: "Open print-ready counter sheet",
      icon: Printer,
      onClick: handlePrintQr,
      accent:
        "border-slate-200/90 bg-white hover:border-blue-300 hover:bg-blue-50/40 text-slate-900",
      iconBox:
        "bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white",
    },
    {
      key: "share",
      label: "Share Join Link",
      description: "Send via device share or copy",
      icon: Share2,
      onClick: handleShareLink,
      accent:
        "border-slate-200/90 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 text-slate-900",
      iconBox:
        "bg-slate-100 text-slate-700 group-hover:bg-indigo-600 group-hover:text-white",
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      {/* Dedicated print-only sheet */}
      {joinUrl && (
        <div className="hidden print:flex print:min-h-screen print:flex-col print:items-center print:justify-center print:bg-white print:p-8 print:text-slate-900">
          <div className="w-full max-w-md rounded-xl border border-slate-300 p-8 text-center">
            <h1 className="text-lg font-bold text-slate-900">
              {companyName || "Customer Join QR"}
            </h1>
            <p className="mt-2 text-xs text-slate-600">
              Scan this code with your phone camera to join your shop.
            </p>
            <div className="mt-6 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-4">
              <QRCodeSVG value={joinUrl} size={280} includeMargin />
            </div>
            <p className="mt-5 break-all text-xs text-slate-500">{joinUrl}</p>
          </div>
        </div>
      )}

      {/* Interactive dashboard view */}
      <div className="mx-auto w-full max-w-7xl px-4 py-2 print:hidden sm:px-4">
        {loading ? (
          <LoadingSkeleton />
        ) : error || !joinUrl ? (
          <ErrorPanel
            message={error || "No join link was returned for your shop."}
            onRetry={loadJoinLink}
            isRetrying={loading}
          />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {/* Page Heading */}
            <div className="flex flex-col justify-between gap-4 pb-1 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded bg-indigo-600 text-white shadow-card">
                    <QrCode className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h1 className="text-lg font-bold tracking-tight text-slate-900">
                    Customer Join QR
                  </h1>
                </div>
                <p className="mt-1.5 text-xs text-slate-600">
                  Help your customers connect with your shop in seconds.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 self-start rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3.5 py-1 text-xs font-semibold text-emerald-700 sm:self-auto">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-600"
                  aria-hidden="true"
                />
                <span>Your join QR is ready</span>
              </div>
            </div>

            {/* Two-Column Main QR & Actions Layout */}
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              {/* Left Side: Prominent QR Code Display Card */}
              <motion.section
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                aria-label="Customer QR code display"
                className="relative overflow-hidden rounded-lg border border-slate-200/90 bg-white p-6 shadow-card sm:p-8 lg:col-span-6"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gradient-to-br from-indigo-100/70 via-violet-100/50 to-blue-100/60 blur-2xl"
                />

                <div className="relative z-10 flex flex-col items-center text-center">
                  {companyName && (
                    <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-800">
                      <Store
                        className="h-4 w-4 shrink-0 text-indigo-700"
                        aria-hidden="true"
                      />
                      <span className="truncate">{companyName}</span>
                    </div>
                  )}

                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-indigo-700">
                    SCAN TO JOIN
                  </p>

                  <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-card ring-4 ring-indigo-50/80 sm:p-5">
                    <QRCodeSVG
                      id="shop-join-qr"
                      value={joinUrl}
                      size={240}
                      includeMargin
                      className="block h-auto max-w-full"
                    />
                  </div>

                  <p className="mt-5 max-w-xs text-xs leading-relaxed text-slate-600">
                    Scan this code with your phone camera to join your shop.
                  </p>
                </div>
              </motion.section>

              {/* Right Side: Action Panel + Join Link Section */}
              <div className="space-y-6 lg:col-span-6">
                <section
                  aria-label="QR code actions"
                  className="rounded-lg border border-slate-200/90 bg-white p-6 shadow-card"
                >
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div>
                      <h2 className="text-sm font-bold text-slate-900">
                        QR Actions
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Copy, download, print, or share your customer join link.
                      </p>
                    </div>
                    {feedback && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-1 rounded-md border border-indigo-200/80 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700"
                        role="status"
                        aria-live="polite"
                      >
                        <Check
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feedback}</span>
                      </motion.span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {actionItems.map((item, index) => {
                      const IconComp = item.icon;
                      return (
                        <motion.button
                          key={item.key}
                          type="button"
                          onClick={item.onClick}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.3,
                            delay: 0.08 + index * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.985 }}
                          className={`group cursor-pointer rounded-md border p-4 text-left shadow-card transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${item.accent}`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded transition-colors duration-150 ${item.iconBox}`}
                            >
                              <IconComp className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold leading-snug">
                                {item.label}
                              </p>
                              <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </section>

                {/* Join Link Section */}
                <section
                  aria-label="Join link URL"
                  className="rounded-lg border border-slate-200/90 bg-white p-6 shadow-card"
                >
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <label
                      htmlFor="join-link-input"
                      className="text-sm font-bold text-slate-900"
                    >
                      Join Link
                    </label>
                    <a
                      href={joinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:text-indigo-800"
                    >
                      <span>Open link</span>
                      <ExternalLink
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>

                  <div className="flex items-stretch gap-2">
                    <input
                      id="join-link-input"
                      type="text"
                      readOnly
                      value={joinUrl}
                      onFocus={(e) => e.currentTarget.select()}
                      className="min-w-0 flex-1 truncate rounded-full border border-slate-200 bg-slate-50/90 px-3.5 py-2 font-mono text-xs text-slate-700 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 sm:text-sm"
                    />
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      aria-label={copied ? "Join link copied" : "Copy join link"}
                      className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md bg-indigo-600 px-4 py-1 text-xs font-semibold text-white shadow-card transition-colors duration-150 hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:text-sm"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </section>
              </div>
            </div>

            {/* How It Works Section */}
            <section
              aria-labelledby="how-it-works-title"
              className="rounded-lg border border-slate-200/90 bg-white p-6 shadow-card"
            >
              <div className="mb-5">
                <h2
                  id="how-it-works-title"
                  className="text-sm font-bold text-slate-900"
                >
                  How it works
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  A simple flow from counter display to customer sign-up.
                </p>
              </div>

              <div className="relative grid grid-cols-1 gap-5 md:grid-cols-3">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-6 left-[16.66%] right-[16.66%] hidden h-0.5 bg-gradient-to-r from-indigo-200 via-violet-200 to-blue-200 md:block"
                />

                {HOW_IT_WORKS_STEPS.map((item) => {
                  const StepIcon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="relative z-10 rounded-md border border-slate-200/80 bg-slate-50/70 p-4"
                    >
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span
                          className={`flex h-11 w-11 items-center justify-center rounded bg-white ring-1 ${item.badgeClass}`}
                        >
                          <StepIcon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-bold tracking-wider text-slate-400">
                          STEP {item.step}
                        </span>
                      </div>
                      <h3 className="text-xs font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Helpful Tips */}
            <section
              aria-labelledby="helpful-tips-title"
              className="rounded-lg border border-indigo-200/70 bg-gradient-to-r from-indigo-50/70 via-violet-50/50 to-blue-50/70 p-6 shadow-card"
            >
              <div className="mb-3.5 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded bg-white text-indigo-700 ring-1 ring-indigo-200/80">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2
                  id="helpful-tips-title"
                  className="text-sm font-bold text-slate-900"
                >
                  Helpful tips for best results
                </h2>
              </div>

              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {HELPFUL_TIPS.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2.5 rounded-md border border-white bg-white/85 px-3.5 py-2.5 text-xs text-slate-700 sm:text-sm"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>
          </motion.div>
        )}
      </div>
    </MotionConfig>
  );
};

export default JoinQrPage;