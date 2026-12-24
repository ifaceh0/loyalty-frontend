// import React, { useState, useEffect, useRef } from "react";
// import Confetti from "react-confetti";
// import { Eye, EyeOff, Lock, Mail, RefreshCw, User, Smartphone, Puzzle, Globe } from "lucide-react";
// import { useNavigate, useLocation } from "react-router-dom";
// import { useTranslation } from 'react-i18next'; 
// import { motion } from "framer-motion";
// import { API_BASE_URL } from '../../apiConfig';

// // Animation variants
// const formVariants = {
//   hidden: { opacity: 0, y: 30 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
// };

// const buttonVariants = {
//   hover: { scale: 1.03, y: -2 },
//   tap: { scale: 0.97 }
// };

// function UnderlineInput({ label, name, value, onChange, type = "text", Icon, ToggleIcon, onToggle }) {
//   return (
//     <div className="group relative w-full transition-all duration-300">
//       {/* Container with soft background and organic rounding */}
//       <div className="flex items-center w-full px-4 py-1 bg-slate-50/50 border border-slate-200 rounded-lg transition-all duration-500 
//                     shadow-[0_2px_4px_rgba(0,0,0,0.02)] 
//                     focus-within:bg-white focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-500/10 focus-within:shadow-xl focus-within:shadow-indigo-500/5">
        
//         {/* Leading Icon */}
//         {Icon && (
//           <div className="flex-shrink-0 mr-3 text-slate-400 transition-colors duration-300 group-focus-within:text-indigo-500">
//             <Icon className="h-5 w-5 stroke-[1.5]" />
//           </div>
//         )}
        
//         {/* Input Field */}
//         <input
//           type={type}
//           name={name}
//           value={value}
//           onChange={onChange}
//           placeholder={label} 
//           className="w-full h-full text-base sm:text-[17px] text-slate-800 bg-transparent py-2 outline-none 
//                     placeholder:text-slate-400 placeholder:font-medium tracking-tight"
//           required
//         />
        
//         {/* Trailing Toggle Action */}
//         {ToggleIcon && (
//           <button 
//             type="button" 
//             onClick={onToggle} 
//             className="flex-shrink-0 ml-2 p-2 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-300 active:scale-90"
//           >
//             <ToggleIcon className="h-5 w-5 stroke-[1.5]" />
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }

// function PhoneInputField({ label, value, onChange }) {
//   const { t } = useTranslation();
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     let input = e.target.value;
//     input = input.replace(/\D/g, "");
//     if (input.length > 10) input = input.slice(0, 10);

//     if (input && input.length !== 10) {
//       setError(t("userSignup.error.phone10Digits"));
//     } else {
//       setError("");
//     }

//     onChange(input);
//   };

//   return (
//     <div className="relative flex items-center w-full">
//       <div className={`flex items-center w-full px-4 py-1 bg-slate-50/50 border border-slate-200 rounded-lg transition-all duration-500 
//                     shadow-[0_2px_4px_rgba(0,0,0,0.02)] 
//                     focus-within:bg-white focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-500/10 focus-within:shadow-xl focus-within:shadow-indigo-500/5 ${
//         error ? "border-red-500" : "border-gray-300 focus-within:border-blue-600"
//       }`}>
//         <Smartphone className={`flex-shrink-0 mr-3 text-slate-400 transition-colors duration-300 group-focus-within:text-indigo-500 ${
//           error ? "text-red-500" : "text-gray-500 focus-within:text-blue-600"
//         }`} />

//         <input
//           type="text"
//           value={value}
//           onChange={handleChange}
//           placeholder={label}
//           maxLength={10}
//           inputMode="numeric"
//           className="w-full h-full text-base sm:text-lg text-gray-900 bg-transparent py-2 outline-none placeholder:text-gray-500"
//           required
//         />
//       </div>
//       {error && <p className="absolute -bottom-6 left-0 text-xs text-red-500">{error}</p>}
//       {value.length === 10 && !error && (
//         <p className="absolute -bottom-6 left-0 text-xs text-green-600">{t("userSignup.validPhone")}</p>
//       )}
//     </div>
//   );
// }

// function CountrySelect({ value, onChange }) {
//   const { t } = useTranslation();

//   return (
//     <div className="relative flex items-center w-full">
//       <Globe
//         size={18}
//         className="absolute left-4 text-gray-500 pointer-events-none"
//       />
//       <div className="flex items-center w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-lg transition-all duration-500 
//                     shadow-[0_2px_4px_rgba(0,0,0,0.02)] 
//                     focus-within:bg-white focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-500/10 focus-within:shadow-xl focus-within:shadow-indigo-500/5">
//         <select
//           value={value}
//           onChange={(e) => onChange(e.target.value)}
//           className="w-full h-full bg-transparent text-gray-900 outline-none pl-8 text-base sm:text-lg"
//           required
//         >
//           <option value="">{t("userSignup.selectCountry")}</option>
//           <option value="IN">IN</option>
//           <option value="US">US</option>
//         </select>
//       </div>
//     </div>
//   );
// }

// function UserSignup() {
//   const { t } = useTranslation();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     phoneNumber: "",
//     email: "",
//     country: "",
//     password: "",
//     confirmPassword: "",
//     captchaInput: "",
//   });

//   const [referralShopId, setReferralShopId] = useState(null);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [captchaText, setCaptchaText] = useState("");
//   const [success, setSuccess] = useState(false);
//   const [step, setStep] = useState(1);
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const canvasRef = useRef(null);
//   const audioRef = useRef(null);

//   useEffect(() => {
//     const queryParams = new URLSearchParams(location.search);
//     const shopId = queryParams.get("referralShopId"); 
//     if (shopId) {
//       setReferralShopId(shopId);
//     }
//     if (step === 3) generateCaptcha();
//   }, [step, location.search]);

//   const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

//   const generateCaptcha = () => {
//     const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
//     let text = "";
//     for (let i = 0; i < 5; i++) {
//       text += chars.charAt(Math.floor(Math.random() * chars.length));
//     }
//     setCaptchaText(text);
//     const canvas = canvasRef.current;
//     if (canvas) {
//         const ctx = canvas.getContext("2d");
//         ctx.clearRect(0, 0, 100, 40);
//         ctx.font = "bold 22px Arial";
//         ctx.fillStyle = "#2563EB";
        
//         ctx.save();
//         ctx.translate(5, 30);
//         ctx.rotate(-0.03 * Math.PI + Math.random() * 0.1 - 0.03);
//         ctx.fillText(text, 0, 0);
//         ctx.restore();

//         ctx.strokeStyle = '#2563EB'; 
//         ctx.lineWidth = 1;
//         for (let i = 0; i < 3; i++) {
//           ctx.beginPath();
//           ctx.moveTo(Math.random() * 120, Math.random() * 40);
//           ctx.lineTo(Math.random() * 120, Math.random() * 40);
//           ctx.stroke();
//         }
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handlePhoneChange = (value) => {
//     setFormData((prev) => ({ ...prev, phoneNumber: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const phoneDigits = formData.phoneNumber.replace(/\D/g, "");
//     if (phoneDigits.length !== 10) {
//       setError(t("userSignup.error.phone10Digits"));
//       return;
//     }

//     if (formData.password !== formData.confirmPassword) {
//       setError(t("userSignup.error.passwordMismatch"));
//       return;
//     }
//     if (formData.captchaInput.trim().toUpperCase() !== captchaText.toUpperCase()) {
//       setError(t("userSignup.error.invalidCaptcha"));
//       return;
//     }

//     setLoading(true);
//     setError("");
//     setSuccess(false);

//     try {
//       const response = await fetch(`${API_BASE_URL}/api/auth/registerUser`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           firstName: formData.firstName,
//           lastName: formData.lastName,
//           phone: formData.phoneNumber, 
//           email: formData.email,
//           country: formData.country.toLowerCase(),
//           password: formData.password,
//           referralShopId: referralShopId,
//         }),
//       });

//       const contentType = response.headers.get("content-type");

//       if (response.ok) {
//         setFormData({
//           firstName: "", lastName: "", phoneNumber: "", email: "",
//           password: "", confirmPassword: "", captchaInput: "",
//         });
//         generateCaptcha();
//         setSuccess(true);
//         if (audioRef.current) audioRef.current.play();
//         setTimeout(() => navigate("/signin"), 7000);
//       } else {
//         const errorMessage = contentType && contentType.includes("application/json")
//           ? (await response.json()).message
//           : await response.text();
//         setError(errorMessage || t("userSignup.error.signupFailed"));
//       }
//     } catch (err) {
//       console.error("Signup error:", err);
//       setError(t("userSignup.error.networkError"));
//     } finally {
//       setLoading(false);
//     }
//   };

//   const nextStep = () => {
//     if (step === 1 && (!formData.firstName.trim() || !formData.lastName.trim())) {
//       setError(t("userSignup.error.fillAllFields"));
//       setTimeout(() => setError(""), 3000);
//       return;
//     }
//     if (step === 2) {
//       if (!formData.phoneNumber.trim() || !formData.email.trim()) {
//         setError(t("userSignup.error.fillAllFields"));
//         setTimeout(() => setError(""), 3000);
//         return;
//       }
//       if (!validateEmail(formData.email)) {
//         setError(t("userSignup.error.invalidEmail"));
//         setTimeout(() => setError(""), 3000);
//         return;
//       }
//       const phoneDigits = formData.phoneNumber.replace(/\D/g, "");
//       if (phoneDigits.length !== 10) {
//         setError(t("userSignup.error.phone10Digits"));
//         setTimeout(() => setError(""), 3000);
//         return;
//       }
//       if (!formData.country) {
//         setError(t("userSignup.error.selectCountry"));
//         setTimeout(() => setError(""), 3000);
//         return;
//       }
//     }
//     if (step === 3 && (!formData.password.trim() || !formData.confirmPassword.trim())) {
//       setError(t("userSignup.error.fillAllFields"));
//       setTimeout(() => setError(""), 3000);
//       return;
//     }
//     setError("");
//     setStep((prev) => prev + 1);
//   };

//   const getProgress = () => (step / 3) * 100;

//   return (
//     <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
//       {success && <Confetti recycle={false} numberOfPieces={300} />}

//       <motion.div
//         variants={formVariants}
//         initial="hidden"
//         animate="visible"
//         className="w-full max-w-md sm:max-w-lg bg-white rounded-xl p-8 shadow-sm border border-slate-200"
//       >
//         <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 text-center mb-2 sm:mb-3">
//           {t("userSignup.title")}
//         </h2>
//         <p className="text-center text-gray-500 text-sm sm:text-base mb-5 sm:mb-6">
//           {t("userSignup.step")} {step} {t("userSignup.of")} 3
//         </p>
        
//         <div className="w-full h-2 bg-gray-200 rounded-full mb-6 sm:mb-8 overflow-hidden">
//           <motion.div
//             className="h-full bg-gradient-to-r from-white to-green-600 rounded-full"
//             initial={{ width: 0 }}
//             animate={{ width: `${getProgress()}%` }}
//             transition={{ duration: 0.6, ease: "easeOut" }}
//           />
//         </div>

//         {error && (
//           <p className="text-red-500 text-sm sm:text-base text-center mb-5 sm:mb-6 animate-pulse border border-red-200 bg-red-50 p-2.5 sm:p-3 rounded">
//             {error}
//           </p>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
//           {step === 1 && (
//             <div className="space-y-6 sm:space-y-8">
//               <UnderlineInput label={t("userSignup.firstName")} name="firstName" value={formData.firstName} onChange={handleChange} Icon={User} />
//               <UnderlineInput label={t("userSignup.lastName")} name="lastName" value={formData.lastName} onChange={handleChange} Icon={User} />
//             </div>
//           )}

//           {step === 2 && (
//             <div className="space-y-8">
//               <PhoneInputField
//                 label={t("userSignup.phoneNumber")}
//                 value={formData.phoneNumber}
//                 onChange={handlePhoneChange}
//               />

//               <UnderlineInput label={t("userSignup.email")} name="email" value={formData.email} onChange={handleChange} Icon={Mail} />
              
//               <CountrySelect
//                 value={formData.country}
//                 onChange={(value) => setFormData((prev) => ({ ...prev, country: value }))}
//               />
//             </div>
//           )}

//           {step === 3 && (
//             <div className="space-y-6 sm:space-y-8">
//               <UnderlineInput
//                 label={t("userSignup.password")}
//                 name="password"
//                 type={showPassword ? "text" : "password"}
//                 value={formData.password}
//                 onChange={handleChange}
//                 Icon={Lock}
//                 ToggleIcon={showPassword ? EyeOff : Eye}
//                 onToggle={() => setShowPassword(!showPassword)}
//               />
//               <UnderlineInput
//                 label={t("userSignup.confirmPassword")}
//                 name="confirmPassword"
//                 type={showConfirmPassword ? "text" : "password"}
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 Icon={Lock}
//                 ToggleIcon={showConfirmPassword ? EyeOff : Eye}
//                 onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
//               />              

//               <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 sm:gap-4 pt-1 sm:pt-2">
//                 <div className="w-full sm:flex-grow">
//                   <UnderlineInput 
//                     label={t("userSignup.enterCaptcha")} 
//                     name="captchaInput" 
//                     value={formData.captchaInput} 
//                     onChange={handleChange} 
//                     Icon={Puzzle} 
//                   />
//                 </div>
//                 <div className="flex items-center gap-3 w-full sm:w-auto">
//                   <div className="flex-shrink-0 w-24 h-10 bg-gray-100 border border-slate-200 rounded-xl overflow-hidden flex items-center justify-center">
//                     <canvas ref={canvasRef} width={100} height={40} className="w-full h-full" />
//                   </div>
//                   <button 
//                     type="button" 
//                     onClick={generateCaptcha} 
//                     className="flex-shrink-0 w-10 h-10 text-gray-500 hover:text-blue-600 transition-colors duration-200 border border-slate-200 rounded-full flex items-center justify-center shadow-sm"
//                     aria-label="Refresh CAPTCHA"
//                   >
//                     <RefreshCw className="h-5 w-5" />
//                   </button>
//                 </div>
//               </div>

//               <motion.button
//                 variants={buttonVariants}
//                 whileHover="hover"
//                 whileTap="tap"
//                 type="submit"
//                 disabled={loading}
//                 className={`w-full bg-slate-900 text-white shadow-md text-white font-bold py-2 rounded-full transition-all duration-300 text-md
//                   ${loading ? "opacity-60 cursor-not-allowed" : "hover:bg-blue-600"}`}
//               >
//                 {loading ? (
//                   <span className="flex items-center justify-center gap-2">
//                     <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
//                       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
//                       <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3.5-3.5L12 0v4a8 8 0 00-8 8z" />
//                     </svg>
//                     {t("userSignup.signingUp")}
//                   </span>
//                 ) : t("userSignup.completeSignup")}
//               </motion.button>
//             </div>
//           )}
//         </form>

//         <div className="mt-3 sm:mt-4 space-y-3 sm:space-y-4">
//           {step < 3 && (
//             <NextButton onClick={nextStep} />
//           )}

//           {step > 1 && step < 4 && (
//             <button
//               type="button"
//               onClick={() => setStep((prev) => prev - 1)}
//               className="w-full py-2 bg-gray-200 hover:bg-gray-300 active:scale-[0.99] text-gray-700 font-semibold rounded-full transition-all duration-300 text-md"
//             >
//               {t("userSignup.back")}
//             </button>
//           )}
//         </div>
        
//         <div className="text-center mt-6 sm:mt-8 text-sm sm:text-base">
//           <span className="text-gray-500">{t("userSignup.alreadyHaveAccount")} </span>
//           <button 
//             onClick={() => navigate("/signin")} 
//             className="text-blue-600 hover:text-blue-700 font-bold hover:underline"
//           >
//             {t("userSignup.signIn")}
//           </button>
//         </div>

//         <audio ref={audioRef} src="/sounds/correct.mp3" preload="auto" />
//       </motion.div>
//     </div>
//   );
// }

// function NextButton({ onClick }) {
//   const { t } = useTranslation();
//   return (
//     <motion.button
//       variants={buttonVariants}
//       whileHover="hover"
//       whileTap="tap"
//       type="button"
//       onClick={onClick}
//       className="w-full py-2 font-bold rounded-full transition-all duration-300 text-md
//         bg-slate-900 text-white hover:bg-blue-600 shadow-md"
//     >
//       {t("userSignup.next")}
//     </motion.button>
//   );
// }

// export default UserSignup;















import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  RefreshCw,
  Smartphone,
  Puzzle,
  Globe,
  Gift,
  Tag,
  TrendingUp,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { API_BASE_URL } from '../../apiConfig';

const LEFT_FEATURES = [
  {
    Icon: Gift,
    title: 'Earn Rewards',
    description: 'Earn points on every purchase and redeem exciting rewards.',
    iconWrapClass: 'bg-blue-50 text-blue-600 border-blue-200/70',
  },
  {
    Icon: Tag,
    title: 'Exclusive Offers',
    description: 'Get access to members-only discounts and special promotions.',
    iconWrapClass: 'bg-sky-50 text-sky-600 border-sky-200/70',
  },
  {
    Icon: TrendingUp,
    title: 'Track & Manage',
    description: 'Track your point balance and manage rewards in one place.',
    iconWrapClass: 'bg-emerald-50 text-emerald-600 border-emerald-200/70',
  },
];

function SaaSInput({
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
  disabled = false,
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
          placeholder={label}
          required
          disabled={disabled}
          className={`w-full h-11 rounded-md border border-slate-200/90 bg-white text-sm font-medium text-slate-900 placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-600 focus:ring-3 focus:ring-blue-600/15 outline-none transition-all disabled:bg-slate-50 disabled:text-slate-400 ${
            Icon ? 'pl-10' : 'pl-4'
          } ${ToggleIcon ? 'pr-10' : 'pr-4'}`}
        />
        {ToggleIcon && (
          <button
            type="button"
            onClick={onToggle}
            disabled={disabled}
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

function PhoneInputField({ label, value, onChange }) {
  const { t } = useTranslation();
  const [phoneError, setPhoneError] = useState('');

  const handleChange = (e) => {
    let input = e.target.value.replace(/\D/g, '');
    if (input.length > 10) input = input.slice(0, 10);

    if (input && input.length !== 10) {
      setPhoneError(t('userSignup.error.phone10Digits'));
    } else {
      setPhoneError('');
    }

    onChange(input);
  };

  return (
    <div className="space-y-1.5">
      <label
        htmlFor="signup-phone"
        className="block text-xs font-semibold tracking-wide text-slate-700"
      >
        {label}
      </label>
      <div className="relative">
        <Smartphone
          aria-hidden="true"
          className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
            phoneError ? 'text-rose-500' : 'text-slate-400'
          }`}
        />
        <input
          id="signup-phone"
          type="text"
          value={value}
          onChange={handleChange}
          placeholder={label}
          maxLength={10}
          inputMode="numeric"
          required
          className={`w-full h-11 pl-10 pr-4 rounded-md border bg-white text-sm font-medium text-slate-900 placeholder:text-slate-400 outline-none transition-all ${
            phoneError
              ? 'border-rose-300 focus:border-rose-500 focus:ring-3 focus:ring-rose-500/15'
              : 'border-slate-200/90 hover:border-slate-300 focus:border-blue-600 focus:ring-3 focus:ring-blue-600/15'
          }`}
        />
      </div>
      {phoneError && (
        <p className="text-xs font-medium text-rose-600">{phoneError}</p>
      )}
      {value.length === 10 && !phoneError && (
        <p className="text-xs font-medium text-emerald-600">
          {t('userSignup.validPhone')}
        </p>
      )}
    </div>
  );
}

function CountrySelect({ value, onChange }) {
  const { t } = useTranslation();

  return (
    <div className="space-y-1.5">
      <label
        htmlFor="signup-country"
        className="block text-xs font-semibold tracking-wide text-slate-700"
      >
        {t('userSignup.selectCountry')}
      </label>
      <div className="relative">
        <Globe
          aria-hidden="true"
          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
        />
        <select
          id="signup-country"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          className="w-full h-11 pl-10 pr-4 rounded-md border border-slate-200/90 bg-white text-sm font-medium text-slate-900 hover:border-slate-300 focus:border-blue-600 focus:ring-3 focus:ring-blue-600/15 outline-none transition-all"
        >
          <option value="">{t('userSignup.selectCountry')}</option>
          <option value="IN">IN</option>
          <option value="US">US</option>
        </select>
      </div>
    </div>
  );
}

function UserSignup() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    country: '',
    password: '',
    confirmPassword: '',
    captchaInput: '',
  });

  const [referralShopId, setReferralShopId] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [captchaText, setCaptchaText] = useState('');
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [joiningShopName, setJoiningShopName] = useState('');

  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const redirectTimerRef = useRef(null);

  const generateCaptcha = useCallback(() => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let text = '';
    for (let i = 0; i < 5; i += 1) {
      text += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(text);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, 100, 40);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 100, 40);

    ctx.font =
      'bold 20px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
    ctx.fillStyle = '#2563EB';
    ctx.textBaseline = 'middle';

    ctx.save();
    ctx.translate(8, 21);
    ctx.rotate(-0.03 * Math.PI + Math.random() * 0.08 - 0.04);
    ctx.fillText(text, 0, 0);
    ctx.restore();

    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.moveTo(Math.random() * 100, Math.random() * 40);
      ctx.lineTo(Math.random() * 100, Math.random() * 40);
      ctx.stroke();
    }
  }, []);

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const shopId = queryParams.get('referralShopId');
    const token = queryParams.get('token');

    if (shopId) {
      setReferralShopId(shopId);
    } else if (token) {
      (async () => {
        try {
          const res = await fetch(
            `${API_BASE_URL}/api/public/resolve-join-token?token=${encodeURIComponent(token)}`
          );
          if (!res.ok) return;
          const data = await res.json();
          if (data.shopId) {
            setReferralShopId(data.shopId);
            setJoiningShopName(data.companyName || data.shopName || '');
          }
        } catch (err) {
          console.error('Failed to resolve join token', err);
        }
      })();
    }

    if (step === 2) {
      generateCaptcha();
    }
  }, [step, location.search, generateCaptcha]);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (error) setError('');
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (value) => {
    if (error) setError('');
    setFormData((prev) => ({ ...prev, phoneNumber: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const phoneDigits = formData.phoneNumber.replace(/\D/g, '');
    if (phoneDigits.length !== 10) {
      setError(t('userSignup.error.phone10Digits'));
      return;
    }

    if (!validateEmail(formData.email)) {
      setError(t('userSignup.error.invalidEmail'));
      return;
    }

    if (!formData.password.trim() || !formData.confirmPassword.trim()) {
      setError(t('userSignup.error.fillAllFields'));
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError(t('userSignup.error.passwordMismatch'));
      return;
    }

    if (formData.captchaInput.trim().toUpperCase() !== captchaText.toUpperCase()) {
      setError(t('userSignup.error.invalidCaptcha'));
      return;
    }

    setLoading(true);
    setError('');
    setSuccessMessage('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/registerUser`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          phone: formData.phoneNumber,
          email: formData.email,
          country: formData.country,
          password: formData.password,
          referralShopId,
        }),
      });

      const contentType = response.headers.get('content-type');

      if (response.ok) {
        setFormData({
          firstName: '',
          lastName: '',
          phoneNumber: '',
          email: '',
          country: '',
          password: '',
          confirmPassword: '',
          captchaInput: '',
        });
        generateCaptcha();

        const data = await response.json();
        setSuccessMessage(data.message);
        if (audioRef.current) audioRef.current.play();
        redirectTimerRef.current = setTimeout(() => {
          navigate('/signin');
        }, 7000);
      } else {
        const errorMessage =
          contentType && contentType.includes('application/json')
            ? (await response.json()).message
            : await response.text();
        setError(errorMessage || t('userSignup.error.signupFailed'));
      }
    } catch (err) {
      console.error('Signup error:', err);
      setError(t('userSignup.error.networkError'));
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (step === 1) {
      if (
        !formData.firstName.trim() ||
        !formData.lastName.trim() ||
        !formData.phoneNumber.trim() ||
        !formData.country
      ) {
        setError(t('userSignup.error.fillAllFields'));
        return;
      }

      const phoneDigits = formData.phoneNumber.replace(/\D/g, '');
      if (phoneDigits.length !== 10) {
        setError(t('userSignup.error.phone10Digits'));
        return;
      }
    }

    setError('');
    setStep(2);
  };

  const progressWidth = `${(step / 2) * 100}%`;

  return (
    <section className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-white text-slate-900">
      
      {/* LEFT SIDE: Customer Loyalty SaaS Experience */}
      <aside className="hidden lg:flex lg:min-h-screen flex-col justify-center px-10 xl:px-16 py-6 bg-[#11152E] relative overflow-hidden">

        {/* Background Decorations */}
        <div
          aria-hidden="true"
          className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-indigo-600/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-blue-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />

        <div className="relative z-10 max-w-xl mx-auto w-full">

          {/* Brand */}
          <div className="flex items-center gap-3 mb-8">
            {/* <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-900/30">
              <Gift className="w-6 h-6 text-white" />
            </div> */}

            <div>
              <h2 className="text-lg font-bold tracking-tight text-white">
                Loyalty Platform<span className="text-white">.</span>
              </h2>
              <p className="text-xs font-semibold tracking-[0.2em] text-indigo-300">
                Customer Rewards Platform
              </p>
            </div>
          </div>

          {/* Main Heading */}
          <div className="mb-9">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-400/25 bg-indigo-400/10 text-indigo-200 text-xs font-semibold mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Your rewards journey starts here
            </div>

            <h1 className="text-2xl font-bold leading-[1.2] tracking-tight text-white">
              Every purchase
              <br />
              brings you
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">
                {" "}closer to rewards.
              </span>
            </h1>

            <p className="mt-5 text-xs leading-relaxed text-slate-300 max-w-lg">
              Discover a smarter way to earn points, enjoy exclusive offers,
              and make every shopping experience more rewarding.
            </p>
          </div>

          {/* Customer Dashboard Preview */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.07] backdrop-blur-xl p-4 sm:p-5 shadow-2xl shadow-black/20">

            {/* Preview Header */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-xs text-slate-400 font-medium">
                  CUSTOMER DASHBOARD
                </p>
                <h3 className="text-sm font-semibold text-white mt-1">
                  Your loyalty overview
                </h3>
              </div>

              <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-400/10 border border-emerald-400/20">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                <span className="text-[10px] font-semibold text-emerald-300">
                  Member preview
                </span>
              </div>
            </div>

            {/* Points Wallet */}
            <div className="relative overflow-hidden rounded-md p-5 bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-600">
              <div
                aria-hidden="true"
                className="absolute -right-8 -top-12 w-40 h-40 rounded-full border-[24px] border-white/10"
              />
              <div
                aria-hidden="true"
                className="absolute right-16 -bottom-16 w-36 h-36 rounded-full border-[20px] border-white/10"
              />

              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <p className="text-xs font-medium text-blue-100">
                    Available reward points
                  </p>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      2,450
                    </span>
                    <span className="text-xs font-semibold text-blue-100">
                      POINTS
                    </span>
                  </div>
                </div>

                <div className="w-10 h-10 rounded bg-white/15 border border-white/20 flex items-center justify-center">
                  <Gift className="w-5 h-5 text-white" />
                </div>
              </div>

              <div className="relative z-10 mt-5">
                <div className="flex justify-between text-[11px] font-medium text-blue-100 mb-2">
                  <span>Progress to next reward</span>
                  <span>80%</span>
                </div>

                <div className="h-2 rounded-full bg-white/20 overflow-hidden">
                  <div className="h-full w-4/5 rounded-full bg-white" />
                </div>

                <p className="text-[10px] text-blue-100 mt-2">
                  Just 550 more points to unlock your next reward.
                </p>
              </div>
            </div>

            {/* Dashboard Activity */}
            <div className="grid grid-cols-2 gap-3 mt-4">

              {/* <div className="rounded-xl bg-white/[0.06] border border-white/10 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-medium">
                    Rewards earned
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-violet-400/10 flex items-center justify-center">
                    <Gift className="w-3.5 h-3.5 text-violet-300" />
                  </div>
                </div>
                <p className="text-xl font-bold text-white mt-2">08</p>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Your reward collection
                </p>
              </div> */}

              {/* <div className="rounded-xl bg-white/[0.06] border border-white/10 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-medium">
                    Exclusive offers
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-sky-400/10 flex items-center justify-center">
                    <Tag className="w-3.5 h-3.5 text-sky-300" />
                  </div>
                </div>
                <p className="text-xl font-bold text-white mt-2">12</p>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Offers to explore
                </p>
              </div> */}
            </div>

            {/* Recent Activity */}
            <div className="mt-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold text-white">
                  Recent activity
                </h3>
                <span className="text-[10px] text-indigo-300 font-medium">
                  Sample preview
                </span>
              </div>

              <div className="space-y-3">

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-emerald-400/10 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white">
                      Purchase reward
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Points added to your wallet
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-emerald-400">
                    +150 pts
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-violet-400/10 flex items-center justify-center shrink-0">
                    <Gift className="w-4 h-4 text-violet-300" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white">
                      Reward unlocked
                    </p>
                    <p className="text-[10px] text-slate-400">
                      A new benefit is available
                    </p>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>

              </div>
            </div>
          </div>

          {/* Bottom Benefits */}
          <div className="grid grid-cols-3 gap-3 mt-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-300 shrink-0" />
              <span className="text-[10px] text-slate-300 font-medium">
                Secure account
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Gift className="w-4 h-4 text-indigo-300 shrink-0" />
              <span className="text-[10px] text-slate-300 font-medium">
                Member rewards
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-indigo-300 shrink-0" />
              <span className="text-[10px] text-slate-300 font-medium">
                Easy access
              </span>
            </div>
          </div>

          {/* Footer */}
          <p className="mt-8 text-[11px] text-slate-500">
            © {new Date().getFullYear()} Loyalty. A smarter way to reward loyalty.
          </p>

        </div>
      </aside>


      {/* RIGHT SIDE: SaaS Signup Form Container */}
      <div className="min-h-screen bg-slate-50/50 lg:bg-white flex items-center justify-center px-4 sm:px-8 lg:px-12 py-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md bg-white rounded-lg lg:rounded-none border border-slate-200/80 lg:border-0 shadow-xs lg:shadow-none p-6 sm:p-8 lg:p-0"
        >
          {/* Mobile Brand Mark */}
          <div className="flex lg:hidden items-center gap-2.5 mb-5 pb-4 border-b border-slate-100">
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center">
              <span className="text-xs font-bold tracking-wider">LP</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold text-slate-900">Loyalty</span>
              <span className="text-xs font-semibold tracking-widest text-blue-600 mt-0.5">
                Platform.
              </span>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-slate-900">
              {t('userSignup.title')}
            </h2>
            <p className="text-xs font-semibold text-slate-500 mt-1.5">
              {t('userSignup.step')} {step} {t('userSignup.of')} 2
            </p>

            <div className="w-full h-1.5 bg-slate-100 rounded-full mt-3 overflow-hidden">
              <motion.div
                className="h-full bg-blue-600 rounded-full"
                initial={false}
                animate={{ width: progressWidth }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </div>
          </div>

          {joiningShopName && (
            <div className="mb-5 rounded-md bg-blue-50 border border-blue-200/70 px-4 py-2.5 text-xs sm:text-sm text-blue-900">
              You are joining <strong>{joiningShopName}</strong>’s Loyalty Program
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-5 p-2.5 rounded-md bg-rose-50 border border-rose-200/80 text-rose-700 text-sm font-medium flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {successMessage && (
            <div
              role="status"
              className="mb-5 p-2.5 rounded-md bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-sm font-semibold flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{successMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {step === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <SaaSInput
                    id="signup-firstName"
                    label={t('userSignup.firstName')}
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                  <SaaSInput
                    id="signup-lastName"
                    label={t('userSignup.lastName')}
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>

                <PhoneInputField
                  label={t('userSignup.phoneNumber')}
                  value={formData.phoneNumber}
                  onChange={handlePhoneChange}
                />

                <CountrySelect
                  value={formData.country}
                  onChange={(value) => {
                    if (error) setError('');
                    setFormData((prev) => ({
                      ...prev,
                      country: value,
                    }));
                  }}
                />
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <SaaSInput
                  id="signup-email"
                  label={t('userSignup.email')}
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  Icon={Mail}
                  disabled={loading}
                />

                <SaaSInput
                  id="signup-password"
                  label={t('userSignup.password')}
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  Icon={Lock}
                  ToggleIcon={showPassword ? EyeOff : Eye}
                  onToggle={() => setShowPassword((prev) => !prev)}
                  toggleAriaLabel="Toggle password visibility"
                  disabled={loading}
                />

                <SaaSInput
                  id="signup-confirmPassword"
                  label={t('userSignup.confirmPassword')}
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  Icon={Lock}
                  ToggleIcon={showConfirmPassword ? EyeOff : Eye}
                  onToggle={() => setShowConfirmPassword((prev) => !prev)}
                  toggleAriaLabel="Toggle confirm password visibility"
                  disabled={loading}
                />

                {/* CAPTCHA Block */}
                <div className="p-3.5 rounded-md bg-slate-50 border border-slate-200/80 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-24 h-10 rounded-md border border-slate-200 bg-white overflow-hidden flex items-center justify-center shrink-0">
                      <canvas
                        ref={canvasRef}
                        width={100}
                        height={40}
                        aria-label="CAPTCHA verification code"
                        className="w-full h-full block"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={generateCaptcha}
                      disabled={loading}
                      aria-label="Refresh CAPTCHA"
                      className="inline-flex items-center justify-center w-9 h-9 rounded border border-slate-200 bg-white text-slate-600 hover:text-blue-600 hover:border-blue-200 transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>

                  <SaaSInput
                    id="signup-captchaInput"
                    label={t('userSignup.enterCaptcha')}
                    name="captchaInput"
                    value={formData.captchaInput}
                    onChange={handleChange}
                    Icon={Puzzle}
                    disabled={loading}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full h-9 px-5 rounded-full text-xs font-semibold text-white transition-colors inline-flex items-center justify-center gap-2 ${
                    loading
                      ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                      : 'bg-slate-900 hover:bg-blue-600 active:bg-blue-700 shadow-xs cursor-pointer'
                  }`}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{t('userSignup.signingUp')}</span>
                    </>
                  ) : (
                    <span>{t('userSignup.completeSignup')}</span>
                  )}
                </button>
              </div>
            )}
          </form>

          <div className="mt-4 space-y-2.5">
            {step < 2 && (
              <button
                type="button"
                onClick={nextStep}
                className="w-full h-9 px-5 rounded-full bg-slate-900 hover:bg-blue-600 active:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t('userSignup.next')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {step > 1 && (
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setStep((prev) => prev - 1);
                }}
                className="w-full h-9 px-5 rounded-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-slate-500" />
                <span>{t('userSignup.back')}</span>
              </button>
            )}
          </div>

          <div className="text-center mt-6 pt-5 border-t border-slate-100 text-xs">
            <span className="text-slate-600">
              {t('userSignup.alreadyHaveAccount')}{' '}
            </span>
            <button
              type="button"
              onClick={() => navigate('/signin')}
              className="text-blue-600 hover:text-blue-700 font-semibold hover:underline transition-colors cursor-pointer"
            >
              {t('userSignup.signIn')}
            </button>
          </div>

          <audio ref={audioRef} src="/sounds/correct.mp3" preload="auto" />
        </motion.div>
      </div>
    </section>
  );
}

export default UserSignup;