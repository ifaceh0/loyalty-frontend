// import React, { useState } from "react";
// import { Mail, Lock, ArrowLeft, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import { API_BASE_URL } from '../../apiConfig';

// const ForgotPassword = () => {
//   const { t } = useTranslation();                    
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setMessage("");
//     setLoading(true);

//     try {
//       const res = await fetch(`${API_BASE_URL}/api/auth/forgot-password`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email }),
//       });

//       const text = await res.text();
//       if (!res.ok) {
//         try {
//           const errorJson = JSON.parse(text);
//           throw new Error(errorJson.message || t("forgotPassword.error.somethingWentWrong"));
//         } catch (jsonErr) {
//           throw new Error(text || t("forgotPassword.error.somethingWentWrong"));
//         }
//       }
//       setMessage(t("forgotPassword.success.checkInbox"));
//       setTimeout(() => navigate("/signin"), 2000);
//     } catch (err) {
//       setError(err.message);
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
//           <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
//             {t("forgotPassword.title")}
//           </h2>
//           <p className="text-zinc-500 text-xs font-medium mt-1.5 max-w-xs mx-auto leading-relaxed">
//             {t("forgotPassword.subtitle")}
//           </p>
//         </div>

//         {/* Dynamic Context Notification Panels */}
//         {error && (
//           <div className="bg-rose-50 border border-rose-100 text-rose-800 p-3.5 rounded-xl text-xs font-bold flex items-start gap-2.5 mb-6 shadow-sm">
//             <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
//             <div className="space-y-0.5">
//               <span className="block uppercase tracking-wider text-[10px] text-rose-400">Security Warning</span>
//               <p className="font-semibold">{error}</p>
//             </div>
//           </div>
//         )}

//         {message && (
//           <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 p-3.5 rounded-xl text-xs font-bold flex items-start gap-2.5 mb-6 shadow-sm">
//             <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
//             <div className="space-y-0.5">
//               <span className="block uppercase tracking-wider text-[10px] text-emerald-400">Pipeline Success</span>
//               <p className="font-semibold">{message}</p>
//             </div>
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-5">
          
//           {/* Email Structural Input Field */}
//           <div className="flex flex-col gap-1.5">
//             <label className="text-xs font-bold tracking-wider text-zinc-400">
//               {t("forgotPassword.placeholder.email")}
//             </label>
//             <div className="relative flex items-center">
//               <Mail className="absolute left-3.5 h-4 w-4 text-zinc-400 pointer-events-none" />
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="identity@business.com"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2.5 bg-white border border-zinc-200 rounded-md outline-none text-sm font-medium transition-all text-zinc-900 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 shadow-sm placeholder:text-zinc-400 disabled:opacity-50"
//                 required
//                 disabled={loading || !!message}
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
//                   <span>{t("forgotPassword.button.sending")}</span>
//                 </>
//               ) : (
//                 <span>{t("forgotPassword.button.sendLink")}</span>
//               )}
//             </button>
//           </div>
//         </form>

//         {/* Global Footer Return Navigation Links */}
//         <div className="text-center mt-6 pt-5 border-t border-zinc-100">
//           <button
//             onClick={() => navigate("/signin")}
//             className="inline-flex items-center justify-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 font-bold transition-colors"
//           >
//             <ArrowLeft size={14} className="text-zinc-400" />
//             <span>{t("forgotPassword.footer.returnToSignIn")}</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ForgotPassword;





import React, { useState, useEffect, useRef } from 'react';
import {
  Mail,
  Lock,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Store,
  QrCode,
  UserCheck,
  Clock,
  ShieldCheck,
  Inbox,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { API_BASE_URL } from '../../apiConfig';

const ForgotPassword = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const redirectTimerRef = useRef(null);

  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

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
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const text = await res.text();
      if (!res.ok) {
        try {
          const errorJson = JSON.parse(text);
          throw new Error(
            errorJson.message || t('forgotPassword.error.somethingWentWrong')
          );
        } catch {
          throw new Error(text || t('forgotPassword.error.somethingWentWrong'));
        }
      }

      setMessage(t('forgotPassword.success.checkInbox'));
      redirectTimerRef.current = setTimeout(() => {
        navigate('/signin');
      }, 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const isDisabled = loading || Boolean(message);

  const accountCategories = [
    {
      icon: Store,
      title: t('forgotPassword.categories.shopkeeper.title', {
        defaultValue: 'Shopkeeper & Owner Accounts',
      }),
      description: t('forgotPassword.categories.shopkeeper.desc', {
        defaultValue: 'Recover store analytics, billing, staff, and loyalty settings.',
      }),
    },
    {
      icon: QrCode,
      title: t('forgotPassword.categories.employee.title', {
        defaultValue: 'Employee & Store Staff',
      }),
      description: t('forgotPassword.categories.employee.desc', {
        defaultValue: 'Restore access for customer lookup, QR scans, and daily logs.',
      }),
    },
    {
      icon: UserCheck,
      title: t('forgotPassword.categories.customer.title', {
        defaultValue: 'Customer Member Profiles',
      }),
      description: t('forgotPassword.categories.customer.desc', {
        defaultValue: 'Regain access to loyalty points, rewards, and enrolled shops.',
      }),
    },
  ];

  const recoverySteps = [
    {
      icon: Inbox,
      label: t('forgotPassword.steps.inbox', {
        defaultValue: 'Check spam or promotions folders if needed',
      }),
    },
    {
      icon: Clock,
      label: t('forgotPassword.steps.expiry', {
        defaultValue: 'Reset links are time-limited for account safety',
      }),
    },
    {
      icon: ShieldCheck,
      label: t('forgotPassword.steps.sso', {
        defaultValue: 'One password update applies to your matching login profile',
      }),
    },
  ];

  return (
    <section className="min-h-screen bg-slate-50/80 px-4 py-10 text-slate-900 antialiased sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-5xl overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-sm grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column: SaaS Account Categories & Recovery Guidance */}
        <aside className="hidden lg:col-span-5 lg:flex bg-slate-950 p-7 sm:p-9 text-white flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-blue-300">
                <Lock className="h-3 w-3" aria-hidden="true" />
                {t('forgotPassword.badge', { defaultValue: 'Account recovery' })}
              </span>

              <h2 className="mt-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
                {t('forgotPassword.panelTitle', {
                  defaultValue: 'Recover access across your loyalty roles',
                })}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {t('forgotPassword.panelSubtitle', {
                  defaultValue:
                    'Enter the email registered to your profile to receive a secure password reset link.',
                })}
              </p>
            </div>

            {/* Category Cards */}
            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {t('forgotPassword.categoriesHeading', {
                  defaultValue: 'Supported account types',
                })}
              </p>

              {accountCategories.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-md border border-white/10 bg-white/[0.035] p-3.5 transition hover:border-blue-400/30"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded border border-emerald-400/20 bg-emerald-500/10 text-emerald-400">
                        <IconComponent className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xs font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recovery Notes */}
          <div className="relative z-10 mt-8 space-y-2.5 border-t border-white/10 pt-5">
            {recoverySteps.map((step) => {
              const StepIcon = step.icon;
              return (
                <div
                  key={step.label}
                  className="flex items-center gap-2.5 text-xs text-slate-300"
                >
                  <StepIcon
                    className="h-3.5 w-3.5 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] leading-snug">{step.label}</span>
                </div>
              );
            })}
          </div>

          <div
            className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl"
            aria-hidden="true"
          />
        </aside>

        {/* Right Column: Reset Link Request Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center bg-white">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-7 border-b border-slate-100 pb-5">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded border border-blue-200/80 bg-blue-50 text-blue-700">
                <Lock className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
              </div>

              <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-slate-900">
                {t('forgotPassword.title')}
              </h1>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                {t('forgotPassword.subtitle')}
              </p>
            </div>

            {/* Error Alert */}
            {error && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-rose-600"
                  aria-hidden="true"
                />
                <span className="font-medium">{error}</span>
              </div>
            )}

            {/* Success Notice */}
            {message && (
              <div
                role="status"
                className="mb-5 flex items-start gap-2.5 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span className="font-semibold">{message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="forgot-email"
                  className="block text-xs font-semibold tracking-wide text-slate-700"
                >
                  {t('forgotPassword.placeholder.email')}
                </label>
                <div className="relative">
                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="forgot-email"
                    type="email"
                    name="email"
                    placeholder="identity@business.com"
                    value={email}
                    onChange={(e) => {
                      if (error) setError('');
                      setEmail(e.target.value);
                    }}
                    required
                    disabled={isDisabled}
                    className="h-11 w-full rounded-md border border-slate-200 bg-white pl-10 pr-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition hover:border-slate-300 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/10 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isDisabled}
                className={`inline-flex h-9 w-full items-center justify-center gap-2 rounded-full px-5 text-xs font-semibold transition ${
                  isDisabled
                    ? 'cursor-not-allowed bg-slate-100 text-slate-400'
                    : 'cursor-pointer bg-blue-700 text-white shadow-xs hover:bg-blue-800 active:bg-blue-900 focus:outline-none focus:ring-4 focus:ring-blue-600/20'
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{t('forgotPassword.button.sending')}</span>
                  </>
                ) : (
                  <span>{t('forgotPassword.button.sendLink')}</span>
                )}
              </button>
            </form>

            {/* Return to Sign In */}
            <div className="mt-6 border-t border-slate-100 pt-5 text-center">
              <button
                type="button"
                onClick={() => navigate('/signin')}
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 text-xs font-semibold text-slate-600 transition hover:text-blue-700"
              >
                <ArrowLeft className="h-3 w-3 text-slate-400" aria-hidden="true" />
                <span>{t('forgotPassword.footer.returnToSignIn')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForgotPassword;