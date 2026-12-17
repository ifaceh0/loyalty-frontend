// import React, { useEffect, useRef, useState } from "react";
// import { BrowserMultiFormatReader, NotFoundException } from "@zxing/library";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import {
//   faCheckCircle,
//   faExclamationTriangle,
//   faXmark,
//   faArrowRotateLeft,
//   faDollarSign,
//   faMoneyBillWave,
//   faQrcode,
//   faUser,
//   faCoins,
//   faIdCard,
//   faCameraRotate,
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

// const QrScanner = ({ onClose }) => {
//   const { t } = useTranslation();

//   const videoRef = useRef(null);
//   const codeReader = useRef(null);
//   const hasScannedRef = useRef(false);

//   const [scannedData, setScannedData] = useState(null);
//   const [error, setError] = useState(null);
//   const [guidance, setGuidance] = useState(t("qrScanner.guidance.scanning"));
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isConfirming, setIsConfirming] = useState(false);
//   const [successAnimation, setSuccessAnimation] = useState(false);
//   const [associated, setAssociated] = useState(true);
//   const [showErrorPopup, setShowErrorPopup] = useState(false);
//   const [showSuccessPopup, setShowSuccessPopup] = useState(false);
//   const [successTitle, setSuccessTitle] = useState(t("qrScanner.success.title"));
//   const [successMessage, setSuccessMessage] = useState("");
//   const [successIconColor, setSuccessIconColor] = useState(INFO_COLOR);
//   const [eligibleReward, setEligibleReward] = useState(0);
//   const [purchaseAmount, setPurchaseAmount] = useState("");
//   const [showClaimIntentPopup, setShowClaimIntentPopup] = useState(false);
//   const [minRewardAmount, setMinRewardAmount] = useState(0);
//   const [intentToClaim, setIntentToClaim] = useState(false);
//   const [showPreviewPopup, setShowPreviewPopup] = useState(false);
//   const [previewData, setPreviewData] = useState(null);
//   const [videoDevices, setVideoDevices] = useState([]);
//   const [currentDeviceId, setCurrentDeviceId] = useState(null);
//   const [showSwitchButton, setShowSwitchButton] = useState(false);
//   const country = localStorage.getItem("country");
//   const currencySymbol = getCurrencySymbol(country);

//   const [claimedUsers, setClaimedUsers] = useState(() => {
//     const saved = localStorage.getItem("claimedUsers");
//     const parsedSaved = saved ? JSON.parse(saved) : [];
//     const now = Date.now();
//     const oneHour = 60 * 60 * 1000;
//     return parsedSaved.filter((entry) => now - entry.timestamp < oneHour);
//   });

//   const [isCheckingEligibility, setIsCheckingEligibility] = useState(false);
//   const [showConfirmClaimPopup, setShowConfirmClaimPopup] = useState(false);

//   const isPopupOpen = showErrorPopup || showSuccessPopup || showClaimIntentPopup || showPreviewPopup || showConfirmClaimPopup || isCheckingEligibility;

//   useEffect(() => {
//     localStorage.setItem("claimedUsers", JSON.stringify(claimedUsers));
//   }, [claimedUsers]);

//   const playBeep = () => {
//     const context = new AudioContext();
//     const oscillator = context.createOscillator();
//     oscillator.type = "sine";
//     oscillator.frequency.setValueAtTime(1000, context.currentTime);
//     oscillator.connect(context.destination);
//     oscillator.start();
//     oscillator.stop(context.currentTime + 0.2);
//   };

//   const playErrorSound = () => {
//     const context = new AudioContext();
//     const oscillator = context.createOscillator();
//     oscillator.type = "sawtooth";
//     oscillator.frequency.setValueAtTime(400, context.currentTime);
//     oscillator.connect(context.destination);
//     oscillator.start();
//     oscillator.stop(context.currentTime + 0.4);
//   };

//   const validateShopMatch = (parsed) => {
//     const scannedShopId = parsed.shopId;
//     const loggedInShopId = localStorage.getItem("id");
//     return String(scannedShopId) === String(loggedInShopId);
//   };

//   const checkCameraPermission = async () => {
//     try {
//       const permission = await navigator.permissions.query({ name: "camera" });

//       if (permission.state === "denied") {
//         setError("Camera permission denied. Please enable it in browser settings.");
//         setShowErrorPopup(true);
//         return false;
//       }

//       return true;
//     } catch {
//       return true;
//     }
//   };

//   const handleQrScan = async (parsed) => {
//     if (hasScannedRef.current) return;

//     if (!validateShopMatch(parsed)) {
//       hasScannedRef.current = true;
//       setError(t("qrScanner.errors.wrongShop"));
//       setShowErrorPopup(true);
//       playErrorSound();
//       return;
//     }

//     hasScannedRef.current = true;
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
//         const errData = await res.json();
//         throw new Error(errData.message || t("qrScanner.errors.verificationFailed"));
//       }

//       const verified = await res.json();
//       const fullData = { ...parsed, ...verified };
//       setScannedData(fullData);
//       setAssociated(verified.associated ?? true);
//       setGuidance(t("qrScanner.guidance.enterAmount"));

//       setIsCheckingEligibility(true);
//       await checkRewardEligibility(fullData.userId, parsed.shopId);
//       setIsCheckingEligibility(false);

//     } catch (e) {
//       setError(t("qrScanner.errors.invalidQr"));
//       setShowErrorPopup(true);
//     }
//   };

//   const checkRewardEligibility = async (userId, shopId) => {
//     if (!userId || !shopId) {
//       console.error("Missing userId or shopId for eligibility check");
//       return;
//     }

//     try {
//       const url = `${API_BASE_URL}/api/qrcode/check-eligible?userId=${userId}&shopId=${shopId}`;
//       console.log("Eligibility URL:", url);
//       const res = await fetchWithAuth(url, {
//         credentials: "include",
//       });

//       if (!res.ok) {
//         const errText = await res.text();
//         throw new Error(errText || "Eligibility check failed");
//       }

//       const eligibility = await res.json();
//       console.log("Eligibility Response:", eligibility);
//       setEligibleReward(eligibility.eligibleAmount || 0);
//       setMinRewardAmount(eligibility.minRewardAmount || 0);
//       if (eligibility.eligibleAmount > 0) {
//         setShowClaimIntentPopup(true);
//       }
//     } catch (e) {
//       console.error("Eligibility check error:", e);
//       setError(e.message);
//       setShowErrorPopup(true);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);

//     const original = parseFloat(purchaseAmount);
//     if (isNaN(original) || original <= 0) {
//       setError(t("qrScanner.validation.amountPositive", { currency: currencySymbol }));
//       setShowErrorPopup(true);
//       return;
//     }

//     if (intentToClaim && original < minRewardAmount) {
//       setError(t("qrScanner.validation.minAmount", { currency: currencySymbol, amount: minRewardAmount.toFixed(2) }));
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
//           dollarAmount: Math.round(original),
//           intentToClaim: intentToClaim,
//         }),
//       });

//       if (!res.ok) {
//         const errText = await res.text();
//         throw new Error(errText || t("qrScanner.errors.calculationFailed"));
//       }

//       const previewResult = await res.json();
//       console.log("Preview Result:", previewResult);

//       setPreviewData(previewResult);
//       setSuccessAnimation(true);
//       setTimeout(() => setSuccessAnimation(false), 1000);
//       setShowPreviewPopup(true);
//     } catch (e) {
//       console.error("Submit Error:", e);
//       setError(e.message || t("qrScanner.errors.processFailed"));
//       setShowErrorPopup(true);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleConfirmProcess = async () => {
//     if (!previewData || !scannedData) {
//       setError(t("qrScanner.errors.invalidPreview"));
//       setShowErrorPopup(true);
//       setShowPreviewPopup(false);
//       return;
//     }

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
//           intentToClaim: intentToClaim,
//         }),
//       });

//       if (!res.ok) {
//         const errText = await res.text();
//         throw new Error(errText || t("qrScanner.errors.processFailed"));
//       }

//       const result = await res.json();
//       console.log("Process Success:", result);

//       setScannedData((prev) => ({
//         ...prev,
//         verifiedBalance: result.newBalance,
//       }));

//       setSuccessTitle(t("qrScanner.success.title"));
//       setSuccessMessage(
//         result.claimed
//           ? t("qrScanner.success.claimed", {
//               currency: currencySymbol,
//               claimed: result.claimedAmount.toFixed(2),
//               net: result.adjustedDollarAmount,
//               points: result.adjustedPoints,
//               balance: result.newBalance,
//             })
//           : t("qrScanner.success.normal", {
//               currency: currencySymbol,
//               amount: (result.adjustedDollarAmount || previewData.originalDollarAmount).toFixed(2),
//               points: result.adjustedPoints || result.earnedPoints,
//               balance: result.newBalance,
//               signupBonusText: result.signupBonusAdded > 0
//                 ? t("qrScanner.success.signupBonusText", { bonus: result.signupBonusAdded })
//                 : "",
//             })
//       );
//       setSuccessIconColor(SUCCESS_COLOR);
//       setShowSuccessPopup(true);
//       setShowPreviewPopup(false);
//       setPreviewData(null);
//       setPurchaseAmount("");
//     } catch (e) {
//       console.error("Confirm Error:", e);
//       setError(e.message || t("qrScanner.errors.confirmFailed"));
//       setShowErrorPopup(true);
//       setShowPreviewPopup(false);
//     } finally {
//       setIsConfirming(false);        
//     }
//   };

//   // const stopCamera = () => {
//   //   if (codeReader.current) {
//   //     codeReader.current.reset();
//   //   }
//   //   if (videoRef.current && videoRef.current.srcObject) {
//   //     const stream = videoRef.current.srcObject;
//   //     stream.getTracks().forEach((track) => {
//   //       if (track.kind === "video") {
//   //         track.applyConstraints({ advanced: [{ torch: false }] }).catch(() => {});
//   //         track.stop();
//   //       }
//   //     });
//   //     videoRef.current.srcObject = null;
//   //   }
//   // };
//   const stopCamera = () => {
//     try {
//       if (videoRef.current && videoRef.current.srcObject) {
//         const stream = videoRef.current.srcObject;
//         const tracks = stream.getTracks();

//         tracks.forEach(async (track) => {
//           try {
//             const capabilities = track.getCapabilities();

//             // turn off torch if supported
//             if (capabilities.torch) {
//               await track.applyConstraints({
//                 advanced: [{ torch: false }]
//               });
//             }
//           } catch (err) {
//             console.warn("Torch disable failed:", err);
//           }

//           track.stop();
//         });

//         videoRef.current.srcObject = null;
//       }

//       if (codeReader.current) {
//         codeReader.current.reset();
//       }

//     } catch (error) {
//       console.error("Error stopping camera:", error);
//     }
//   };

//   const startCamera = async () => {
//     const allowed = await checkCameraPermission();
//     if (!allowed) return;

//     stopCamera();
//     codeReader.current = new BrowserMultiFormatReader();
//     try {
//       let devices = await codeReader.current.listVideoInputDevices();
//       if (!devices.length) {
//         setError(t("qrScanner.errors.noCamera"));
//         setGuidance(t("qrScanner.errors.permission"));
//         setShowErrorPopup(true);
//         return;
//       }

//       if (videoDevices.length === 0) {
//         setVideoDevices(devices);
//         // setShowSwitchButton(devices.length > 1);
//       }

//       // const preferredDevice =
//       //   devices.find((device) => /back|rear/i.test(device.label)) || devices[0];
//       const preferredDevice =
//         currentDeviceId
//           ? devices.find((d) => d.deviceId === currentDeviceId) || devices[0]
//           : devices.find((device) => /back|rear/i.test(device.label)) || devices[0];

//       const selectedDeviceId = preferredDevice.deviceId;

//       setCurrentDeviceId(selectedDeviceId);

//       setGuidance(t("qrScanner.guidance.scanning"));

//       const stream = await navigator.mediaDevices.getUserMedia({
//         video: { deviceId: { exact: selectedDeviceId } },
//       });
//       videoRef.current.srcObject = stream;

//       await new Promise((resolve) => {
//         videoRef.current.onloadeddata = resolve;
//       });

//       const videoTrack = stream.getVideoTracks()[0];
//       if (videoTrack) {
//         videoTrack.applyConstraints({ advanced: [{ torch: true }] }).catch(() => {});
//       }

//       codeReader.current.decodeFromVideoDevice(
//         preferredDevice.deviceId,
//         videoRef.current,
//         async (result, err) => {
//           if (result && !hasScannedRef.current) {
//             try {
//               const parsed = JSON.parse(result.getText());
//               await handleQrScan(parsed);
//               stopCamera();
//             } catch (e) {
//               hasScannedRef.current = true;
//               setError(t("qrScanner.errors.invalidFormat"));
//               setShowErrorPopup(true);
//               stopCamera();
//             }
//           }
//           if (err && !(err instanceof NotFoundException)) {
//             console.error("Error during scanning:", err);
//             setError(t("qrScanner.errors.scanError"));
//             setShowErrorPopup(true);
//             stopCamera();
//           }
//         }
//       );
//     } catch (error) {
//       console.error("Camera initialization error:", error);
//       setError(t("qrScanner.errors.cameraDenied"));
//       setShowErrorPopup(true);
//     }
//   };

//   const switchCamera = async () => {
//     if (videoDevices.length < 2) return;

//     // Stop current
//     if (codeReader.current) {
//       codeReader.current.reset();
//     }
//     if (videoRef.current && videoRef.current.srcObject) {
//       const stream = videoRef.current.srcObject;
//       stream.getTracks().forEach((track) => track.stop());
//       videoRef.current.srcObject = null;
//     }

//     // Choose next camera
//     const currentIndex = videoDevices.findIndex((d) => d.deviceId === currentDeviceId);
//     const nextIndex = (currentIndex + 1) % videoDevices.length;
//     const nextDevice = videoDevices[nextIndex];

//     setCurrentDeviceId(nextDevice.deviceId);

//     try {
//       stopCamera();

//       await new Promise(resolve => setTimeout(resolve, 300));

//       const stream = await navigator.mediaDevices.getUserMedia({
//         // video: { deviceId: { exact: nextDevice.deviceId } }
//         video: {
//           deviceId: nextDevice.deviceId ? { exact: nextDevice.deviceId } : undefined,
//           facingMode: "environment"
//         }
//       });

//       videoRef.current.srcObject = stream;

//       await new Promise((resolve) => {
//         videoRef.current.onloadeddata = resolve;
//       });

//       const videoTrack = stream.getVideoTracks()[0];
//       if (videoTrack) {
//         videoTrack.applyConstraints({ advanced: [{ torch: true }] }).catch(() => {});
//       }

//       codeReader.current.decodeFromVideoDevice(
//         nextDevice.deviceId,
//         videoRef.current,
//         async (result, err) => {
//           if (result && !hasScannedRef.current) {
//             try {
//               const parsed = JSON.parse(result.getText());
//               await handleQrScan(parsed);
//               stopCamera();
//             } catch (e) {
//               hasScannedRef.current = true;
//               setError(t("qrScanner.errors.invalidFormat"));
//               setShowErrorPopup(true);
//               stopCamera();
//             }
//           }
//           if (err && !(err instanceof NotFoundException)) {
//             console.error("Error during scanning:", err);
//             setError(t("qrScanner.errors.scanError"));
//             setShowErrorPopup(true);
//             stopCamera();
//           }
//         }
//       );
//     } catch (err) {
//       console.error("Switch camera failed:", err);
//       let msg = "Failed to switch camera. Please try again.";
//       if (err.name === "OverconstrainedError" || err.name === "NotReadableError") {
//         msg = "Cannot access this camera. It may be in use or permission denied.";
//       } else if (err.name === "NotAllowedError") {
//         msg = "Camera permission denied. Please enable it in browser settings.";
//       }

//       setError(msg);
//       setShowErrorPopup(true);
//       startCamera();
//     }
//   };

//   useEffect(() => {
//     if (!showErrorPopup && !scannedData && !showSuccessPopup && !showClaimIntentPopup && !showPreviewPopup) {
//       startCamera();
//     } else {
//       stopCamera();
//     }

//     return () => {
//       stopCamera();
//     };
//   }, [showErrorPopup, scannedData, showSuccessPopup, showClaimIntentPopup, showPreviewPopup]);

//   useEffect(() => {
//     if (!scannedData && !isPopupOpen) {
//       codeReader.current?.listVideoInputDevices()
//         .then(devices => {
//           setVideoDevices(devices);
//         })
//         .catch(() => {});
//     }
//   }, [scannedData, isPopupOpen]);

//   const handleScanAgain = () => {
//     setScannedData(null);
//     setError(null);
//     setSuccessAnimation(false);
//     hasScannedRef.current = false;
//     setAssociated(true);
//     setShowErrorPopup(false);
//     setEligibleReward(0);
//     setShowClaimIntentPopup(false);
//     setIntentToClaim(false);
//     setMinRewardAmount(0);
//     setPurchaseAmount("");
//     setShowPreviewPopup(false);
//     setPreviewData(null);
//     setShowConfirmClaimPopup(false);
//     startCamera();
//   };

//   const handleClose = async () => {
//     stopCamera();
//     await new Promise((resolve) => setTimeout(resolve, 300));
//     setScannedData(null);
//     setError(null);
//     setSuccessAnimation(false);
//     hasScannedRef.current = false;
//     setAssociated(true);
//     setShowErrorPopup(false);
//     setEligibleReward(0);
//     setShowClaimIntentPopup(false);
//     setIntentToClaim(false);
//     setMinRewardAmount(0);
//     setPurchaseAmount("");
//     setShowPreviewPopup(false);
//     setPreviewData(null);
//     setShowConfirmClaimPopup(false);
//     onClose();
//   };

//   if (error?.includes("denied")) {
//     setError(
//       "Camera permission is blocked.\n\nPlease enable it:\n\nChrome → Settings → Site Settings → Camera → Allow"
//     );
//   }

//   useEffect(() => {
//     return () => {
//       stopCamera();
//     };
//   }, []);

//   // const isPopupOpen = showErrorPopup || showSuccessPopup || showClaimIntentPopup || showPreviewPopup || showConfirmClaimPopup || isCheckingEligibility;

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-gray-900/90 z-50">
//       <div className={`relative w-full px-6 ${scannedData ? 'max-w-2xl' : 'max-w-xl'}`}>
        
//         {!isPopupOpen && (
//           <div className="bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] w-full rounded-[0.5rem] max-h-[90vh] flex flex-col z-10 overflow-hidden transition-all duration-500 border border-slate-100">
            
//             {/* Clean Header */}
//             <nav className="bg-white/80 backdrop-blur-md px-6 py-2 flex justify-between items-center sticky top-0 z-20 border-b border-slate-100 shadow-md">
//               <div className="flex items-center gap-3">
//                 <div className={`w-2 h-8 rounded-full bg-${PRIMARY_COLOR}`} />
//                 <h2 className="text-2xl font-bold text-slate-800 tracking-tight">{t("qrScanner.title")}</h2>
//               </div>
//               <button
//                 onClick={handleClose}
//                 className="group bg-slate-50 text-slate-400 p-3 rounded-full hover:bg-rose-50 hover:text-rose-500 transition-all duration-300"
//                 aria-label={t("qrScanner.buttons.close")}
//               >
//                 <FontAwesomeIcon icon={faXmark} className="w-5 h-5 transition-transform group-hover:rotate-90" />
//               </button>
//             </nav>

//             <div className="p-8 overflow-y-auto flex-1 flex flex-col items-center">
//               {!scannedData ? (
//                 <div className="w-full max-w-sm flex flex-col items-center">
//                   {/* Immersive Scanner Frame */}
//                   <div className="relative w-full aspect-square rounded-[2rem] overflow-hidden mb-8 shadow-2xl ring-8 ring-slate-100">
//                     <video
//                       ref={videoRef}
//                       className="w-full h-full object-cover scale-110"
//                       autoPlay
//                       playsInline
//                     />
//                     {/* Soft Focus Overlay */}
//                     <div className="absolute inset-0 bg-slate-900/20 backdrop-grayscale-[0.5]" />
//                     <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//                       <div className="w-64 h-64 border-2 border-white/50 rounded-[0.5rem] relative">
//                         {/* Glowing Corner Accents */}
//                         <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-yellow-400 rounded-tl-lg shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
//                         <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-yellow-400 rounded-tr-lg shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
//                         <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-yellow-400 rounded-bl-lg shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
//                         <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-yellow-400 rounded-br-lg shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
//                       </div>
//                     </div>
//                   </div>

//                   <div className="text-center space-y-3 px-4">
//                     <p className="text-lg text-slate-700 font-semibold flex items-center justify-center gap-2">
//                       <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
//                       {t("qrScanner.scanningInstruction")}
//                     </p>
//                     <p className="text-sm text-slate-400 font-medium italic">{guidance}</p>
//                   </div>

//                   {videoDevices.length > 1 && (
//                     <button
//                       onClick={switchCamera}
//                       className="mt-8 px-8 py-3 bg-slate-900 text-white rounded-full font-bold flex items-center gap-3 shadow-xl shadow-slate-200 transition-all hover:bg-slate-800 active:scale-95 disabled:opacity-50"
//                       disabled={isCheckingEligibility || isSubmitting || isConfirming}
//                     >
//                       <FontAwesomeIcon icon={faCameraRotate} />
//                       <span>Switch Camera</span>
//                     </button>
//                   )}
//                 </div>
//               ) : (
//                 <div className="w-full max-w-xl space-y-6">
//                   {/* Detailed Info Card */}
//                   <div className="bg-white rounded-[0.5rem] p-6 ring-1 ring-slate-100 shadow-sm border-b-4 border-slate-50">
//                     <div className="flex items-center gap-4 mb-4">
//                       <div className={`w-12 h-12 rounded-xl bg-${PRIMARY_COLOR}/10 flex items-center justify-center`}>
//                         <FontAwesomeIcon icon={faIdCard} className={`text-${PRIMARY_COLOR} text-xl`} />
//                       </div>
//                       <div>
//                         <h3 className="text-xl font-bold text-slate-800 tracking-tight">{t("qrScanner.transaction.details")}</h3>
//                         <p className="text-sm text-slate-400">{t("qrScanner.customer.info")}</p>
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//                       {/* Left Side: Identity */}
//                       <div className="space-y-4">
//                         <div className="bg-slate-100 p-3 rounded-xl border border-white">
//                           <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">{t("qrScanner.customer.name")}</span>
//                           <p className="text-slate-800 font-bold">{scannedData.userName || t("qrScanner.na")}</p>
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

//                       {/* Right Side: Points - High Focus */}
//                       <div className={`p-6 rounded-xl border-2 transition-all duration-500 flex flex-col items-center justify-center text-center
//                         ${successAnimation ? `bg-emerald-50 border-emerald-500 scale-105 shadow-lg` : `bg-blue-50/50 border-${ACCENT_COLOR}/20`}
//                       `}>
//                         <FontAwesomeIcon icon={faCoins} className={`text-${ACCENT_COLOR} text-2xl mb-3`} />
//                         <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-1">{t("qrScanner.points.available")}</span>
//                         <span className={`text-4xl font-black text-${PRIMARY_COLOR}`}>
//                           {scannedData.verifiedBalance ?? scannedData.availableBalance ?? 0}
//                         </span>
//                       </div>
//                     </div>

//                     {/* Form Section */}
//                     <form onSubmit={handleSubmit} className="mt-10 pt-8 border-t border-slate-100 space-y-6">
//                       <div className="space-y-2">
//                         <label className="text-sm font-bold text-slate-700 ml-2">{t("qrScanner.purchase.enterAmount", { currency: currencySymbol })}</label>
//                         <div className="relative group">
//                           <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xl transition-colors group-focus-within:text-blue-500">{currencySymbol}</span>
//                           <input
//                             type="number"
//                             min="1"
//                             step="1"
//                             placeholder="0"
//                             value={purchaseAmount}
//                             onChange={(e) => setPurchaseAmount(e.target.value)}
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
//                           <p className="text-xs text-amber-800 font-medium">
//                             {t("qrScanner.newCustomerNote", { shopName: scannedData.shopName })}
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
//                             <span>{t("qrScanner.buttons.processing")}</span>
//                           </div>
//                         ) : t("qrScanner.buttons.submitPreview")}
//                       </button>
//                     </form>
//                   </div>

//                   {/* Secondary Actions */}
//                   <button
//                     onClick={handleScanAgain}
//                     className="w-full flex items-center justify-center gap-2 py-2 border border-slate-200 shadow-sm rounded-full text-slate-500 font-bold hover:text-slate-600 transition-colors group"
//                   >
//                     <FontAwesomeIcon icon={faArrowRotateLeft} className="transition-transform group-hover:-rotate-45" /> 
//                     <span>{t("qrScanner.buttons.scanNext")}</span>
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         )}

//         {/* Success Popup */}
//         {showSuccessPopup && (
//           <div className="absolute inset-0 flex items-center justify-center z-50">
//             <div className={`bg-white p-8 rounded-xl shadow-2xl text-center w-full max-w-sm border-t-8 border-t-${SUCCESS_COLOR} animate-fade-in`}>
//               <FontAwesomeIcon icon={faCheckCircle} className={`text-${successIconColor} text-5xl mb-4`} />
//               <h3 className={`text-2xl font-bold text-gray-800 mb-2`}>{successTitle}</h3>
//               {successMessage && <p className="text-md text-gray-600 mt-1 mb-4 whitespace-pre-line">{successMessage}</p>}
//               <button
//                 onClick={() => {
//                   setShowSuccessPopup(false);
//                   handleScanAgain();
//                 }}
//                 className={`mt-4 w-full bg-${PRIMARY_COLOR} hover:bg-blue-800 text-white font-semibold px-5 py-2 rounded-full transition duration-200`}
//               >
//                 {t("qrScanner.buttons.done")}
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Error Popup */}
//         {showErrorPopup && (
//           <div className="absolute inset-0 flex items-center justify-center z-50">
//             <div className={`bg-white p-8 rounded-xl shadow-2xl text-center w-full max-w-sm border-t-8 border-t-${ERROR_COLOR} animate-fade-in`}>
//               <FontAwesomeIcon icon={faExclamationTriangle} className={`text-${ERROR_COLOR} text-5xl mb-4`} />
//               <h3 className="text-2xl font-bold text-red-700 mb-2">{t("qrScanner.error.title")}</h3>
//               <p className="text-md text-gray-600 mt-1 mb-4">{error || t("qrScanner.error.generic")}</p>
//               <button
//                 onClick={() => {
//                   setShowErrorPopup(false);
//                   setError(null);
//                   handleScanAgain();
//                 }}
//                 className={`mt-4 w-full bg-${ERROR_COLOR} hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-full transition duration-200`}
//               >
//                 {t("qrScanner.buttons.closeRestart")}
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Intent Popup */}
//         {showClaimIntentPopup && (
//           <div className="absolute inset-0 flex items-center justify-center z-50">
//             <div className={`bg-white p-8 rounded-xl shadow-2xl text-center w-full max-w-sm border-t-8 border-t-${ACCENT_COLOR} animate-fade-in`}>
//               <FontAwesomeIcon icon={faMoneyBillWave} className={`text-${ACCENT_COLOR} text-5xl mb-4`} />
//               <h3 className="text-2xl font-bold text-gray-800 mb-2">{t("qrScanner.claim.eligibleTitle")}</h3>
//               <p className="text-md text-gray-700 mb-3" dangerouslySetInnerHTML={{ __html: t("qrScanner.claim.eligibleText", { currency: currencySymbol, amount: eligibleReward.toFixed(2) }) }} />
//               <p className="text-sm text-gray-600 mb-4" dangerouslySetInnerHTML={{ __html: t("qrScanner.claim.minSpend", { currency: currencySymbol, amount: minRewardAmount.toFixed(2) }) }} />
//               <button
//                 onClick={() => {
//                   setShowClaimIntentPopup(false);
//                   setShowConfirmClaimPopup(true);
//                 }}
//                 className={`w-full bg-${SUCCESS_COLOR} hover:bg-green-700 text-white font-bold px-5 py-2 rounded-full shadow-md transition duration-200 mb-3`}
//               >
//                 {t("qrScanner.claim.yesProceed")}
//               </button>
//               <button
//                 onClick={() => {
//                   setIntentToClaim(false);
//                   setShowClaimIntentPopup(false);
//                 }}
//                 className={`w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold px-5 py-2 rounded-full transition duration-200`}
//               >
//                 {t("qrScanner.claim.noPointsOnly")}
//               </button>
//               </div>
//             </div>
//           )}

//         {/* Confirm Claim Popup */}
//         {showConfirmClaimPopup && (
//           <div className="absolute inset-0 flex items-center justify-center z-50">
//             <div className={`bg-white p-8 rounded-xl shadow-2xl text-center w-full max-w-sm border-t-8 border-t-${ACCENT_COLOR} animate-fade-in`}>
//               <FontAwesomeIcon icon={faMoneyBillWave} className={`text-${ACCENT_COLOR} text-5xl mb-4`} />
//               <h3 className="text-2xl font-bold text-gray-800 mb-2">{t("qrScanner.claim.confirmTitle")}</h3>
//               <p className="text-md text-gray-700 mb-4" dangerouslySetInnerHTML={{ __html: t("qrScanner.claim.confirmText",  { currency: currencySymbol, amount: eligibleReward.toFixed(2) }) }} />
//               <button
//                 onClick={() => {
//                   setIntentToClaim(true);
//                   setShowConfirmClaimPopup(false);
//                 }}
//                 className={`w-full bg-${SUCCESS_COLOR} hover:bg-green-700 text-white font-bold px-5 py-2 rounded-full shadow-md transition duration-200 mb-3`}
//               >
//                 {t("qrScanner.claim.yesClaim")}
//               </button>
//               <button
//                 onClick={() => {
//                   setIntentToClaim(false);
//                   setShowConfirmClaimPopup(false);
//                 }}
//                 className={`w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold px-5 py-2 rounded-full transition duration-200`}
//               >
//                 {t("qrScanner.claim.noCancel")}
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Preview Confirm Popup */}
//         {showPreviewPopup && previewData && (
//           <div className="absolute inset-0 flex items-center justify-center z-50">
//             <div className={`bg-white p-8 rounded-xl shadow-2xl text-center w-full max-w-sm border-t-8 border-t-${INFO_COLOR} animate-fade-in`}>
//               <FontAwesomeIcon icon={faMoneyBillWave} className={`text-${INFO_COLOR} text-5xl mb-4`} />
//               <h3 className="text-2xl font-bold text-gray-800 mb-2">{t("qrScanner.preview.title")}</h3>
//               <p className="text-md text-gray-700 mb-3" dangerouslySetInnerHTML={{ __html: t("qrScanner.preview.amount", {currency: currencySymbol, amount: previewData.originalDollarAmount }) }} />
//               <p className="text-md text-gray-700 mb-3" dangerouslySetInnerHTML={{ __html: t("qrScanner.preview.points", { points: previewData.claimed ? previewData.adjustedPoints : previewData.earnedPoints }) }} />
//               {previewData.claimed && (
//                 <p className="text-md text-gray-700 mb-3" dangerouslySetInnerHTML={{ __html: t("qrScanner.preview.claimed", {currency: currencySymbol, amount: previewData.claimedAmount.toFixed(2) }) }} />
//               )}
//               {previewData.signupBonus > 0 && (
//                 <p className="text-md text-gray-700 mb-4" dangerouslySetInnerHTML={{ __html: t("qrScanner.preview.signupBonus", { bonus: previewData.signupBonus }) }} />
//               )}
//               <button
//                 onClick={handleConfirmProcess}
//                 disabled={isConfirming}                     
//                 className={`w-full bg-${SUCCESS_COLOR} hover:bg-green-700 text-white font-bold px-5 py-2 rounded-full shadow-md transition duration-200 mb-3 disabled:opacity-60`}
//               >
//                 {isConfirming ? t("qrScanner.buttons.processing") : t("qrScanner.preview.process")}
//               </button>
//               <button
//                 onClick={() => {
//                   setShowPreviewPopup(false);
//                   setPreviewData(null);
//                 }}
//                 className={`w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold px-5 py-2 rounded-full transition duration-200`}
//               >
//                 {t("qrScanner.buttons.cancel")}
//               </button>
//             </div>
//           </div>
//         )}

//         {isCheckingEligibility && (
//           <div className="absolute inset-0 flex flex-col items-center justify-center z-50 bg-white/90">
//             <div className="animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-blue-500 mb-4"></div>
//             <p className="text-lg font-semibold text-gray-700">{t("qrScanner.checkingEligibility")}</p>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// };

// export default QrScanner;












import React, { useEffect, useRef, useState } from "react";
import { BrowserMultiFormatReader, NotFoundException } from "@zxing/library";
import {
  QrCode,
  X,
  SwitchCamera,
  Camera,
  ScanLine,
  UserCheck,
  ShieldCheck,
  ArrowLeft,
  RotateCcw,
  Coins,
  Receipt,
  Award,
  Loader2,
  UserPlus,
  IdCard,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckCircle,
  faExclamationTriangle,
  faMoneyBillWave,
} from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
import { API_BASE_URL } from "../../apiConfig";
import { getCurrencySymbol } from "../../utils/currency";
import { fetchWithAuth } from "../../auth/fetchWithAuth";

const INFO_COLOR = "blue-500";
const SUCCESS_COLOR = "green-600";
const ERROR_COLOR = "red-600";

const SCAN_STEPS = [
  {
    step: "1",
    titleKey: "qrScanner.guide.step1Title",
    defaultTitle: "Allow Camera Access",
    descKey: "qrScanner.guide.step1Desc",
    defaultDesc: "Enable camera permissions to start scanning.",
    Icon: Camera,
  },
  {
    step: "2",
    titleKey: "qrScanner.guide.step2Title",
    defaultTitle: "Position QR Code",
    descKey: "qrScanner.guide.step2Desc",
    defaultDesc: "Place the customer's QR code inside the scanning frame.",
    Icon: ScanLine,
  },
  {
    step: "3",
    titleKey: "qrScanner.guide.step3Title",
    defaultTitle: "Verify Customer",
    descKey: "qrScanner.guide.step3Desc",
    defaultDesc:
      "Customer details and loyalty balance will be retrieved automatically after a successful scan.",
    Icon: UserCheck,
  },
];

const isMobileViewportOrDevice = () => {
  if (typeof window === "undefined") return false;
  const ua = navigator.userAgent || "";
  const mobileUA = /android|iphone|ipad|ipod|mobile/i.test(ua);
  const coarsePointer =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(pointer: coarse)").matches;
  return mobileUA || (coarsePointer && window.innerWidth < 1024);
};

const formatCameraErrorMessage = (rawMessage, t) => {
  if (!rawMessage) return t("qrScanner.errors.cameraDenied");
  if (/denied|notallowederror|permission/i.test(rawMessage)) {
    return (
      t("qrScanner.errors.permissionBlockedDetail") ||
      "Camera permission is blocked.\n\nPlease enable it:\n\nChrome → Settings → Site Settings → Camera → Allow"
    );
  }
  return rawMessage;
};

const QrScanner = ({ onClose }) => {
  const { t } = useTranslation();

  const videoRef = useRef(null);
  const codeReader = useRef(null);
  const hasScannedRef = useRef(false);
  const activeStreamsRef = useRef(new Set());
  const sessionIdRef = useRef(0);
  const isUnmountedRef = useRef(false);
  const isClosingRef = useRef(false);
  const isStartingRef = useRef(false);

  const [scannedData, setScannedData] = useState(null);
  const [error, setError] = useState(null);
  const [guidance, setGuidance] = useState(t("qrScanner.guidance.scanning"));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [successAnimation, setSuccessAnimation] = useState(false);
  const [associated, setAssociated] = useState(true);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [successTitle, setSuccessTitle] = useState(t("qrScanner.success.title"));
  const [successMessage, setSuccessMessage] = useState("");
  const [successIconColor, setSuccessIconColor] = useState(INFO_COLOR);
  const [eligibleReward, setEligibleReward] = useState(0);
  const [purchaseAmount, setPurchaseAmount] = useState("");
  const [showClaimIntentPopup, setShowClaimIntentPopup] = useState(false);
  const [minRewardAmount, setMinRewardAmount] = useState(0);
  const [intentToClaim, setIntentToClaim] = useState(false);
  const [showPreviewPopup, setShowPreviewPopup] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [videoDevices, setVideoDevices] = useState([]);
  const [currentDeviceId, setCurrentDeviceId] = useState(null);
  const [showSwitchButton, setShowSwitchButton] = useState(false);
  const [isSwitchingCamera, setIsSwitchingCamera] = useState(false);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const country = localStorage.getItem("country");
  const currencySymbol = getCurrencySymbol(country);

  const [claimedUsers, setClaimedUsers] = useState(() => {
    const saved = localStorage.getItem("claimedUsers");
    const parsedSaved = saved ? JSON.parse(saved) : [];
    const now = Date.now();
    const oneHour = 60 * 60 * 1000;
    return parsedSaved.filter((entry) => now - entry.timestamp < oneHour);
  });

  const [isCheckingEligibility, setIsCheckingEligibility] = useState(false);
  const [showConfirmClaimPopup, setShowConfirmClaimPopup] = useState(false);

  const isPopupOpen =
    showErrorPopup ||
    showSuccessPopup ||
    showClaimIntentPopup ||
    showPreviewPopup ||
    showConfirmClaimPopup ||
    isCheckingEligibility;

  useEffect(() => {
    localStorage.setItem("claimedUsers", JSON.stringify(claimedUsers));
  }, [claimedUsers]);

  const registerStream = (stream) => {
    if (stream) {
      activeStreamsRef.current.add(stream);
    }
  };

  const stopTracksOnStream = async (stream) => {
    if (!stream) return;
    const tracks = stream.getTracks ? stream.getTracks() : [];
    for (const track of tracks) {
      try {
        if (
          track.kind === "video" &&
          typeof track.getCapabilities === "function"
        ) {
          const caps = track.getCapabilities();
          if (caps && caps.torch && typeof track.applyConstraints === "function") {
            await track
              .applyConstraints({ advanced: [{ torch: false }] })
              .catch(() => {});
          }
        }
      } catch (_) {
        // ignore torch cleanup failure
      }
      try {
        track.stop();
      } catch (_) {
        // ignore stop failure
      }
    }
    activeStreamsRef.current.delete(stream);
  };

  const stopCamera = () => {
    sessionIdRef.current += 1;
    setIsCameraReady(false);

    if (codeReader.current) {
      try {
        codeReader.current.reset();
      } catch (err) {
        console.warn("Error resetting codeReader:", err);
      }
    }

    const videoEl = videoRef.current;
    if (videoEl && videoEl.srcObject) {
      const currentStream = videoEl.srcObject;
      if (currentStream && typeof currentStream === "object") {
        activeStreamsRef.current.add(currentStream);
      }
      try {
        videoEl.pause?.();
      } catch (_) {
        // ignore pause failure
      }
      videoEl.srcObject = null;
    }

    const streamsToStop = Array.from(activeStreamsRef.current);
    streamsToStop.forEach((stream) => {
      void stopTracksOnStream(stream);
    });
  };

  const playBeep = () => {
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(1000, context.currentTime);
    oscillator.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.2);
  };

  const playErrorSound = () => {
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    oscillator.type = "sawtooth";
    oscillator.frequency.setValueAtTime(400, context.currentTime);
    oscillator.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.4);
  };

  const validateShopMatch = (parsed) => {
    const scannedShopId = parsed.shopId;
    const loggedInShopId = localStorage.getItem("id");
    return String(scannedShopId) === String(loggedInShopId);
  };

  const checkCameraPermission = async () => {
    try {
      if (
        !navigator.permissions ||
        typeof navigator.permissions.query !== "function"
      ) {
        return true;
      }
      const permission = await navigator.permissions.query({ name: "camera" });

      if (permission.state === "denied") {
        setError(formatCameraErrorMessage("denied", t));
        setShowErrorPopup(true);
        return false;
      }

      return true;
    } catch {
      return true;
    }
  };

  const enumerateVideoInputs = async () => {
    try {
      if (
        navigator.mediaDevices &&
        typeof navigator.mediaDevices.enumerateDevices === "function"
      ) {
        const allDevices = await navigator.mediaDevices.enumerateDevices();
        const inputs = allDevices.filter((d) => d.kind === "videoinput");
        if (inputs.length > 0) {
          return inputs;
        }
      }
    } catch (_) {
      // fallback to ZXing device listing
    }

    if (codeReader.current) {
      return await codeReader.current.listVideoInputDevices();
    }
    return [];
  };

  const selectPreferredDevice = (devices, preferredId) => {
    if (!devices || devices.length === 0) return null;
    if (preferredId) {
      const matched = devices.find((d) => d.deviceId === preferredId);
      if (matched) return matched;
    }

    if (isMobileViewportOrDevice()) {
      const rearCamera = devices.find((device) =>
        /back|rear|environment|traseira|posterior|trasera/i.test(
          device.label || ""
        )
      );
      if (rearCamera) return rearCamera;
    }

    return devices[0];
  };

  const handleQrScan = async (parsed) => {
    if (hasScannedRef.current || isUnmountedRef.current || isClosingRef.current)
      return;

    if (!validateShopMatch(parsed)) {
      hasScannedRef.current = true;
      stopCamera();
      setError(t("qrScanner.errors.wrongShop"));
      setShowErrorPopup(true);
      playErrorSound();
      return;
    }

    hasScannedRef.current = true;
    stopCamera();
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
        const errData = await res.json();
        throw new Error(
          errData.message || t("qrScanner.errors.verificationFailed")
        );
      }

      const verified = await res.json();
      if (isUnmountedRef.current || isClosingRef.current) return;

      const fullData = { ...parsed, ...verified };
      setScannedData(fullData);
      setAssociated(verified.associated ?? true);
      setGuidance(t("qrScanner.guidance.enterAmount"));

      setIsCheckingEligibility(true);
      await checkRewardEligibility(fullData.userId, parsed.shopId);
      if (!isUnmountedRef.current && !isClosingRef.current) {
        setIsCheckingEligibility(false);
      }
    } catch (e) {
      if (isUnmountedRef.current || isClosingRef.current) return;
      setIsCheckingEligibility(false);
      setError(t("qrScanner.errors.invalidQr"));
      setShowErrorPopup(true);
      playErrorSound();
    }
  };

  const checkRewardEligibility = async (userId, shopId) => {
    if (!userId || !shopId) {
      console.error("Missing userId or shopId for eligibility check");
      return;
    }

    try {
      const url = `${API_BASE_URL}/api/qrcode/check-eligible?userId=${userId}&shopId=${shopId}`;
      console.log("Eligibility URL:", url);
      const res = await fetchWithAuth(url, {
        credentials: "include",
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Eligibility check failed");
      }

      const eligibility = await res.json();
      console.log("Eligibility Response:", eligibility);
      if (isUnmountedRef.current || isClosingRef.current) return;

      setEligibleReward(eligibility.eligibleAmount || 0);
      setMinRewardAmount(eligibility.minRewardAmount || 0);
      if (eligibility.eligibleAmount > 0) {
        setShowClaimIntentPopup(true);
      }
    } catch (e) {
      console.error("Eligibility check error:", e);
      if (isUnmountedRef.current || isClosingRef.current) return;
      setError(e.message);
      setShowErrorPopup(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const original = parseFloat(purchaseAmount);
    if (isNaN(original) || original <= 0) {
      setError(
        t("qrScanner.validation.amountPositive", { currency: currencySymbol })
      );
      setShowErrorPopup(true);
      return;
    }

    if (intentToClaim && original < minRewardAmount) {
      setError(
        t("qrScanner.validation.minAmount", {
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
          dollarAmount: Math.round(original),
          intentToClaim: intentToClaim,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || t("qrScanner.errors.calculationFailed"));
      }

      const previewResult = await res.json();
      console.log("Preview Result:", previewResult);

      setPreviewData(previewResult);
      setSuccessAnimation(true);
      setTimeout(() => setSuccessAnimation(false), 1000);
      setShowPreviewPopup(true);
    } catch (e) {
      console.error("Submit Error:", e);
      setError(e.message || t("qrScanner.errors.processFailed"));
      setShowErrorPopup(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmProcess = async () => {
    if (!previewData || !scannedData) {
      setError(t("qrScanner.errors.invalidPreview"));
      setShowErrorPopup(true);
      setShowPreviewPopup(false);
      return;
    }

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
            intentToClaim: intentToClaim,
          }),
        }
      );

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || t("qrScanner.errors.processFailed"));
      }

      const result = await res.json();
      console.log("Process Success:", result);

      setScannedData((prev) => ({
        ...prev,
        verifiedBalance: result.newBalance,
      }));

      setSuccessTitle(t("qrScanner.success.title"));
      setSuccessMessage(
        result.claimed
          ? t("qrScanner.success.claimed", {
              currency: currencySymbol,
              claimed: result.claimedAmount.toFixed(2),
              net: result.adjustedDollarAmount,
              points: result.adjustedPoints,
              balance: result.newBalance,
            })
          : t("qrScanner.success.normal", {
              currency: currencySymbol,
              amount: (
                result.adjustedDollarAmount || previewData.originalDollarAmount
              ).toFixed(2),
              points: result.adjustedPoints || result.earnedPoints,
              balance: result.newBalance,
              signupBonusText:
                result.signupBonusAdded > 0
                  ? t("qrScanner.success.signupBonusText", {
                      bonus: result.signupBonusAdded,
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
      console.error("Confirm Error:", e);
      setError(e.message || t("qrScanner.errors.confirmFailed"));
      setShowErrorPopup(true);
      setShowPreviewPopup(false);
    } finally {
      setIsConfirming(false);
    }
  };

  const attachStreamAndScan = async (
    targetDevice,
    sessionId,
    allowFacingFallback
  ) => {
    if (
      isUnmountedRef.current ||
      isClosingRef.current ||
      sessionId !== sessionIdRef.current ||
      hasScannedRef.current
    ) {
      return;
    }

    const reader = new BrowserMultiFormatReader();
    codeReader.current = reader;

    let stream = null;
    if (
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === "function"
    ) {
      const constraintsList = [];
      if (targetDevice?.deviceId) {
        constraintsList.push({
          video: { deviceId: { exact: targetDevice.deviceId } },
          audio: false,
        });
      }
      if (allowFacingFallback && isMobileViewportOrDevice()) {
        constraintsList.push({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
      }
      constraintsList.push({ video: true, audio: false });

      let lastError = null;
      for (const constraints of constraintsList) {
        try {
          stream = await navigator.mediaDevices.getUserMedia(constraints);
          break;
        } catch (err) {
          lastError = err;
          if (
            err?.name === "NotAllowedError" ||
            err?.name === "PermissionDeniedError"
          ) {
            throw err;
          }
        }
      }

      if (!stream && lastError) {
        throw lastError;
      }
    } else {
      throw new Error(
        t("qrScanner.errors.noCamera") ||
          "Camera API is not available in this browser."
      );
    }

    if (
      isUnmountedRef.current ||
      isClosingRef.current ||
      sessionId !== sessionIdRef.current ||
      hasScannedRef.current
    ) {
      if (stream) {
        void stopTracksOnStream(stream);
      }
      return;
    }

    registerStream(stream);
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
      try {
        await videoRef.current.play();
      } catch (_) {
        // autoPlay will handle playback if play() promise rejects
      }
    }

    const videoTrack = stream.getVideoTracks()[0];
    if (
      videoTrack &&
      typeof videoTrack.getCapabilities === "function" &&
      typeof videoTrack.applyConstraints === "function"
    ) {
      try {
        const caps = videoTrack.getCapabilities();
        if (caps && caps.torch) {
          await videoTrack
            .applyConstraints({ advanced: [{ torch: true }] })
            .catch(() => {});
        }
      } catch (_) {
        // ignore torch error
      }
    }

    const activeTrackDeviceId =
      videoTrack && typeof videoTrack.getSettings === "function"
        ? videoTrack.getSettings().deviceId
        : null;
    const resolvedDeviceId =
      activeTrackDeviceId || targetDevice?.deviceId || null;
    if (resolvedDeviceId) {
      setCurrentDeviceId(resolvedDeviceId);
    }

    if (!videoRef.current || sessionId !== sessionIdRef.current) {
      void stopTracksOnStream(stream);
      return;
    }

    setIsCameraReady(true);
    setGuidance(t("qrScanner.guidance.scanning"));

    reader.decodeFromVideoDevice(
      resolvedDeviceId,
      videoRef.current,
      async (result, err) => {
        if (
          isUnmountedRef.current ||
          isClosingRef.current ||
          sessionId !== sessionIdRef.current ||
          hasScannedRef.current
        ) {
          return;
        }

        if (result) {
          try {
            const parsed = JSON.parse(result.getText());
            await handleQrScan(parsed);
          } catch (e) {
            hasScannedRef.current = true;
            stopCamera();
            setError(t("qrScanner.errors.invalidFormat"));
            setShowErrorPopup(true);
            playErrorSound();
          }
          return;
        }

        if (err && !(err instanceof NotFoundException)) {
          console.error("Error during scanning:", err);
        }
      }
    );
  };

  const startCamera = async (overrideDevice = null) => {
    if (isUnmountedRef.current || isClosingRef.current || hasScannedRef.current) {
      return;
    }

    const allowed = await checkCameraPermission();
    if (!allowed || isUnmountedRef.current || isClosingRef.current) return;

    stopCamera();
    sessionIdRef.current += 1;
    const sessionId = sessionIdRef.current;

    try {
      const devices = await enumerateVideoInputs();
      if (
        isUnmountedRef.current ||
        isClosingRef.current ||
        sessionId !== sessionIdRef.current
      ) {
        return;
      }

      if (!devices || devices.length === 0) {
        setError(
          t("qrScanner.errors.noCamera") ||
            "No camera device was detected on this device."
        );
        setGuidance(t("qrScanner.errors.permission"));
        setShowErrorPopup(true);
        return;
      }

      setVideoDevices(devices);
      setShowSwitchButton(devices.length > 1);

      const chosenDevice =
        overrideDevice || selectPreferredDevice(devices, currentDeviceId);

      await attachStreamAndScan(chosenDevice, sessionId, !overrideDevice);

      const labeledDevices = await enumerateVideoInputs();
      if (
        labeledDevices.length > 0 &&
        !isUnmountedRef.current &&
        sessionId === sessionIdRef.current
      ) {
        setVideoDevices(labeledDevices);
        setShowSwitchButton(labeledDevices.length > 1);
      }
    } catch (err) {
      console.error("Camera initialization error:", err);
      if (isUnmountedRef.current || isClosingRef.current) return;
      setError(formatCameraErrorMessage(err?.message || err?.name, t));
      setShowErrorPopup(true);
    }
  };

  const switchCamera = async () => {
    if (
      videoDevices.length < 2 ||
      isSwitchingCamera ||
      isUnmountedRef.current ||
      isClosingRef.current
    ) {
      return;
    }

    setIsSwitchingCamera(true);
    stopCamera();
    sessionIdRef.current += 1;
    const sessionId = sessionIdRef.current;

    try {
      const refreshedDevices = await enumerateVideoInputs();
      const pool = refreshedDevices.length > 0 ? refreshedDevices : videoDevices;
      setVideoDevices(pool);
      setShowSwitchButton(pool.length > 1);

      if (pool.length < 2) {
        setIsSwitchingCamera(false);
        return;
      }

      const currentIndex = pool.findIndex(
        (d) => d.deviceId === currentDeviceId
      );
      const nextIndex =
        currentIndex >= 0 ? (currentIndex + 1) % pool.length : 1;
      const nextDevice = pool[nextIndex];

      await new Promise((resolve) => setTimeout(resolve, 150));
      if (
        isUnmountedRef.current ||
        isClosingRef.current ||
        sessionId !== sessionIdRef.current
      ) {
        return;
      }

      setCurrentDeviceId(nextDevice.deviceId);
      await attachStreamAndScan(nextDevice, sessionId, false);
    } catch (err) {
      console.error("Switch camera failed:", err);
      if (isUnmountedRef.current || isClosingRef.current) return;

      let msg =
        t("qrScanner.errors.switchFailed") ||
        "Failed to switch camera. Please try again.";
      if (
        err?.name === "OverconstrainedError" ||
        err?.name === "NotReadableError"
      ) {
        msg =
          t("qrScanner.errors.cameraInUse") ||
          "Cannot access this camera. It may be in use or permission denied.";
      } else if (err?.name === "NotAllowedError") {
        msg = formatCameraErrorMessage("denied", t);
      }

      setError(msg);
      setShowErrorPopup(true);
    } finally {
      if (!isUnmountedRef.current) {
        setIsSwitchingCamera(false);
      }
    }
  };

  useEffect(() => {
    isUnmountedRef.current = false;
    isClosingRef.current = false;

    if (!scannedData && !hasScannedRef.current && !isStartingRef.current) {
      isStartingRef.current = true;
      void startCamera().finally(() => {
        isStartingRef.current = false;
      });
    }

    return () => {
      isUnmountedRef.current = true;
      stopCamera();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      isUnmountedRef.current = true;
      isClosingRef.current = true;
      stopCamera();
    };
  }, []);

  const handleScanAgain = () => {
    if (isClosingRef.current) return;
    setScannedData(null);
    setError(null);
    setSuccessAnimation(false);
    hasScannedRef.current = false;
    setAssociated(true);
    setShowErrorPopup(false);
    setEligibleReward(0);
    setShowClaimIntentPopup(false);
    setIntentToClaim(false);
    setMinRewardAmount(0);
    setPurchaseAmount("");
    setShowPreviewPopup(false);
    setPreviewData(null);
    setShowConfirmClaimPopup(false);
    void startCamera();
  };

  const handleClose = async () => {
    isClosingRef.current = true;
    stopCamera();
    await new Promise((resolve) => setTimeout(resolve, 120));
    setScannedData(null);
    setError(null);
    setSuccessAnimation(false);
    hasScannedRef.current = false;
    setAssociated(true);
    setShowErrorPopup(false);
    setEligibleReward(0);
    setShowClaimIntentPopup(false);
    setIntentToClaim(false);
    setMinRewardAmount(0);
    setPurchaseAmount("");
    setShowPreviewPopup(false);
    setPreviewData(null);
    setShowConfirmClaimPopup(false);
    onClose();
  };

  const currentPoints = scannedData
    ? scannedData.verifiedBalance ?? scannedData.availableBalance ?? 0
    : 0;

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Dedicated Workspace Header */}
      <header className="relative w-full">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <button
              type="button"
              onClick={handleClose}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F1F5F9] transition-colors shrink-0"
              aria-label={t("qrScanner.buttons.close")}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="w-9 h-9 rounded bg-indigo-50 border border-indigo-200/80 text-[#4F46E5] flex items-center justify-center shrink-0">
              <QrCode className="w-5 h-5" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-lg font-semibold text-[#0F172A] tracking-tight truncate">
                  {scannedData
                    ? t("qrScanner.transaction.title")
                    : t("qrScanner.header.title") || "Scan Customer QR Code"}
                </h1>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-[#4F46E5] border border-indigo-200/80">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      scannedData || isCameraReady
                        ? "bg-[#059669]"
                        : "bg-[#4F46E5]"
                    }`}
                  />
                  {scannedData
                    ? t("qrScanner.status.verified") || "Customer Verified"
                    : isCameraReady
                    ? t("qrScanner.status.active") || "Scanner Active"
                    : t("qrScanner.status.initializing") || "Initializing"}
                </span>
              </div>
              <p className="text-xs text-[#64748B] truncate">
                {scannedData
                  ? t("qrScanner.transaction.subtitle") ||
                    "Review customer details and record a loyalty purchase."
                  : t("qrScanner.header.subtitle") ||
                    "Position the customer's loyalty QR code inside the scanning area to retrieve their profile."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            {!scannedData && (showSwitchButton || videoDevices.length > 1) && (
              <button
                type="button"
                onClick={switchCamera}
                disabled={
                  isSwitchingCamera ||
                  isCheckingEligibility ||
                  isSubmitting ||
                  isConfirming
                }
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium bg-white text-[#0F172A] border border-[#E2E8F0] hover:bg-[#F1F5F9] transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
              >
                {isSwitchingCamera ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#4F46E5]" />
                ) : (
                  <SwitchCamera className="w-4 h-4 text-[#4F46E5]" />
                )}
                <span>
                  {t("qrScanner.buttons.switchCamera") || "Switch Camera"}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={handleClose}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white text-[#0F172A] border border-[#E2E8F0] hover:bg-red-50 hover:text-[#DC2626] hover:border-red-200 transition-colors"
              aria-label={t("qrScanner.buttons.close")}
            >
              <X className="w-4 h-4" />
              <span>{t("qrScanner.buttons.close")}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Scanner or Full-Screen Transaction Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-2 sm:px-4 py-6 sm:py-8">
        {!scannedData ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Camera Scanner Panel */}
            <section className="lg:col-span-7 bg-white rounded-lg border border-[#E2E8F0] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-semibold text-[#0F172A]">
                    {t("qrScanner.camera.panelTitle") || "Camera Preview"}
                  </h2>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {t("qrScanner.scanningInstruction")}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-col items-center">
                <div className="relative w-full max-w-md aspect-square rounded-lg overflow-hidden bg-slate-950 border border-[#E2E8F0]">
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    autoPlay
                    playsInline
                    muted
                  />

                  {!isCameraReady && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/85 text-slate-200 px-6 text-center">
                      <Loader2 className="w-7 h-7 animate-spin text-indigo-400 mb-2.5" />
                      <p className="text-sm font-medium">{guidance}</p>
                      <p className="text-xs text-slate-400 mt-1">
                        {error ||
                          "Waiting for camera stream or checking connected camera devices..."}
                      </p>
                    </div>
                  )}

                  {/* Subtle Viewfinder Guide */}
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-6">
                    <div className="w-52 h-52 sm:w-60 sm:h-60 relative rounded-lg border border-white/30">
                      <div className="absolute top-0 left-0 w-7 h-7 border-t-3 border-l-3 border-[#4F46E5] rounded-tl-lg" />
                      <div className="absolute top-0 right-0 w-7 h-7 border-t-3 border-r-3 border-[#4F46E5] rounded-tr-lg" />
                      <div className="absolute bottom-0 left-0 w-7 h-7 border-b-3 border-l-3 border-[#4F46E5] rounded-bl-lg" />
                      <div className="absolute bottom-0 right-0 w-7 h-7 border-b-3 border-r-3 border-[#4F46E5] rounded-br-lg" />
                    </div>
                  </div>
                </div>

                {/* Scanner Guidance & Camera Controls */}
                <div className="mt-5 w-full max-w-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#0F172A]">
                      {guidance}
                    </p>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      {t("qrScanner.camera.shortHint") ||
                        "Hold the QR code steady within the frame for automatic verification."}
                    </p>
                  </div>

                  {(showSwitchButton || videoDevices.length > 1) && (
                    <button
                      type="button"
                      onClick={switchCamera}
                      disabled={
                        isSwitchingCamera ||
                        isCheckingEligibility ||
                        isSubmitting ||
                        isConfirming
                      }
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-semibold transition-colors disabled:opacity-45 disabled:cursor-not-allowed shrink-0"
                    >
                      {isSwitchingCamera ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <SwitchCamera className="w-4 h-4" />
                      )}
                      <span>
                        {t("qrScanner.buttons.switchCamera") || "Switch Camera"}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* How to Scan & Privacy/Security Information Panel */}
            <aside className="lg:col-span-5 bg-white rounded-lg border border-[#E2E8F0] p-5 sm:p-6 space-y-5">
              <div className="pb-4 border-b border-slate-100">
                <h2 className="text-base font-semibold text-[#0F172A]">
                  {t("qrScanner.guide.heading") || "How to Scan"}
                </h2>
                <p className="text-xs text-[#64748B] mt-0.5">
                  {t("qrScanner.guide.subheading") ||
                    "Follow these steps to scan a customer loyalty QR code."}
                </p>
              </div>

              <ol className="space-y-4">
                {SCAN_STEPS.map(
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

              <div className="rounded-md bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                  <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>
                    {t("qrScanner.privacy.title") || "Privacy & Security"}
                  </span>
                </div>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  {t("qrScanner.privacy.description") ||
                    "Camera scanning is used solely to identify customers and process loyalty transactions within the connected loyalty system."}
                </p>
              </div>
            </aside>
          </div>
        ) : (
          /* Full-Screen Loyalty Transaction Workspace after Scan */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-6">
              <section className="bg-white rounded-lg border border-[#E2E8F0] p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#4F46E5] shrink-0">
                      <IdCard className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-semibold text-[#0F172A]">
                        {t("qrScanner.transaction.details")}
                      </h2>
                      <p className="text-xs text-[#64748B]">
                        {t("qrScanner.customer.info")}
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
                      ? t("qrScanner.customer.associatedStatus") ||
                        "Associated Customer"
                      : t("qrScanner.customer.unassociatedStatus") ||
                        "New Association"}
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]/80">
                    <dt className="text-xs font-medium text-[#64748B]">
                      {t("qrScanner.customer.name")}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#0F172A] break-words">
                      {scannedData.userName || t("qrScanner.na")}
                    </dd>
                  </div>

                  <div className="p-3.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]/80">
                    <dt className="text-xs font-medium text-[#64748B]">
                      {t("qrScanner.customer.shop")}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#0F172A] break-words">
                      {scannedData.shopName || t("qrScanner.na")}
                    </dd>
                  </div>

                  <div className="p-3.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]/80">
                    <dt className="text-xs font-medium text-[#64748B]">
                      {t("qrScanner.customer.phone")}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#0F172A] break-words">
                      {scannedData.phone || t("qrScanner.na")}
                    </dd>
                  </div>

                  <div className="p-3.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]/80">
                    <dt className="text-xs font-medium text-[#64748B]">
                      {t("qrScanner.customer.email")}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#0F172A] break-all">
                      {scannedData.email || t("qrScanner.na")}
                    </dd>
                  </div>
                </dl>
              </section>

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
                      <span>{t("qrScanner.points.available")}</span>
                    </div>
                    <p className="text-xs text-[#64748B] max-w-md">
                      {t("qrScanner.points.updateNote") ||
                        "Loyalty point balance reflects verified points from your loyalty account."}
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
                      {t("qrScanner.points.verifiedLabel") ||
                        "Verified Balance"}
                    </span>
                  </div>
                </div>
              </motion.section>

              {!associated && (
                <div
                  role="status"
                  className="rounded-lg bg-amber-50 border border-amber-200 p-4 sm:p-5 flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded bg-amber-100 text-[#D97706] flex items-center justify-center shrink-0 mt-0.5">
                    <UserPlus className="w-4 h-4" />
                  </div>
                  <div className="text-sm text-amber-900 leading-relaxed">
                    <p className="font-semibold text-[#D97706] mb-0.5">
                      {t("qrScanner.newCustomerTitle") ||
                        "New Customer Notice"}
                    </p>
                    <p>
                      {t("qrScanner.newCustomerNote", {
                        shopName: scannedData.shopName,
                      })}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <section className="bg-white rounded-lg border border-[#E2E8F0] p-5 sm:p-6">
                <div className="pb-4 border-b border-slate-100">
                  <h2 className="text-base font-semibold text-[#0F172A]">
                    {t("qrScanner.purchase.sectionTitle") || "Record Purchase"}
                  </h2>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {guidance}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-5 space-y-5">
                  <div>
                    <label
                      htmlFor="scanner-purchase-amount"
                      className="block text-xs font-medium text-[#0F172A] mb-2"
                    >
                      {t("qrScanner.purchase.enterAmount", {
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
                        id="scanner-purchase-amount"
                        type="number"
                        min="1"
                        step="1"
                        placeholder="0"
                        value={purchaseAmount}
                        onChange={(e) => setPurchaseAmount(e.target.value)}
                        required
                        className="w-full pl-10 pr-4 py-2 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-lg font-semibold text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-500/15 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {intentToClaim && eligibleReward > 0 && (
                    <div className="rounded-md bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-[#059669] flex items-center justify-between gap-2">
                      <span className="font-medium">
                        {t("qrScanner.claim.rewardSelected") ||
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
                          <span>{t("qrScanner.buttons.processing")}</span>
                        </>
                      ) : (
                        <span>{t("qrScanner.buttons.submitPreview")}</span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleScanAgain}
                      className="w-full py-1.5 px-4 rounded-full bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#E2E8F0] text-xs font-medium transition-colors flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4 text-[#64748B]" />
                      <span>{t("qrScanner.buttons.scanNext")}</span>
                    </button>
                  </div>
                </form>
              </section>
            </div>
          </div>
        )}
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
                    {t("qrScanner.success.badge") ||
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
                    handleScanAgain();
                  }}
                  className="w-full sm:w-auto px-5 py-2 rounded-full bg-[#059669] hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                >
                  {t("qrScanner.buttons.done")}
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
                    {t("qrScanner.error.title")}
                  </h3>
                  <p className="text-sm text-[#64748B] mt-1.5 whitespace-pre-line leading-relaxed">
                    {error || t("qrScanner.error.generic")}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setShowErrorPopup(false);
                    setError(null);
                    handleScanAgain();
                  }}
                  className="w-full sm:w-auto px-5 py-2 rounded-full bg-[#DC2626] hover:bg-red-700 text-white text-xs font-semibold transition-colors"
                >
                  {t("qrScanner.buttons.closeRestart")}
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
                    {t("qrScanner.claim.badge") || "Reward Available"}
                  </span>
                  <h3 className="text-lg font-semibold text-[#0F172A] mt-0.5">
                    {t("qrScanner.claim.eligibleTitle")}
                  </h3>
                  <p
                    className="text-sm text-[#0F172A] mt-2 leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: t("qrScanner.claim.eligibleText", {
                        currency: currencySymbol,
                        amount: eligibleReward.toFixed(2),
                      }),
                    }}
                  />
                  <p
                    className="text-xs sm:text-sm text-[#64748B] mt-2 leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: t("qrScanner.claim.minSpend", {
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
                  {t("qrScanner.claim.noPointsOnly")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowClaimIntentPopup(false);
                    setShowConfirmClaimPopup(true);
                  }}
                  className="w-full sm:w-auto px-4 py-2 rounded-full bg-[#059669] hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                >
                  {t("qrScanner.claim.yesProceed")}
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
                    {t("qrScanner.claim.confirmTitle")}
                  </h3>
                  <p
                    className="text-sm text-[#64748B] mt-1.5 leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: t("qrScanner.claim.confirmText", {
                        currency: currencySymbol,
                        amount: eligibleReward.toFixed(2),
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
                    setShowConfirmClaimPopup(false);
                  }}
                  className="w-full sm:w-auto px-4 py-2 rounded-full bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#E2E8F0] text-xs font-medium transition-colors"
                >
                  {t("qrScanner.claim.noCancel")}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIntentToClaim(true);
                    setShowConfirmClaimPopup(false);
                  }}
                  className="w-full sm:w-auto px-4 py-2 rounded-full bg-[#4F46E5] hover:bg-[#3730A3] text-white text-xs font-semibold transition-colors"
                >
                  {t("qrScanner.claim.yesClaim")}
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
                      {t("qrScanner.preview.title")}
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      {t("qrScanner.preview.subtitle") ||
                        "Review amounts and loyalty points before confirming."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-md bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 space-y-2 text-sm">
                  <div
                    className="flex items-center justify-between gap-2 text-[#0F172A] font-medium"
                    dangerouslySetInnerHTML={{
                      __html: t("qrScanner.preview.amount", {
                        currency: currencySymbol,
                        amount: previewData.originalDollarAmount,
                      }),
                    }}
                  />
                  {previewData.claimed && (
                    <div
                      className="flex items-center justify-between gap-2 text-[#059669] font-medium pt-2 border-t border-[#E2E8F0]"
                      dangerouslySetInnerHTML={{
                        __html: t("qrScanner.preview.claimed", {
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
                      __html: t("qrScanner.preview.points", {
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
                        __html: t("qrScanner.preview.signupBonus", {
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
                  {t("qrScanner.buttons.cancel")}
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
                      ? t("qrScanner.buttons.processing")
                      : t("qrScanner.preview.process")}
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
                {t("qrScanner.checkingEligibility")}
              </p>
              <p className="text-xs text-[#64748B] mt-1">
                {t("qrScanner.checkingEligibilitySubtext") ||
                  "Verifying available loyalty rewards for this customer."}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QrScanner;