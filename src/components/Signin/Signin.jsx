// import { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import Confetti from "react-confetti";
// import { useTranslation } from 'react-i18next';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   Eye,
//   EyeOff,
//   Lock,
//   Mail,
//   RefreshCw,
//   BarChart,
//   Users,
//   Star,
//   CheckCircle,
//   Check,
//   AlertCircle,
//   Puzzle,
//   ShieldCheck,
//   User,
//   Store,
//   Users as UsersIcon,
//   ArrowLeft,
//   LogIn,
// } from "lucide-react";
// import { API_BASE_URL } from '../../apiConfig';

// function FloatingInput({
//   label,
//   name,
//   value,
//   onChange,
//   type = "text",
//   Icon,
//   ToggleIcon,
//   onToggle,
// }) {
//   return (
//     <div className="relative pt-6">
//       <label
//         htmlFor={name}
//         className={`absolute left-0 text-sm font-medium transition-all duration-300 pointer-events-none 
//           ${value ? "text-xs top-1 text-blue-600" : "text-base top-4 text-gray-500"} `}
//       >
//         {label}
//       </label>
//       {Icon && <Icon className="absolute left-0 top-8 h-5 w-5 text-blue-500" />}
//       <input
//         type={type}
//         name={name}
//         value={value}
//         onChange={onChange}
//         className="w-full h-10 pl-7 text-base text-gray-800 bg-transparent border-b border-gray-300 focus:outline-none focus:border-blue-600 transition duration-200"
//         required
//       />
//       {ToggleIcon && (
//         <button
//           type="button"
//           onClick={onToggle}
//           className="absolute right-0 top-8 text-gray-400 hover:text-blue-600 transition"
//         >
//           <ToggleIcon className="h-5 w-5" />
//         </button>
//       )}
//     </div>
//   );
// }

// const DemoFeature = ({ icon: Icon, title, description, delay }) => (
//   <motion.div 
//     initial={{ opacity: 0, y: 10 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ delay, duration: 0.5 }}
//     className="flex items-center space-x-5 p-2 rounded-[0.5rem] bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.05] transition-all duration-300 group"
//   >
//     <div className="flex-shrink-0 p-2 bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-md border border-blue-500/20 group-hover:scale-110 transition-transform duration-500">
//       <Icon className="w-5 h-5 text-blue-500" strokeWidth={1.5} />
//     </div>
//     <div>
//       <h4 className="text-md font-semibold text-white tracking-wide">{title}</h4>
//       <p className="text-slate-400 mt-0.5 text-sm font-light leading-snug">{description}</p>
//     </div>
//   </motion.div>
// );

// const RoleCard = ({ roleInfo, onClick, disabled, isSelected }) => {
//   const { t } = useTranslation();
//   const { role, displayName } = roleInfo;

//   const icons = {
//     USER: User,
//     SHOPKEEPER: Store,
//     EMPLOYEE: UsersIcon,
//   };
//   const Icon = icons[role] || ShieldCheck;

//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       disabled={disabled}
//       className={`
//         w-full max-auto p-2 rounded-lg transition-all duration-300 text-left relative
//         border-1 flex items-center justify-between group
//         ${disabled
//           ? "bg-slate-50 border-slate-100 cursor-not-allowed opacity-50"
//           : isSelected
//           ? "bg-white border-blue-500 shadow-md shadow-blue-500/10 ring-1 ring-blue-500/20 scale-[1.02]"
//           : "bg-white border-slate-100 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/50"
//         }
//       `}
//     >
//       <div className="flex items-center gap-4">
//         {/* Soft Icon Container */}
//         <div className={`
//           p-2 rounded-full 
//           ${isSelected ? "bg-blue-500 text-white" : "bg-slate-50 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600"}
//         `}>
//           <Icon className="w-5 h-5" strokeWidth={isSelected ? 2.5 : 2} />
//         </div>

//         <div className="flex flex-col">
//           <span className={`
//             font-bold tracking-tight transition-colors duration-300
//             ${isSelected ? "text-slate-900" : "text-slate-700"}
//           `}>
//             {role === "USER"
//               ? t("signin.roles.customer")
//               : role === "SHOPKEEPER"
//               ? t("signin.roles.shopOwner")
//               : t("signin.roles.employee")}
//           </span>
//           <span className="text-sm text-slate-400 font-medium tracking-wide">
//             {displayName}
//           </span>
//         </div>
//       </div>

//       {/* Modern Check Indicator */}
//       <div className="relative flex items-center justify-center">
//         <div className={`
//           w-5 h-5 rounded-full border-1 flex items-center justify-center
//           ${isSelected 
//             ? "bg-blue-500 border-blue-500 scale-110" 
//             : "border-slate-200 bg-transparent group-hover:border-blue-300"
//           }
//         `}>
//           {isSelected && (
//             <motion.div
//               initial={{ scale: 0, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//             >
//               <Check className="w-4 h-4 text-white" strokeWidth={3} />
//             </motion.div>
//           )}
//         </div>
//       </div>

//       {/* Subtle Glow Effect for Selection */}
//       {isSelected && (
//         <div className="absolute inset-0 rounded-lg bg-blue-500/5 -z-10 animate-pulse" />
//       )}
//     </button>
//   );
// };

// const Signin = () => {
//   const { t } = useTranslation();
//   const navigate = useNavigate();
//   const canvasRef = useRef(null);

//   const [step, setStep] = useState("password");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [captchaInput, setCaptchaInput] = useState("");
//   const [captchaText, setCaptchaText] = useState("");
//   const [roles, setRoles] = useState([]);
//   const [employeeShops, setEmployeeShops] = useState([]);
//   const [showShopSelection, setShowShopSelection] = useState(false);
//   const [selectedRoleInfo, setSelectedRoleInfo] = useState(null);
//   const [error, setError] = useState("");
//   const [subscriptionMessage, setSubscriptionMessage] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   useEffect(() => {
//     if (subscriptionMessage) {
//       let sec = 5;
//       const el = document.getElementById("countdown");
//       const timer = setInterval(() => {
//         sec--;
//         if (el) el.textContent = sec.toString();
//         if (sec <= 0) clearInterval(timer);
//       }, 1000);
//       return () => clearInterval(timer);
//     }
//   }, [subscriptionMessage]);

//   useEffect(() => {
//     const timer = setTimeout(() => generateCaptcha(), 100);
//     return () => clearTimeout(timer);
//   }, []);

//   const generateCaptcha = () => {
//     // const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
//     const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
//     let text = "";
//     for (let i = 0; i < 6; i++) {
//       text += chars.charAt(Math.floor(Math.random() * chars.length));
//     }
//     setCaptchaText(text);

//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;

//     ctx.clearRect(0, 0, 120, 40);
//     ctx.font = "bold 22px Arial";
//     ctx.fillStyle = "#7a7c7f";
//     ctx.save();
//     ctx.translate(10, 28);
//     ctx.rotate(-0.03 * Math.PI + Math.random() * 0.1 - 0.03);
//     ctx.fillText(text, 0, 0);
//     ctx.restore();

//     ctx.strokeStyle = "#7a7c7f";
//     ctx.lineWidth = 1;
//     for (let i = 0; i < 3; i++) {
//       ctx.beginPath();
//       ctx.moveTo(Math.random() * 120, Math.random() * 40);
//       ctx.lineTo(Math.random() * 120, Math.random() * 40);
//       ctx.stroke();
//     }
//   };

//   const handlePasswordSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSubscriptionMessage(null);
//     setShowShopSelection(false);
//     setEmployeeShops([]);
//     setSelectedRoleInfo(null);

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       setError(t("signin.error.invalidEmail"));
//       return;
//     }

//     // if (captchaInput.trim().toUpperCase() !== captchaText) {
//     if (captchaInput.trim() !== captchaText) {
//       setError(t("signin.error.invalidCaptcha"));
//       generateCaptcha();
//       setCaptchaInput("");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch(
//         `${API_BASE_URL}/api/auth/signIn/step1`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ email, password }),
//           credentials: "include",
//         }
//       );

//       const data = await res.json();

//       if (!res.ok) {
//         if (data.error?.includes("subscription") && data.error?.includes("Loyalty")) {
//           setSubscriptionMessage(t("signin.subscriptionMessage"));
//           setTimeout(() => {
//             window.location.href = "https://subscription.ifaceh.com/subscription";
//           }, 5000);
//           return;
//         }
//         throw new Error(data.message || data.error || t("signin.error.invalidCredentials"));
//       }

//       // Single role → auto login
//       if (data.role || (data.roles && data.roles.length === 1)) {
//         finishLogin(data);
//         return;
//       }

//       // Multiple roles → group EMPLOYEE shops
//       if (data.roles && data.roles.length > 1) {
//         const groupedRoles = [];
//         const employeeRoles = [];

//         data.roles.forEach(r => {
//           if (r.role === "EMPLOYEE") {
//             employeeRoles.push(r);
//           } else {
//             groupedRoles.push(r);
//           }
//         });

//         if (employeeRoles.length > 0) {
//           groupedRoles.push({
//             role: "EMPLOYEE",
//             displayName: employeeRoles.length === 1 
//               ? employeeRoles[0].displayName 
//               : `${employeeRoles.length} Shops`,
//             _shops: employeeRoles
//           });
//         }

//         setRoles(groupedRoles);
//         setStep("role");
//       } else {
//         setError(t("signin.error.noRoles"));
//       }
//     } catch (err) {
//       setError(err.message);
//       generateCaptcha();
//       setCaptchaInput("");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Select a role/shop (just highlight, no login yet)
//   const handleRoleSelect = (roleInfo) => {
//     if (roleInfo.role !== "EMPLOYEE") {
//       setSelectedRoleInfo(roleInfo);
//       return;
//     }

//     const shops = roleInfo._shops || [roleInfo];
//     if (shops.length === 1) {
//       setSelectedRoleInfo(shops[0]);
//     } else {
//       setEmployeeShops(shops);
//       setShowShopSelection(true);
//     }
//   };

//   // Final login when user clicks the "Sign In" button
//   const performLogin = async () => {
//     if (!selectedRoleInfo) {
//       setError("Please select a role/shop first");
//       return;
//     }

//     setLoading(true);
//     setError("");

//     try {
//       const payload = {
//         email,
//         password,
//         role: selectedRoleInfo.role,
//         contextId: selectedRoleInfo.refId
//       };

//       const res = await fetch(
//         `${API_BASE_URL}/api/auth/signIn/step2`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//           credentials: "include",
//         }
//       );

//       const data = await res.json();

//       if (!res.ok) throw new Error(data.error || data.message || "Login failed");

//       finishLogin(data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const finishLogin = (data) => {
//     let loginRole = data.role;   
//     let loginId = data.id;        
//     let loginName = data.name;

//     // Handle single role auto-login (when backend sends direct response)
//     if (data.roles && data.roles.length === 1) {
//       const single = data.roles[0];
//       loginRole = single.role;
//       loginId = single.refId;
//       loginName = single.displayName;
//     }

//     localStorage.setItem("isLoggedIn", "true");
//     localStorage.setItem("id", String(loginId || ""));
//     localStorage.setItem("name", loginName || "");
//     localStorage.setItem("companyEmail", data.companyEmail || "");
//     localStorage.setItem("role", loginRole || "");
//     localStorage.setItem("email", data.email || "");
//     localStorage.setItem("country", data.country || "");

//     if (data.allowedApplications) {
//       localStorage.setItem("allowedApplications", JSON.stringify(data.allowedApplications));
//     }

//     if (loginRole === "EMPLOYEE" && data.userId) {
//       localStorage.setItem("employeeUserId", data.userId);
//     }

//     setSuccess(true);

//     setTimeout(() => {
//       if (loginRole === "SHOPKEEPER") {
//         navigate("/shopkeeper/dashboard");
//       } else if (loginRole === "USER") {
//         navigate("/user/dashboard");
//       } else if (loginRole === "EMPLOYEE") {
//         navigate("/employee/dashboard");
//       } else {
//         setError(t("signin.error.unknownRole", { role: loginRole }));
//       }
//     }, 1500);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center py-16">
//       <div className="w-full max-w-md md:max-w-xl lg:max-w-5xl flex bg-white shadow-md border border-slate-100 rounded-xl overflow-hidden animate-fade-in-up">
      
//         {/* left side */}
//         <div className="hidden lg:flex w-6/12 bg-slate-900 p-10 flex-col justify-center relative overflow-hidden">
//           {/* Modern Atmospheric Background */}
//           <div className="absolute top-0 -left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] animate-pulse" />
//           <div className="absolute bottom-0 -right-20 w-96 h-96 bg-sky-500/20 rounded-full blur-[120px]" />
          
//           {/* Subtle Grid - Softened */}
//           <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100" />
//           {/* <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:40px_40px]"></div> */}

//           <div className="relative z-10 space-y-10">
//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.8 }}
//               className="space-y-4"
//             >
//               <span className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-xs font-bold uppercase tracking-widest">
//                 {t("signin.hero.tagline")}
//               </span>
//               <h1 className="text-4xl font-semibold text-white leading-[1.1] tracking-tight">
//                 {t("signin.hero.title")}
//               </h1>
//               <p className="text-slate-400 text-lg max-w-md font-light leading-relaxed">
//                 {t("signin.hero.subtitle")}
//               </p>
//             </motion.div>

//             <div className="space-y-4">
//               <DemoFeature icon={BarChart} title={t("signin.features.track")} description={t("signin.features.trackDesc")} delay={0.1} />
//               <DemoFeature icon={Users} title={t("signin.features.engage")} description={t("signin.features.engageDesc")} delay={0.2} />
//               <DemoFeature icon={Star} title={t("signin.features.reward")} description={t("signin.features.rewardDesc")} delay={0.3} />
//             </div>
//           </div>
//         </div>

//         {/* right Side - Form */}
//         <div className="w-full lg:w-6/12 p-8 md:p-10 flex flex-col justify-center">
//             <h2 className="text-3xl font-extrabold text-gray-900 mb-2">{t("signin.title")}</h2>
//             <p className="text-gray-500 mb-6">{t("signin.subtitle")}</p>
        
//             {error && (
//               <p className="text-red-600 text-sm mb-4 p-3 bg-red-50 border-l-4 border-red-500 rounded-r text-center">
//                 {error}
//               </p>
//             )}

//             {subscriptionMessage && (
//               <div className="mb-4 p-3 bg-amber-50 border-l-4 border-amber-600 rounded-r text-center">
//                 <AlertCircle className="inline w-4 h-4 mr-2 text-amber-700" />
//                 <span className="text-amber-800 font-medium">{subscriptionMessage}</span>
//                 <div className="mt-2 text-xs text-amber-600">
//                   {t("signin.redirecting")} <span id="countdown">5</span> s…
//                 </div>
//               </div>
//             )}

//             {success && (
//               <div className="mb-4 text-emerald-600 text-sm p-3 bg-emerald-50 border-l-4 border-emerald-500 rounded-r text-center">
//                 <CheckCircle className="inline w-4 h-4 mr-2" /> {t("signin.success")}
//                 <Confetti
//                   recycle={false}
//                   numberOfPieces={100}
//                   width={450}
//                   height={500}
//                   className="absolute top-0 left-1/2 transform -translate-x-1/2"
//                 />
//               </div>
//             )}

//             {/* STEP 1: Password */}
//             {step === "password" && (
//               <form onSubmit={handlePasswordSubmit} className="space-y-6">
//                 <FloatingInput label={t("signin.emailLabel")} name="email" value={email} onChange={(e) => setEmail(e.target.value)} type="email" Icon={Mail} />
//                 <FloatingInput
//                   label={t("signin.passwordLabel")}
//                   name="password"
//                   type={showPassword ? "text" : "password"}
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   Icon={Lock}
//                   ToggleIcon={showPassword ? EyeOff : Eye}
//                   onToggle={() => setShowPassword(!showPassword)}
//                 />

//                 <div className="space-y-4 pt-1">
//                   <div className="flex items-center justify-left">
//                     <canvas ref={canvasRef} width={120} height={40} className="border border-slate-300 shadow-sm rounded-md bg-white mr-4" />
//                     <button
//                       type="button"
//                       onClick={generateCaptcha}
//                       className="flex items-center gap-2 text-sm bg-slate-900 text-white px-2 py-2 rounded-full hover:bg-blue-600 transition duration-150 shadow-md"
//                       aria-label={t("signin.refreshCaptcha")}
//                     >
//                       <RefreshCw className="w-4 h-4" />
//                     </button>
//                   </div>
//                   <FloatingInput label={t("signin.captchaLabel")} name="captcha" value={captchaInput} onChange={(e) => setCaptchaInput(e.target.value)} Icon={Puzzle} />
//                 </div>

//                 <div className="flex justify-end pt-2">
//                   <button type="button" onClick={() => navigate("/forgot-password")} className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline transition">
//                     {t("signin.forgotPassword")}
//                   </button>
//                 </div>

//                 <motion.button
//                   whileHover={!loading ? { scale: 1.01, y: -2 } : {}}
//                   whileTap={!loading ? { scale: 0.98 } : {}}
//                   type="submit"
//                   disabled={loading}
//                   className={`
//                     w-full relative py-2 px-6 rounded-full text-md font-bold tracking-wide
//                     transition-all duration-300 overflow-hidden
//                     ${loading 
//                       ? "bg-slate-100 text-slate-400 cursor-wait" 
//                       : "bg-slate-900 text-white hover:bg-blue-600 shadow-md shadow-blue-500/10 active:shadow-inner"
//                     }
//                   `}
//                 >
//                   <span className="flex items-center justify-center gap-3">
//                     {loading ? (
//                       <>
//                         {/* Modern Minimal Spinner */}
//                         <div className="relative flex items-center justify-center w-5 h-5">
//                           <div className="absolute inset-0 border-2 border-slate-300 rounded-full opacity-20"></div>
//                           <div className="absolute inset-0 border-2 border-slate-600 border-t-transparent rounded-full animate-spin"></div>
//                         </div>
//                         <span className="text-slate-500 font-medium tracking-normal">
//                           {t("signin.loggingIn")}
//                         </span>
//                       </>
//                     ) : (
//                       <>
//                         <span className="translate-y-[0.5px]">{t("signin.signInButton")}</span>
//                       </>
//                     )}
//                   </span>

//                   {/* Soft Shine Effect on Hover (Optional Overlay) */}
//                   {!loading && (
//                     <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:animate-[shimmer_2s_infinite] transition-transform pointer-events-none" />
//                   )}
//                 </motion.button>
//               </form>
//             )}

//             {/* STEP 2: Role Selection */}
//             {step === "role" && !showShopSelection && (
//               <motion.div 
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 className="mt-8 space-y-6"
//               >
//                 {/* Header Section */}
//                 <div className="text-center mb-6">
//                   <h3 className="text-xl font-semibold text-slate-800 tracking-tight">
//                     {t("signin.chooseRole")}
//                   </h3>
//                 </div>

//                 {/* Role Cards Container */}
//                 <div className="space-y-3 max-h-[340px]">
//                   {roles.map((r, idx) => (
//                     <RoleCard
//                       key={`${r.role}-${idx}`}
//                       roleInfo={r}
//                       onClick={() => handleRoleSelect(r)}
//                       disabled={loading}
//                       isSelected={
//                         selectedRoleInfo && 
//                         selectedRoleInfo.role === r.role && 
//                         (!r._shops || selectedRoleInfo.refId === r.refId)
//                       }
//                     />
//                   ))}
//                 </div>

//                 {/* Actions Section */}
//                 <div className="space-y-4 pt-2">
//                   <button
//                     onClick={performLogin}
//                     disabled={!selectedRoleInfo || loading}
//                     className={`
//                       w-full flex items-center justify-center gap-3 py-2 px-6 
//                       rounded-full text-base font-bold transition-all duration-300
//                       shadow-sm hover:shadow-md active:scale-[0.98]
//                       ${!selectedRoleInfo || loading 
//                         ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
//                         : "bg-slate-900 text-white hover:bg-blue-600 shadow-blue-200"
//                       }
//                     `}
//                   >
//                     {loading ? (
//                       <motion.div
//                         animate={{ rotate: 360 }}
//                         transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
//                         className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
//                       />
//                     ) : (
//                       <LogIn className="w-5 h-5 opacity-90" />
//                     )}
//                     <span>{loading ? t("signin.loggingIn") : t("signin.signInButton")}</span>
//                   </button>

//                   <button
//                     onClick={() => setStep("password")}
//                     className="group w-full py-2 text-sm text-slate-500 hover:text-slate-800 transition-colors flex items-center justify-center gap-2"
//                   >
//                     <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
//                     <span className="font-medium tracking-wide">{t("signin.backToPassword")}</span>
//                   </button>
//                 </div>
//               </motion.div>
//             )}

//             {showShopSelection && (
//               <motion.div 
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 className="mt-8 space-y-8"
//               > 
//                 {/* Section Header */}
//                 <div className="text-center space-y-2">
//                   <h3 className="text-2xl font-semibold text-slate-800 tracking-tight">
//                     {t("signin.chooseShop") || "Select Your Shop"}
//                   </h3>
//                 </div>

//                 {/* Modern Responsive Grid */}
//                 <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 max-w-2xl mx-auto px-2">
//                   {employeeShops.map((shop) => {
//                     const isSelected = selectedRoleInfo && selectedRoleInfo.refId === shop.refId;
                    
//                     return (
//                       <motion.div
//                         key={shop.refId}
//                         whileHover={!loading ? { y: -4, scale: 1.02 } : {}}
//                         whileTap={!loading ? { scale: 0.98 } : {}}
//                         onClick={() => !loading && handleRoleSelect(shop)}
//                         className={`
//                           relative flex flex-col items-center p-2 rounded-[0.5rem] cursor-pointer
//                           transition-all duration-300 border-2 text-center
//                           ${loading ? "opacity-50 cursor-not-allowed" : ""}
//                           ${isSelected 
//                             ? "bg-emerald-50/50 border-blue-500 shadow-xl shadow-blue-500/10" 
//                             : "bg-white border-slate-100 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/50"
//                           }
//                         `}
//                       >
//                         {/* Shop Logo Container */}
//                         <div className={`
//                           w-16 h-16 sm:w-20 sm:h-20 rounded-lg flex items-center justify-center 
//                           bg-white shadow-sm border border-slate-50 overflow-hidden mb-4
//                           ${isSelected ? "ring-2 ring-blue-100" : ""}
//                         `}>
//                           {shop.shopLogoBase64 ? (
//                             <img
//                               src={`data:image/png;base64,${shop.shopLogoBase64}`}
//                               alt={shop.displayName}
//                               className="w-full h-full object-cover"
//                             />
//                           ) : (
//                             <div className="w-full h-full bg-slate-50 flex items-center justify-center">
//                               <Store className="w-8 h-8 text-slate-500" />
//                             </div>
//                           )}
//                         </div>

//                         {/* Shop Name */}
//                         <h4 className={`text-sm font-bold leading-tight transition-colors duration-300
//                           ${isSelected ? "text-blue-700" : "text-slate-700"}
//                         `}> 
//                           {shop.displayName}
//                         </h4>
                        
//                         {/* Subtle Selection Badge */}
//                         <AnimatePresence>
//                           {isSelected && (
//                             <motion.div 
//                               initial={{ scale: 0, opacity: 0 }}
//                               animate={{ scale: 1, opacity: 1 }}
//                               exit={{ scale: 0, opacity: 0 }}
//                               className="absolute top-1 right-3 bg-blue-500 rounded-full p-1 shadow-md border-2 border-white"
//                             >
//                               <Check className="w-3 h-3 text-white" strokeWidth={4} />
//                             </motion.div>
//                           )}
//                         </AnimatePresence>
//                       </motion.div>
//                     );
//                   })}
//                 </div>

//                 {/* Action Footer */}
//                 <div className="flex flex-col items-center gap-4 pt-4">
//                   <button
//                     onClick={performLogin}
//                     disabled={!selectedRoleInfo || loading}
//                     className={`
//                       w-full max-w-sm flex items-center justify-center gap-3 py-2 px-8 
//                       rounded-full text-md font-bold transition-all duration-300
//                       ${!selectedRoleInfo || loading 
//                         ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
//                         : "bg-slate-900 text-white hover:bg-blue-600 shadow-sm active:scale-95"
//                       }
//                     `}
//                   >
//                     {loading ? (
//                       <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                     ) : (
//                       <LogIn className="w-5 h-5" />
//                     )}
//                     <span>{loading ? t("signin.loggingIn") : t("signin.signInButton")}</span>
//                   </button>

//                   <button
//                     onClick={() => {
//                       setShowShopSelection(false);
//                       setEmployeeShops([]);
//                       setSelectedRoleInfo(null);
//                     }}
//                     className="group flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors"
//                   >
//                     <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
//                     {t("signin.back") || "Back to Roles"}
//                   </button>
//                 </div>
//               </motion.div>
//             )}
//         </div>
//       </div>

//       <style>{`
//         @keyframes fade-in-up {
//           from { opacity: 0; transform: translateY(20px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         .animate-fade-in-up { animation: fade-in-up 0.6s ease-out forwards; }
//       `}</style>
//     </div>
//   );
// };

// export default Signin;















// import { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import Confetti from "react-confetti";
// import { useTranslation } from "react-i18next";
// import { motion } from "framer-motion";
// import {
//   Eye,
//   EyeOff,
//   Lock,
//   Mail,
//   RefreshCw,
//   BarChart,
//   Users,
//   Star,
//   CheckCircle,
//   AlertCircle,
//   Puzzle,
// } from "lucide-react";
// import { API_BASE_URL } from "../../apiConfig";

// function FloatingInput({
//   label,
//   name,
//   value,
//   onChange,
//   type = "text",
//   Icon,
//   ToggleIcon,
//   onToggle,
// }) {
//   return (
//     <div className="relative pt-6">
//       <label
//         htmlFor={name}
//         className={`absolute left-0 text-sm font-medium transition-all duration-300 pointer-events-none
//           ${
//             value
//               ? "text-xs top-1 text-blue-600"
//               : "text-base top-4 text-gray-500"
//           }`}
//       >
//         {label}
//       </label>

//       {Icon && (
//         <Icon className="absolute left-0 top-8 h-5 w-5 text-blue-500" />
//       )}

//       <input
//         id={name}
//         type={type}
//         name={name}
//         value={value}
//         onChange={onChange}
//         className="w-full h-10 pl-7 text-base text-gray-800 bg-transparent border-b border-gray-300 focus:outline-none focus:border-blue-600 transition duration-200"
//         required
//         autoComplete={
//           name === "email" ? "username" : "current-password"
//         }
//       />

//       {ToggleIcon && (
//         <button
//           type="button"
//           onClick={onToggle}
//           className="absolute right-0 top-8 text-gray-400 hover:text-blue-600 transition"
//           aria-label="Toggle password visibility"
//         >
//           <ToggleIcon className="h-5 w-5" />
//         </button>
//       )}
//     </div>
//   );
// }

// const DemoFeature = ({ icon: Icon, title, description, delay }) => (
//   <motion.div
//     initial={{ opacity: 0, y: 10 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ delay, duration: 0.5 }}
//     className="flex items-center space-x-5 p-2 rounded-[0.5rem] bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.05] transition-all duration-300 group"
//   >
//     <div className="flex-shrink-0 p-2 bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-md border border-blue-500/20 group-hover:scale-110 transition-transform duration-500">
//       <Icon
//         className="w-5 h-5 text-blue-500"
//         strokeWidth={1.5}
//       />
//     </div>

//     <div>
//       <h4 className="text-md font-semibold text-white tracking-wide">
//         {title}
//       </h4>
//       <p className="text-slate-400 mt-0.5 text-sm font-light leading-snug">
//         {description}
//       </p>
//     </div>
//   </motion.div>
// );

// const Signin = () => {
//   const { t } = useTranslation();
//   const navigate = useNavigate();
//   const canvasRef = useRef(null);

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [captchaInput, setCaptchaInput] = useState("");
//   const [captchaText, setCaptchaText] = useState("");

//   const [error, setError] = useState("");
//   const [subscriptionMessage, setSubscriptionMessage] = useState(null);

//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   // Subscription redirect countdown
//   useEffect(() => {
//     if (!subscriptionMessage) return;

//     let sec = 5;
//     const element = document.getElementById("countdown");

//     const timer = setInterval(() => {
//       sec--;

//       if (element) {
//         element.textContent = sec.toString();
//       }

//       if (sec <= 0) {
//         clearInterval(timer);
//       }
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [subscriptionMessage]);

//   // Generate CAPTCHA when page loads
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       generateCaptcha();
//     }, 100);

//     return () => clearTimeout(timer);
//   }, []);

//   // CAPTCHA generation
//   const generateCaptcha = () => {
//     const chars =
//       "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";

//     let generatedText = "";

//     for (let i = 0; i < 6; i++) {
//       generatedText += chars.charAt(
//         Math.floor(Math.random() * chars.length)
//       );
//     }

//     setCaptchaText(generatedText);

//     const canvas = canvasRef.current;

//     if (!canvas) return;

//     const ctx = canvas.getContext("2d");

//     if (!ctx) return;

//     ctx.clearRect(0, 0, 120, 40);

//     ctx.font = "bold 22px Arial";
//     ctx.fillStyle = "#7a7c7f";

//     ctx.save();
//     ctx.translate(10, 28);
//     ctx.rotate(-0.03 * Math.PI + Math.random() * 0.1 - 0.03);
//     ctx.fillText(generatedText, 0, 0);
//     ctx.restore();

//     ctx.strokeStyle = "#7a7c7f";
//     ctx.lineWidth = 1;

//     for (let i = 0; i < 3; i++) {
//       ctx.beginPath();
//       ctx.moveTo(Math.random() * 120, Math.random() * 40);
//       ctx.lineTo(Math.random() * 120, Math.random() * 40);
//       ctx.stroke();
//     }
//   };

//   // Save login response and navigate to the correct dashboard
//   const finishLogin = (data) => {
//     const loginRole = data.role;
//     const loginId = data.id;
//     const loginName = data.name;

//     if (!loginRole) {
//       setError(
//         t("signin.error.unknownRole", {
//           role: "Unknown",
//         })
//       );
//       return;
//     }

//     localStorage.setItem("isLoggedIn", "true");
//     localStorage.setItem("id", String(loginId || ""));
//     localStorage.setItem("name", loginName || "");
//     localStorage.setItem("companyEmail", data.companyEmail || "");
//     localStorage.setItem("role", loginRole);
//     localStorage.setItem("email", data.email || email);
//     localStorage.setItem("country", data.country || "");

//     if (data.allowedApplications) {
//       localStorage.setItem(
//         "allowedApplications",
//         JSON.stringify(data.allowedApplications)
//       );
//     }

//     if (loginRole === "EMPLOYEE" && data.userId) {
//       localStorage.setItem(
//         "employeeUserId",
//         String(data.userId)
//       );
//     }

//     setSuccess(true);

//     setTimeout(() => {
//       switch (loginRole) {
//         case "SHOPKEEPER":
//           navigate("/shopkeeper/dashboard", { replace: true });
//           break;

//         case "USER":
//           navigate("/user/dashboard", { replace: true });
//           break;

//         case "EMPLOYEE":
//           navigate("/employee/dashboard", { replace: true });
//           break;

//         default:
//           localStorage.removeItem("isLoggedIn");
//           localStorage.removeItem("role");

//           setSuccess(false);
//           setError(
//             t("signin.error.unknownRole", {
//               role: loginRole,
//             })
//           );
//       }
//     }, 1200);
//   };

//   // Step 1: Verify email and password
//   const handlePasswordSubmit = async (e) => {
//     e.preventDefault();

//     setError("");
//     setSubscriptionMessage(null);
//     setSuccess(false);

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailRegex.test(email.trim())) {
//       setError(t("signin.error.invalidEmail"));
//       return;
//     }

//     // CAPTCHA validation
//     if (
//       !captchaText ||
//       captchaInput.trim() !== captchaText
//     ) {
//       setError(t("signin.error.invalidCaptcha"));
//       generateCaptcha();
//       setCaptchaInput("");
//       return;
//     }

//     setLoading(true);

//     try {
//       const res = await fetch(
//         `${API_BASE_URL}/api/auth/signIn/step1`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             email: email.trim(),
//             password,
//           }),
//           credentials: "include",
//         }
//       );

//       const data = await res.json();

//       if (!res.ok) {
//         const errorMessage =
//           data.message || data.error || "";

//         if (
//           errorMessage.toLowerCase().includes("subscription") &&
//           errorMessage.toLowerCase().includes("loyalty")
//         ) {
//           setSubscriptionMessage(
//             t("signin.subscriptionMessage")
//           );

//           setTimeout(() => {
//             window.location.href =
//               "https://subscription.ifaceh.com/subscription";
//           }, 5000);

//           return;
//         }

//         throw new Error(
//           errorMessage || t("signin.error.invalidCredentials")
//         );
//       }

//       // Case 1: Single account - login directly
//       if (
//         data.role ||
//         (Array.isArray(data.roles) && data.roles.length === 1)
//       ) {
//         finishLogin(data);
//         return;
//       }

//       // Case 2: Multiple accounts - open separate account selection page
//       if (
//         Array.isArray(data.roles) &&
//         data.roles.length > 1
//       ) {
//         navigate("/select-account", {
//           replace: true,
//         });

//         return;
//       }

//       // No account returned
//       setError(t("signin.error.noRoles"));

//       generateCaptcha();
//       setCaptchaInput("");
//     } catch (err) {
//       console.error("Sign-in error:", err);

//       setError(
//         err.message || t("signin.error.invalidCredentials")
//       );

//       generateCaptcha();
//       setCaptchaInput("");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center py-16 px-4 bg-slate-50">
//       <div className="w-full max-w-md md:max-w-xl lg:max-w-5xl flex bg-white shadow-md border border-slate-100 rounded-xl overflow-hidden animate-fade-in-up">

//         {/* Left Side */}
//         <div className="hidden lg:flex w-6/12 bg-slate-900 p-10 flex-col justify-center relative overflow-hidden">

//           <div className="absolute top-0 -left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] animate-pulse" />

//           <div className="absolute bottom-0 -right-20 w-96 h-96 bg-sky-500/20 rounded-full blur-[120px]" />

//           <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100" />

//           <div className="relative z-10 space-y-10">

//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.8 }}
//               className="space-y-4"
//             >
//               <span className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-xs font-bold uppercase tracking-widest">
//                 {t("signin.hero.tagline")}
//               </span>

//               <h1 className="text-4xl font-semibold text-white leading-[1.1] tracking-tight">
//                 {t("signin.hero.title")}
//               </h1>

//               <p className="text-slate-400 text-lg max-w-md font-light leading-relaxed">
//                 {t("signin.hero.subtitle")}
//               </p>
//             </motion.div>

//             <div className="space-y-4">
//               <DemoFeature
//                 icon={BarChart}
//                 title={t("signin.features.track")}
//                 description={t("signin.features.trackDesc")}
//                 delay={0.1}
//               />

//               <DemoFeature
//                 icon={Users}
//                 title={t("signin.features.engage")}
//                 description={t("signin.features.engageDesc")}
//                 delay={0.2}
//               />

//               <DemoFeature
//                 icon={Star}
//                 title={t("signin.features.reward")}
//                 description={t("signin.features.rewardDesc")}
//                 delay={0.3}
//               />
//             </div>
//           </div>
//         </div>

//         {/* Right Side - Sign In Form */}
//         <div className="w-full lg:w-6/12 p-8 md:p-10 flex flex-col justify-center">

//           <div className="mb-8">
//             <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
//               {t("signin.title")}
//             </h2>

//             <p className="text-gray-500">
//               {t("signin.subtitle")}
//             </p>
//           </div>

//           {/* Error Message */}
//           {error && (
//             <div
//               role="alert"
//               className="text-red-600 text-sm mb-4 p-3 bg-red-50 border-l-4 border-red-500 rounded-r text-center"
//             >
//               {error}
//             </div>
//           )}

//           {/* Subscription Message */}
//           {subscriptionMessage && (
//             <div className="mb-4 p-3 bg-amber-50 border-l-4 border-amber-600 rounded-r text-center">
//               <AlertCircle className="inline w-4 h-4 mr-2 text-amber-700" />

//               <span className="text-amber-800 font-medium">
//                 {subscriptionMessage}
//               </span>

//               <div className="mt-2 text-xs text-amber-600">
//                 {t("signin.redirecting")}{" "}
//                 <span id="countdown">5</span> s…
//               </div>
//             </div>
//           )}

//           {/* Login Success */}
//           {success && (
//             <div className="mb-4 text-emerald-600 text-sm p-3 bg-emerald-50 border-l-4 border-emerald-500 rounded-r text-center">
//               <CheckCircle className="inline w-4 h-4 mr-2" />

//               {t("signin.success")}

//               <Confetti
//                 recycle={false}
//                 numberOfPieces={100}
//                 width={450}
//                 height={500}
//                 className="absolute top-0 left-1/2 transform -translate-x-1/2"
//               />
//             </div>
//           )}

//           {/* Sign In Form */}
//           <form
//             onSubmit={handlePasswordSubmit}
//             className="space-y-6"
//           >
//             {/* Email */}
//             <FloatingInput
//               label={t("signin.emailLabel")}
//               name="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               type="email"
//               Icon={Mail}
//             />

//             {/* Password */}
//             <FloatingInput
//               label={t("signin.passwordLabel")}
//               name="password"
//               type={showPassword ? "text" : "password"}
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               Icon={Lock}
//               ToggleIcon={showPassword ? EyeOff : Eye}
//               onToggle={() => setShowPassword((prev) => !prev)}
//             />

//             {/* CAPTCHA */}
//             <div className="space-y-4 pt-1">
//               <div className="flex items-center gap-4">
//                 <canvas
//                   ref={canvasRef}
//                   width={120}
//                   height={40}
//                   aria-label="CAPTCHA verification code"
//                   className="border border-slate-300 shadow-sm rounded-md bg-white"
//                 />

//                 <button
//                   type="button"
//                   onClick={() => {
//                     generateCaptcha();
//                     setCaptchaInput("");
//                     setError("");
//                   }}
//                   className="flex items-center gap-2 text-sm bg-slate-900 text-white px-3 py-2 rounded-full hover:bg-blue-600 transition duration-150 shadow-md"
//                   aria-label={t("signin.refreshCaptcha")}
//                 >
//                   <RefreshCw className="w-4 h-4" />
//                 </button>
//               </div>

//               <FloatingInput
//                 label={t("signin.captchaLabel")}
//                 name="captcha"
//                 value={captchaInput}
//                 onChange={(e) => setCaptchaInput(e.target.value)}
//                 Icon={Puzzle}
//               />
//             </div>

//             {/* Forgot Password */}
//             <div className="flex justify-end pt-2">
//               <button
//                 type="button"
//                 onClick={() => navigate("/forgot-password")}
//                 className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline transition"
//               >
//                 {t("signin.forgotPassword")}
//               </button>
//             </div>

//             {/* Sign In Button */}
//             <motion.button
//               whileHover={!loading ? { scale: 1.01, y: -2 } : {}}
//               whileTap={!loading ? { scale: 0.98 } : {}}
//               type="submit"
//               disabled={
//                 loading ||
//                 !email.trim() ||
//                 !password ||
//                 !captchaInput.trim()
//               }
//               className={`
//                 w-full relative py-3 px-6 rounded-full text-md font-bold tracking-wide
//                 transition-all duration-300 overflow-hidden
//                 ${
//                   loading ||
//                   !email.trim() ||
//                   !password ||
//                   !captchaInput.trim()
//                     ? "bg-slate-100 text-slate-400 cursor-not-allowed"
//                     : "bg-slate-900 text-white hover:bg-blue-600 shadow-md shadow-blue-500/10 active:shadow-inner"
//                 }
//               `}
//             >
//               <span className="flex items-center justify-center gap-3">
//                 {loading ? (
//                   <>
//                     <div className="relative flex items-center justify-center w-5 h-5">
//                       <div className="absolute inset-0 border-2 border-slate-300 rounded-full opacity-20" />

//                       <div className="absolute inset-0 border-2 border-slate-600 border-t-transparent rounded-full animate-spin" />
//                     </div>

//                     <span className="text-slate-500 font-medium tracking-normal">
//                       {t("signin.loggingIn")}
//                     </span>
//                   </>
//                 ) : (
//                   <span className="translate-y-[0.5px]">
//                     {t("signin.signInButton")}
//                   </span>
//                 )}
//               </span>

//               {!loading && (
//                 <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:animate-[shimmer_2s_infinite] transition-transform pointer-events-none" />
//               )}
//             </motion.button>
//           </form>
//         </div>
//       </div>

//       <style>{`
//         @keyframes fade-in-up {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .animate-fade-in-up {
//           animation: fade-in-up 0.6s ease-out forwards;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Signin;








import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Confetti from 'react-confetti';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  RefreshCw,
  BarChart3,
  Users,
  Star,
  CheckCircle,
  CheckCircle2,
  AlertCircle,
  ArrowRight, 
  Puzzle,
  Sparkles,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import { API_BASE_URL } from '../../apiConfig';
import { clearClientSession } from '../../auth/session';

const SUBSCRIPTION_REDIRECT_URL = 'https://subscription.ifaceh.com/subscription';

function AuthField({
  id,
  label,
  name,
  value,
  onChange,
  type = 'text',
  Icon,
  ToggleIcon,
  onToggle,
  toggleAriaLabel,
  placeholder,
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-xs font-semibold tracking-wide text-slate-700"
      >
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            aria-hidden="true"
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
        )}

        <input
          id={id}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          autoComplete={name === 'email' ? 'username' : 'current-password'}
          className={`w-full h-10 rounded-md border border-slate-200/90 bg-white text-sm font-small text-slate-900 placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-600 focus:ring-3 focus:ring-blue-600/15 outline-none transition-all ${
            Icon ? 'pl-10' : 'pl-4'
          } ${ToggleIcon ? 'pr-10' : 'pr-4'}`}
        />

        {ToggleIcon && (
          <button
            type="button"
            onClick={onToggle}
            aria-label={toggleAriaLabel || 'Toggle password visibility'}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-7 h-7 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <ToggleIcon className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

const DemoFeature = ({ icon: Icon, title, description, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.08 * (index + 1), duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/90 hover:bg-slate-900 border border-slate-800 hover:border-slate-700/90 transition-colors"
  >
    <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/25 flex items-center justify-center shrink-0 mt-0.5">
      <Icon className="w-5 h-5 text-blue-400" strokeWidth={1.85} />
    </div>

    <div className="min-w-0 flex-1">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-white tracking-tight">
          {title}
        </h3>
        <span className="text-[11px] font-mono text-slate-500">
          0{index + 1}
        </span>
      </div>
      <p className="text-slate-400 mt-1 text-xs sm:text-sm leading-relaxed">
        {description}
      </p>
    </div>
  </motion.div>
);

const Signin = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaText, setCaptchaText] = useState('');

  const [error, setError] = useState('');
  const [subscriptionMessage, setSubscriptionMessage] = useState(null);
  const [countdownSec, setCountdownSec] = useState(5);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const drawCaptchaCanvas = useCallback((generatedText) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, 124, 42);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 124, 42);

    ctx.font = 'bold 20px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
    ctx.fillStyle = '#0f172a';
    ctx.textBaseline = 'middle';

    ctx.save();
    ctx.translate(12, 22);
    ctx.rotate(-0.03 * Math.PI + Math.random() * 0.08 - 0.04);
    ctx.fillText(generatedText, 0, 0);
    ctx.restore();

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.moveTo(Math.random() * 124, Math.random() * 42);
      ctx.lineTo(Math.random() * 124, Math.random() * 42);
      ctx.stroke();
    }
  }, []);

  const generateCaptcha = useCallback(() => {
    const chars =
      'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
    let generatedText = '';
    for (let i = 0; i < 6; i += 1) {
      generatedText += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(generatedText);
    drawCaptchaCanvas(generatedText);
  }, [drawCaptchaCanvas]);

  // Subscription redirect countdown
  useEffect(() => {
    if (!subscriptionMessage) return;

    setCountdownSec(5);
    const timer = setInterval(() => {
      setCountdownSec((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [subscriptionMessage]);

  // Generate CAPTCHA when page loads
  useEffect(() => {
    const timer = setTimeout(() => {
      generateCaptcha();
    }, 100);

    return () => clearTimeout(timer);
  }, [generateCaptcha]);

  // Save login response and navigate to the correct dashboard
  const finishLogin = (data) => {
    const loginRole = data.role;
    const loginId = data.id;
    const loginName = data.name;

    // if (!loginRole) {
    //   setError(
    //     t('signin.error.unknownRole', {
    //       role: 'Unknown',
    //     })
    //   );
    //   return;
    // }

    const allowedRoles = ["SHOPKEEPER", "USER", "EMPLOYEE"];

    if (!allowedRoles.includes(loginRole)) {
      clearClientSession();
      setError(
        t("signin.error.unknownRole", {
          role: loginRole || "Unknown",
        })
      );
      return;
    }

    // Start with a clean client session.
    clearClientSession();

    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('id', String(loginId || ''));
    localStorage.setItem('name', loginName || '');
    localStorage.setItem('companyEmail', data.companyEmail || '');
    localStorage.setItem('role', loginRole);
    localStorage.setItem('email', data.email || email);
    localStorage.setItem('country', data.country || '');

    if (data.allowedApplications) {
      localStorage.setItem(
        'allowedApplications',
        JSON.stringify(data.allowedApplications)
      );
    }

    if (loginRole === 'EMPLOYEE' && data.userId) {
      localStorage.setItem('employeeUserId', String(data.userId));
    }

    setSuccess(true);

    setTimeout(() => {
      switch (loginRole) {
        case 'SHOPKEEPER':
          navigate('/shopkeeper/dashboard', { replace: true });
          break;
        case 'USER':
          navigate('/user/dashboard', { replace: true });
          break;
        case 'EMPLOYEE':
          navigate('/employee/dashboard', { replace: true });
          break;
        // default:
        //   localStorage.removeItem('isLoggedIn');
        //   localStorage.removeItem('role');
        //   setSuccess(false);
        default:
          clearClientSession();
          setSuccess(false);
          setError(
            t('signin.error.unknownRole', {
              role: loginRole,
            })
          );
      }
    }, 1200);
  };

  // Step 1: Verify email and password
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSubscriptionMessage(null);
    setSuccess(false);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setError(t('signin.error.invalidEmail'));
      return;
    }

    if (!captchaText || captchaInput.trim() !== captchaText) {
      setError(t('signin.error.invalidCaptcha'));
      generateCaptcha();
      setCaptchaInput('');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/signIn/step1`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
        credentials: 'include',
      });

      const data = await res.json();

      if (!res.ok) {
        const errorMessage = data.message || data.error || '';

        if (
          errorMessage.toLowerCase().includes('subscription') &&
          errorMessage.toLowerCase().includes('loyalty')
        ) {
          setSubscriptionMessage(t('signin.subscriptionMessage'));

          setTimeout(() => {
            window.location.href = SUBSCRIPTION_REDIRECT_URL;
          }, 5000);

          return;
        }

        throw new Error(errorMessage || t('signin.error.invalidCredentials'));
      }

      // Clear stale client session only after successful authentication.
      clearClientSession();

      if (
        data.role ||
        (Array.isArray(data.roles) && data.roles.length === 1)
      ) {
        finishLogin(data);
        return;
      }

      if (Array.isArray(data.roles) && data.roles.length > 1) {
        navigate('/select-account', {
          replace: true,
        });
        return;
      }

      setError(t('signin.error.noRoles'));
      generateCaptcha();
      setCaptchaInput('');
    } catch (err) {
      console.error('Sign-in error:', err);
      setError(err.message || t('signin.error.invalidCredentials'));
      generateCaptcha();
      setCaptchaInput('');
    } finally {
      setLoading(false);
    }
  };

  const isSubmitDisabled =
    loading || !email.trim() || !password || !captchaInput.trim();

  return (
    <section className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-white text-slate-900">
      
      {/* LEFT SIDE: Unified Loyalty SaaS Platform */}
      <aside className="hidden lg:flex lg:min-h-screen flex-col justify-between bg-[#0B1020] px-10 xl:px-14 py-9 xl:py-11 relative overflow-hidden border-r border-white/[0.07]">
        {/* Subtle Ambient Glows & Hairline Grid */}
        <div
          aria-hidden="true"
          className="absolute -top-36 -left-32 w-[460px] h-[460px] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-sky-500/10 blur-[120px] pointer-events-none"
        />
        {/* <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        /> */}

        {/* Top Brand & Environment Bar */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* <div className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center ring-1 ring-emerald-400/30 shadow-sm">
              <span className="text-xs font-bold tracking-wider text-white">
                LH
              </span>
            </div> */}

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold tracking-tight text-white">
                  Loyalty Platform<span className="text-white">.</span>
                </h2>
                {/* <span className="rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-white/[0.06] text-slate-300 border border-white/10">
                  SaaS
                </span> */}
              </div>
              <p className="text-xs text-slate-400">
                Commerce &amp; Loyalty Operations
              </p>
            </div>
          </div>

          <div className="hidden xl:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-[10px] font-medium text-slate-300">
              Multi-role SSO ready
            </span>
          </div>
        </div>

        {/* Center Value Proposition & Interactive Product Preview */}
        <div className="relative z-10 my-auto py-8 max-w-xl w-full mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-[10px] font-semibold mb-4">
              <Sparkles className="w-3 h-3" aria-hidden="true" />
              <span>Unified Loyalty &amp; Retention Suite</span>
            </div>

            <h1 className="text-2xl font-bold leading-[1.15] tracking-tight text-white">
              Turn repeat visits into{" "}
              <span className="text-blue-400">measurable growth.</span>
            </h1>

            <p className="mt-3.5 text-xs leading-relaxed text-slate-400 max-w-lg">
              Sign in once to access your assigned workspace—whether you run store
              operations, process daily checkouts and QR scans, or track member
              rewards.
            </p>
          </motion.div>

          {/* Product Workspace Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-xl border border-white/10 bg-[#11182C]/95 shadow-2xl overflow-hidden"
          >
            {/* Window / Workspace Bar */}
            <div className="px-4 py-3 border-b border-white/[0.08] bg-white/[0.02] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                <span className="text-xs font-semibold text-slate-200 truncate">
                  Role-Based Workspaces
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/[0.05] border border-white/10 text-[9px] font-medium text-slate-300 shrink-0">
                <Puzzle className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                <span>3 Portals</span>
              </span>
            </div>

            <div className="p-4 space-y-4">
              {/* Three Workspace Cards */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-md bg-white/[0.03] border border-white/[0.08] hover:border-emerald-400/35 transition p-3">
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="w-8 h-8 rounded bg-emerald-500/15 border border-emerald-400/20 flex items-center justify-center">
                      <BarChart3 className="w-4 h-4 text-emerald-300" aria-hidden="true" />
                    </div>
                    <span className="text-[9px] font-semibold text-emerald-300">
                      Owner
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-white">Shopkeeper</p>
                  <p className="text-[11px] leading-snug text-slate-400 mt-0.5">
                    Revenue, staff &amp; plans
                  </p>
                </div>

                <div className="rounded-md bg-white/[0.03] border border-white/[0.08] hover:border-sky-400/35 transition p-3">
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="w-8 h-8 rounded bg-sky-500/15 border border-sky-400/20 flex items-center justify-center">
                      <Users className="w-4 h-4 text-sky-300" aria-hidden="true" />
                    </div>
                    <span className="text-[9px] font-semibold text-sky-300">
                      Staff
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-white">Employee</p>
                  <p className="text-[11px] leading-snug text-slate-400 mt-0.5">
                    Lookup, QR &amp; daily logs
                  </p>
                </div>

                <div className="rounded-md bg-white/[0.03] border border-white/[0.08] hover:border-amber-400/35 transition p-3">
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="w-8 h-8 rounded bg-amber-500/15 border border-amber-400/20 flex items-center justify-center">
                      <Star className="w-4 h-4 text-amber-300" aria-hidden="true" />
                    </div>
                    <span className="text-[9px] font-semibold text-amber-300">
                      Member
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-white">User</p>
                  <p className="text-[11px] leading-snug text-slate-400 mt-0.5">
                    Points, perks &amp; shops
                  </p>
                </div>
              </div>

              {/* Connected Workflow Pipeline */}
              <div className="rounded-md bg-white/[0.025] border border-white/[0.08] p-3.5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Connected loyalty loop
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Shared customer &amp; transaction state across roles
                    </p>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5">
                  <div className="rounded-md bg-white/[0.04] border border-white/[0.08] py-2 px-2 text-center">
                    <p className="text-[11px] font-semibold text-white">1. Track</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Visits &amp; spend</p>
                  </div>

                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />

                  <div className="rounded-md bg-white/[0.04] border border-white/[0.08] py-2 px-2 text-center">
                    <p className="text-[11px] font-semibold text-white">2. Engage</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">QR &amp; referrals</p>
                  </div>

                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />

                  <div className="rounded-md bg-emerald-500/10 border border-emerald-400/25 py-2 px-2 text-center">
                    <p className="text-[11px] font-semibold text-emerald-300">3. Retain</p>
                    <p className="text-[10px] text-emerald-200/75 mt-0.5">Tiered rewards</p>
                  </div>
                </div>
              </div>

              {/* Compact Capability Checklist */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-1 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span className="truncate">Real-time sales &amp; member analytics</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span className="truncate">Multi-account &amp; app switching</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span className="truncate">Instant customer &amp; QR lookup</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span className="truncate">Verified session &amp; role routing</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Security & Copyright Footer */}
        <div className="relative z-10 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
            <span className="truncate">
              Automatic role routing after sign-in
            </span>
          </div>

          <span className="text-[11px] text-slate-500 shrink-0">
            © {new Date().getFullYear()} Loyalty Platform.
          </span>
        </div>
      </aside>

      {/* Right SaaS Auth Pane */}
      <div className="min-h-screen bg-slate-50/40 lg:bg-white flex items-center justify-center px-4 sm:px-8 lg:px-12 py-10 relative">
        <div className="w-full max-w-md bg-white rounded-lg lg:rounded-none border border-slate-200/80 lg:border-0 shadow-xs lg:shadow-none p-6 sm:p-8 lg:p-0">
          {/* Mobile Brand Header */}
          <div className="flex lg:hidden items-center gap-2.5 mb-6 pb-5 border-b border-slate-100">
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center">
              <span className="text-xs font-bold tracking-wider">LP</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold text-slate-900">Loyalty</span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-blue-600 mt-0.5">
                Platform.
              </span>
            </div>
          </div>

          <div className="mb-7">
            <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-slate-900">
              {t('signin.title')}
            </h2>
            <p className="text-xs text-slate-600 mt-1.5">
              {t('signin.subtitle')}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 p-2.5 rounded-md bg-rose-50 border border-rose-200/80 text-rose-700 text-sm font-medium flex items-center gap-2.5"
            >
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {subscriptionMessage && (
            <div
              role="status"
              className="mb-5 p-4 rounded-md bg-amber-50 border border-amber-200/80 text-amber-900 text-sm"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">{subscriptionMessage}</p>
                  <p className="mt-1 text-xs text-amber-800 tabular-nums">
                    {t('signin.redirecting')}{' '}
                    <span id="countdown" className="font-semibold">
                      {countdownSec}
                    </span>{' '}
                    s…
                  </p>
                </div>
              </div>
            </div>
          )}

          {success && (
            <div
              role="status"
              className="mb-5 p-2.5 rounded-md bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-sm font-semibold flex items-center gap-2.5 relative overflow-hidden"
            >
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{t('signin.success')}</span>
              <Confetti
                recycle={false}
                numberOfPieces={90}
                width={360}
                height={240}
                className="pointer-events-none"
              />
            </div>
          )}

          <form onSubmit={handlePasswordSubmit} className="space-y-5">
            <AuthField
              id="signin-email"
              label={t('signin.emailLabel')}
              name="email"
              value={email}
              onChange={(e) => {
                if (error) setError('');
                setEmail(e.target.value);
              }}
              type="email"
              Icon={Mail}
            />

            <AuthField
              id="signin-password"
              label={t('signin.passwordLabel')}
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                if (error) setError('');
                setPassword(e.target.value);
              }}
              Icon={Lock}
              ToggleIcon={showPassword ? EyeOff : Eye}
              onToggle={() => setShowPassword((prev) => !prev)}
            />

            {/* CAPTCHA Verification */}
            <div className="space-y-3.5 pt-0.5">
              <div className="flex items-center justify-between gap-3 p-2.5 rounded-md bg-slate-50 border border-slate-200/80">
                <div className="flex items-center gap-2.5">
                  <canvas
                    ref={canvasRef}
                    width={124}
                    height={42}
                    aria-label="CAPTCHA verification code"
                    className="rounded-md border border-slate-200 bg-white shrink-0"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      generateCaptcha();
                      setCaptchaInput('');
                      setError('');
                    }}
                    aria-label={t('signin.refreshCaptcha')}
                    className="inline-flex items-center justify-center w-9 h-9 rounded border border-slate-200 bg-white text-slate-600 hover:text-blue-600 hover:border-blue-200 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-[11px] font-medium text-slate-400 pr-1 hidden sm:inline">
                  Verification
                </span>
              </div>

              <AuthField
                id="signin-captcha"
                label={t('signin.captchaLabel')}
                name="captcha"
                value={captchaInput}
                onChange={(e) => {
                  if (error) setError('');
                  setCaptchaInput(e.target.value);
                }}
                Icon={Puzzle}
              />
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => navigate('/forgot-password')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
              >
                <span>{t('signin.forgotPassword')}</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>

            <button
              type="submit"
              disabled={isSubmitDisabled}
              className={`w-full h-9 px-6 rounded-full text-xs font-semibold transition-colors flex items-center justify-center gap-2.5 ${
                isSubmitDisabled
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-slate-900 hover:bg-blue-600 active:bg-blue-700 text-white shadow-xs cursor-pointer'
              }`}
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-slate-400 border-t-slate-700 rounded-full animate-spin" />
                  <span>{t('signin.loggingIn')}</span>
                </>
              ) : (
                <span>{t('signin.signInButton')}</span>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Signin;