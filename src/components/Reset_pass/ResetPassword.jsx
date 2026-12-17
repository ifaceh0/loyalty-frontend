// import React, { useState, useEffect, useRef } from "react";
// import { useSearchParams, useNavigate } from "react-router-dom";
// import { Eye, EyeOff, RefreshCw, Lock, ArrowLeft, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
// import { useTranslation } from "react-i18next";
// import { API_BASE_URL } from '../../apiConfig';

// const ResetPassword = () => {
//   const { t } = useTranslation();
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [token, setToken] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [captchaInput, setCaptchaInput] = useState("");
//   const [captchaText, setCaptchaText] = useState("");

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const queryEmail = searchParams.get("email");
//     const queryToken = searchParams.get("token");

//     if (queryEmail && queryToken) {
//       setEmail(queryEmail);
//       setToken(queryToken);
//     } else {
//       setError(t("resetPassword.error.invalidLink"));
//     }

//     generateCaptcha();
//   }, [searchParams, t]);

//   const generateCaptcha = () => {
//     const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
//     const text = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
//     setCaptchaText(text);
//     setCaptchaInput("");

//     if (canvasRef.current) {
//       const ctx = canvasRef.current.getContext("2d");
//       ctx.fillStyle = '#f4f4f5'; 
//       ctx.fillRect(0, 0, 140, 42);
      
//       ctx.font = "bold 22px monospace";
//       ctx.fillStyle = "#18181b";
//       ctx.textAlign = 'center';
      
//       for(let i=0; i<4; i++) {
//         ctx.strokeStyle = `rgba(161, 161, 170, 0.5)`;
//         ctx.beginPath();
//         ctx.moveTo(Math.random() * 140, Math.random() * 42);
//         ctx.lineTo(Math.random() * 140, Math.random() * 42);
//         ctx.stroke();
//       }
      
//       ctx.fillText(text, 70, 28);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setMessage("");

//     if (newPassword.length < 8) {
//       setError(t("resetPassword.error.passwordTooShort"));
//       return;
//     }

//     if (newPassword !== confirmPassword) {
//       setError(t("resetPassword.error.passwordsDontMatch"));
//       return;
//     }

//     if (captchaInput.trim().toUpperCase() !== captchaText.toUpperCase()) {
//       setError(t("resetPassword.error.invalidCaptcha"));
//       generateCaptcha();
//       return;
//     }

//     setLoading(true);

//     try {
//       const res = await fetch(`${API_BASE_URL}/api/auth/reset-password`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, newPassword, resetToken: token }),
//       });

//       const data = await res.text();
      
//       if (!res.ok) {
//         try {
//             const errorJson = JSON.parse(data);
//             throw new Error(errorJson.message || t("resetPassword.error.resetFailed"));
//         } catch (jsonErr) {
//             throw new Error(data || t("resetPassword.error.resetFailed"));
//         }
//       }

//       setMessage(t("resetPassword.success.message"));
//       setTimeout(() => navigate("/signin"), 2000);
//     } catch (err) {
//       setError(err.message);
//       generateCaptcha();
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-zinc-50/60 text-zinc-900 antialiased flex items-center justify-center px-4 py-12 relative overflow-hidden">
//       {/* Structural Minimal Background Blur Aura */}
//       <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[450px] h-[450px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />

//       {/* Main Presentation Form Card */}
//       <div className="w-full max-w-md bg-white rounded-xl p-6 sm:p-10 border border-zinc-200 shadow-sm relative z-10">
        
//         {/* Module Header Area */}
//         <div className="text-center mb-8">
//           <div className="w-11 h-11 bg-zinc-50 rounded-md flex items-center justify-center text-zinc-800 border border-zinc-200/80 mx-auto mb-4 shadow-inner">
//             <Lock className="h-5 w-5" />
//           </div>
//           <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-900 tracking-tight">
//             {t("resetPassword.title")}
//           </h2>
//           <p className="text-zinc-500 text-xs font-medium mt-1.5 max-w-xs mx-auto leading-relaxed">
//             {t("resetPassword.subtitle")}
//           </p>
//           {email && (
//             <span className="inline-block font-mono text-[10px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100/50 px-2 py-0.5 rounded-md mt-3 max-w-full truncate">
//               {t("resetPassword.account")}: {email}
//             </span>
//           )}
//         </div>

//         {/* Dynamic Context Notification Panels */}
//         {error && (
//           <div className="bg-rose-50 border border-rose-100 text-rose-800 p-3.5 rounded-md text-xs font-bold flex items-start gap-2.5 mb-6 shadow-sm">
//             <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
//             <div className="space-y-0.5">
//               <span className="block uppercase tracking-wider text-[10px] text-rose-400">Security Warning</span>
//               <p className="font-semibold">{error}</p>
//             </div>
//           </div>
//         )}
        
//         {message && (
//           <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 p-3.5 rounded-md text-xs font-bold flex items-start gap-2.5 mb-6 shadow-sm">
//             <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
//             <div className="space-y-0.5">
//               <span className="block uppercase tracking-wider text-[10px] text-emerald-400">Pipeline Success</span>
//               <p className="font-semibold">{message}</p>
//             </div>
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-5">
          
//           {/* New Password Input */}
//           <div className="flex flex-col gap-1.5">
//             <label className="text-xs font-bold tracking-wider text-zinc-400">
//               {t("resetPassword.placeholder.newPassword")}
//             </label>
//             <div className="relative flex items-center">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 value={newPassword}
//                 onChange={(e) => setNewPassword(e.target.value)}
//                 placeholder="••••••••"
//                 className="w-full px-4 py-2.5 bg-white border border-zinc-200 rounded-md outline-none text-sm font-medium transition-all text-zinc-900 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 shadow-sm placeholder:text-zinc-400 disabled:opacity-50"
//                 required
//                 disabled={loading}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3.5 text-zinc-400 hover:text-zinc-700 transition"
//                 disabled={loading}
//               >
//                 {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//               </button>
//             </div>
//           </div>

//           {/* Confirm Password Input */}
//           <div className="flex flex-col gap-1.5">
//             <label className="text-xs font-bold tracking-wider text-zinc-400">
//               {t("resetPassword.placeholder.confirmPassword")}
//             </label>
//             <div className="relative flex items-center">
//               <input
//                 type={showConfirmPassword ? "text" : "password"}
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//                 placeholder="••••••••"
//                 className="w-full px-4 py-2.5 bg-white border border-zinc-200 rounded-md outline-none text-sm font-medium transition-all text-zinc-900 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 shadow-sm placeholder:text-zinc-400 disabled:opacity-50"
//                 required
//                 disabled={loading}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                 className="absolute right-3.5 text-zinc-400 hover:text-zinc-700 transition"
//                 disabled={loading}
//               >
//                 {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//               </button>
//             </div>
//           </div>

//           {/* CAPTCHA Core Segment */}
//           <div className="p-4 bg-zinc-50/50 border border-zinc-200/60 rounded-md flex flex-col gap-3.5 shadow-inner">
//             <div className="flex items-center justify-between w-full gap-4">
//               <div className="relative select-none">
//                 <canvas 
//                   ref={canvasRef} 
//                   width={140} 
//                   height={42} 
//                   className="rounded-md border border-zinc-200 bg-white" 
//                 />
//               </div>
//               <button
//                 type="button"
//                 onClick={generateCaptcha}
//                 className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100/80 px-3 py-2 rounded-full transition-colors disabled:opacity-50"
//                 disabled={loading}
//               >
//                 <RefreshCw className="h-3.5 w-3.5" /> 
//                 <span>{t("resetPassword.captcha.refresh")}</span>
//               </button>
//             </div>
            
//             <div className="flex flex-col gap-1.5">
//               <input
//                 type="text"
//                 placeholder={t("resetPassword.placeholder.captcha")}
//                 value={captchaInput}
//                 onChange={(e) => setCaptchaInput(e.target.value)}
//                 className="w-full px-4 py-2.5 bg-white border border-zinc-200 rounded-md outline-none font-bold text-sm tracking-wide text-zinc-900 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 shadow-sm placeholder:text-zinc-400"
//                 required
//                 disabled={loading}
//               />
//             </div>
//           </div>

//           {/* Submit Operational Button Trigger */}
//           <div className="pt-2">
//             <button
//               type="submit"
//               disabled={loading || !!message}
//               className={`w-full inline-flex items-center justify-center gap-2 px-5 py-2 font-bold text-sm text-white rounded-full transition-all shadow-sm active:scale-98
//                 ${loading || !!message
//                   ? "bg-zinc-200 text-zinc-400 cursor-not-allowed shadow-none"
//                   : "bg-zinc-900 hover:bg-zinc-800"
//                 }`}
//             >
//               {loading ? (
//                 <>
//                   <Loader2 className="animate-spin h-4 w-4" />
//                   <span>{t("resetPassword.button.updating")}</span>
//                 </>
//               ) : (
//                 <span>{t("resetPassword.button.reset")}</span>
//               )}
//             </button>
//           </div>
//         </form>
        
//         {/* Global Footer Return Navigation Link */}
//         <div className="text-center mt-6 pt-5 border-t border-zinc-100">
//           <button 
//             onClick={() => navigate("/signin")} 
//             className="inline-flex items-center justify-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 font-bold transition-colors"
//           >
//             <ArrowLeft size={14} className="text-zinc-400" />
//             <span>{t("resetPassword.footer.returnToSignIn")}</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ResetPassword;






import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  RefreshCw,
  Lock,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  KeyRound,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { API_BASE_URL } from '../../apiConfig';

const ResetPassword = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaText, setCaptchaText] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const canvasRef = useRef(null);
  const redirectTimerRef = useRef(null);

  const generateCaptcha = useCallback(() => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const text = Array.from(
      { length: 6 },
      () => chars[Math.floor(Math.random() * chars.length)]
    ).join('');
    setCaptchaText(text);
    setCaptchaInput('');

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, 140, 42);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 140, 42);

    ctx.font =
      'bold 20px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let i = 0; i < 4; i += 1) {
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.6)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(Math.random() * 140, Math.random() * 42);
      ctx.lineTo(Math.random() * 140, Math.random() * 42);
      ctx.stroke();
    }

    ctx.fillText(text, 70, 22);
  }, []);

  useEffect(() => {
    const queryEmail = searchParams.get('email');
    const queryToken = searchParams.get('token');

    if (queryEmail && queryToken) {
      setEmail(queryEmail);
      setToken(queryToken);
      setError('');
    } else {
      setError(t('resetPassword.error.invalidLink'));
    }

    generateCaptcha();
  }, [searchParams, t, generateCaptcha]);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (newPassword.length < 8) {
      setError(t('resetPassword.error.passwordTooShort'));
      return;
    }

    if (newPassword !== confirmPassword) {
      setError(t('resetPassword.error.passwordsDontMatch'));
      return;
    }

    if (captchaInput.trim().toUpperCase() !== captchaText.toUpperCase()) {
      setError(t('resetPassword.error.invalidCaptcha'));
      generateCaptcha();
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword, resetToken: token }),
      });

      const data = await res.text();

      if (!res.ok) {
        try {
          const errorJson = JSON.parse(data);
          throw new Error(
            errorJson.message || t('resetPassword.error.resetFailed')
          );
        } catch {
          throw new Error(data || t('resetPassword.error.resetFailed'));
        }
      }

      setMessage(t('resetPassword.success.message'));
      redirectTimerRef.current = setTimeout(() => {
        navigate('/signin');
      }, 2000);
    } catch (err) {
      setError(err.message);
      generateCaptcha();
    } finally {
      setLoading(false);
    }
  };

  const isDisabled = loading || Boolean(message);
  const meetsLength = newPassword.length >= 8;
  const passwordsMatch =
    Boolean(confirmPassword) && newPassword === confirmPassword;

  const inputClass =
    'w-full h-11 pl-3.5 pr-10 rounded-md border border-slate-200 bg-white text-sm font-medium text-slate-900 placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/10 transition disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed';

  return (
    <section className="min-h-screen bg-slate-50/80 text-slate-900 antialiased flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10">
      <div className="w-full max-w-4xl overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-sm grid grid-cols-1 lg:grid-cols-12">
        {/* Left Security Guidance Panel */}
        <aside className="hidden lg:col-span-5 lg:flex bg-slate-950 p-7 sm:p-8 text-white flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-blue-300">
                <KeyRound className="h-3 w-3" aria-hidden="true" />
                {t('resetPassword.badge', { defaultValue: 'Credential reset' })}
              </span>

              <h2 className="mt-4 text-xl font-bold tracking-tight text-white">
                {t('resetPassword.panelTitle', {
                  defaultValue: 'Set a strong new password',
                })}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {t('resetPassword.panelSubtitle', {
                  defaultValue:
                    'Choose a fresh password for your workspace account and verify the security check before saving.',
                })}
              </p>
            </div>

            {/* Live Requirement Checklist */}
            <div className="rounded-md border border-white/10 bg-white/[0.035] p-4 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {t('resetPassword.requirementsHeading', {
                  defaultValue: 'Password checklist',
                })}
              </p>

              <div className="flex items-center gap-2.5 text-xs">
                <span
                  className={`h-2 w-2 rounded-full shrink-0 ${
                    meetsLength ? 'bg-emerald-400' : 'bg-slate-600'
                  }`}
                />
                <span
                  className={
                    meetsLength ? 'font-medium text-emerald-200' : 'text-slate-300'
                  }
                >
                  {t('resetPassword.reqLength', {
                    defaultValue: 'At least 8 characters long',
                  })}
                </span>
              </div>

              <div className="flex items-center gap-2.5 text-xs">
                <span
                  className={`h-2 w-2 rounded-full shrink-0 ${
                    passwordsMatch ? 'bg-emerald-400' : 'bg-slate-600'
                  }`}
                />
                <span
                  className={
                    passwordsMatch
                      ? 'font-medium text-emerald-200'
                      : 'text-slate-300'
                  }
                >
                  {t('resetPassword.reqMatch', {
                    defaultValue: 'Both password fields match',
                  })}
                </span>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-8 border-t border-white/10 pt-4 flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-emerald-400"
              aria-hidden="true"
            />
            <span>
              {t('resetPassword.securityNote', {
                defaultValue: 'Redirects to sign-in once updated',
              })}
            </span>
          </div>

          <div
            className="pointer-events-none absolute -bottom-24 -right-24 h-60 w-60 rounded-full bg-emerald-500/15 blur-3xl"
            aria-hidden="true"
          />
        </aside>

        {/* Right Reset Password Form */}
        <div className="lg:col-span-7 p-6 sm:p-9 bg-white flex flex-col justify-center">
          <div className="mx-auto w-full max-w-md">
            {/* Module Header */}
            <div className="mb-6 border-b border-slate-100 pb-5">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded border border-blue-200/80 bg-blue-50 text-blue-700">
                <Lock className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
              </div>

              <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-slate-900">
                {t('resetPassword.title')}
              </h1>

              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {t('resetPassword.subtitle')}
              </p>

              {email && (
                <div className="mt-3 inline-flex max-w-full items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-900">
                  <span className="text-emerald-700">{t('resetPassword.account')}:</span>
                  <span className="truncate font-mono font-semibold">{email}</span>
                </div>
              )}
            </div>

            {/* Error Alert */}
            {error && (
              <div
                role="alert"
                className="mb-5 p-2.5 rounded-md bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5"
              >
                <AlertCircle
                  className="w-4 h-4 text-rose-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="font-semibold leading-relaxed">{error}</span>
              </div>
            )}

            {/* Success Notice */}
            {message && (
              <div
                role="status"
                className="mb-5 p-2.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-start gap-2.5"
              >
                <CheckCircle2
                  className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="font-semibold leading-relaxed">{message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* New Password Input */}
              <div className="space-y-1.5">
                <label
                  htmlFor="reset-new-password"
                  className="block text-xs font-semibold text-slate-700"
                >
                  {t('resetPassword.placeholder.newPassword')}
                </label>
                <div className="relative">
                  <input
                    id="reset-new-password"
                    type={showPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => {
                      if (error) setError('');
                      setNewPassword(e.target.value);
                    }}
                    placeholder="••••••••"
                    required
                    disabled={isDisabled}
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    disabled={isDisabled}
                    aria-label="Toggle new password visibility"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-7 h-7 rounded text-slate-400 hover:text-blue-700 hover:bg-slate-100 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* Confirm Password Input */}
              <div className="space-y-1.5">
                <label
                  htmlFor="reset-confirm-password"
                  className="block text-xs font-semibold text-slate-700"
                >
                  {t('resetPassword.placeholder.confirmPassword')}
                </label>
                <div className="relative">
                  <input
                    id="reset-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => {
                      if (error) setError('');
                      setConfirmPassword(e.target.value);
                    }}
                    placeholder="••••••••"
                    required
                    disabled={isDisabled}
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    disabled={isDisabled}
                    aria-label="Toggle confirm password visibility"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-7 h-7 rounded text-slate-400 hover:text-blue-700 hover:bg-slate-100 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* CAPTCHA Verification */}
              <div className="p-3.5 rounded-md bg-slate-50/80 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <canvas
                    ref={canvasRef}
                    width={140}
                    height={42}
                    aria-label="CAPTCHA verification code"
                    className="rounded-md border border-slate-200 bg-white shrink-0 select-none"
                  />

                  <button
                    type="button"
                    onClick={generateCaptcha}
                    disabled={isDisabled}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-blue-50/70 hover:text-blue-800 hover:border-blue-300 border border-slate-200 px-3 py-2 rounded-full transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t('resetPassword.captcha.refresh')}</span>
                  </button>
                </div>

                <div>
                  <label htmlFor="reset-captcha-input" className="sr-only">
                    {t('resetPassword.placeholder.captcha')}
                  </label>
                  <input
                    id="reset-captcha-input"
                    type="text"
                    placeholder={t('resetPassword.placeholder.captcha')}
                    value={captchaInput}
                    onChange={(e) => {
                      if (error) setError('');
                      setCaptchaInput(e.target.value);
                    }}
                    required
                    disabled={isDisabled}
                    className="w-full h-11 px-3.5 rounded-md border border-slate-200 bg-white text-sm font-semibold tracking-wider text-slate-900 placeholder:text-slate-400 placeholder:font-normal placeholder:tracking-normal hover:border-slate-300 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/10 transition disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isDisabled}
                className={`w-full h-9 px-5 rounded-full text-xs font-semibold transition inline-flex items-center justify-center gap-2 ${
                  isDisabled
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white shadow-xs focus:outline-none focus:ring-4 focus:ring-blue-600/20 cursor-pointer'
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>{t('resetPassword.button.updating')}</span>
                  </>
                ) : (
                  <span>{t('resetPassword.button.reset')}</span>
                )}
              </button>
            </form>

            {/* Return to Sign In */}
            <div className="mt-6 pt-5 border-t border-slate-100 text-center">
              <button
                type="button"
                onClick={() => navigate('/signin')}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3 h-3 text-slate-400" aria-hidden="true" />
                <span>{t('resetPassword.footer.returnToSignIn')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResetPassword;