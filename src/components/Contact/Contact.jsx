// import { useState, useEffect, useRef } from 'react';
// import { 
//   CheckCircle, Send, Loader2, RefreshCw, 
//   Headphones, Zap, Mail, MessageSquare, User, Info
// } from 'lucide-react';
// import { useTranslation } from 'react-i18next';
// import { motion, AnimatePresence } from 'framer-motion';
// import { API_BASE_URL } from '../../apiConfig';

// const API_BASE = `${API_BASE_URL}/api/loyalty_homePage/contact`;

// export default function ContactUs() {
//   const { t } = useTranslation();
//   const canvasRef = useRef(null);

//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     subject: '',
//     message: '',
//     role: '',
//     applicationName: 'Loyalty',
//     captchaInput: '',
//   });
//   const [captchaText, setCaptchaText] = useState('');
//   const [submitted, setSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

//   useEffect(() => {
//     if (isLoggedIn) {
//       setFormData(prev => ({
//         ...prev,
//         fullName: localStorage.getItem("name") || '',
//         email: localStorage.getItem("email") || '',
//         role: localStorage.getItem("role") || '',
//       }));
//     }
//     generateCaptcha();
//   }, [isLoggedIn]);

//   const generateCaptcha = () => {
//     const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
//     let text = "";
//     for (let i = 0; i < 6; i++) text += chars.charAt(Math.floor(Math.random() * chars.length));
//     setCaptchaText(text);

//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext("2d");
//     ctx.clearRect(0, 0, 150, 50);
//     ctx.fillStyle = "#f8fafc";
//     ctx.fillRect(0, 0, 150, 50);
//     ctx.font = "bold 26px Monospace";
//     ctx.fillStyle = "#0f172a";
//     ctx.fillText(text, 20, 35);
//     ctx.strokeStyle = "#94a3b8";
//     for (let i = 0; i < 5; i++) {
//       ctx.beginPath();
//       ctx.moveTo(Math.random() * 150, Math.random() * 50);
//       ctx.lineTo(Math.random() * 150, Math.random() * 50);
//       ctx.stroke();
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);

//     if (formData.captchaInput.toUpperCase() !== captchaText) {
//       setError(t('contact.captchaError'));
//       generateCaptcha();
//       setFormData(prev => ({ ...prev, captchaInput: '' }));
//       setLoading(false);
//       return;
//     }

//     try {
//       const res = await fetch(`${API_BASE}`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         credentials: 'include',
//         body: JSON.stringify(formData),
//       });

//       if (!res.ok) throw new Error(t('contact.error'));

//       setSubmitted(true);
//       if (isLoggedIn) {
//         setFormData(prev => ({ ...prev, subject: '', message: '', captchaInput: '' }));
//       } else {
//         setFormData({ fullName: '', email: '', subject: '', message: '', role: '', applicationName: 'Loyalty', captchaInput: '' });
//       }
//       generateCaptcha();
//       setTimeout(() => setSubmitted(false), 5000);
//     } catch (err) {
//       setError(err.message || t('contact.error'));
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section className="py-12 px-6 min-h-screen">
//       <div className="max-w-7xl mx-auto">
        
//         {/* Header */}
//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-left mb-10 space-y-4"
//         >
//           <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
//             {t('contact.header')} <span className="text-blue-600">{t('contact.headerHighlight')}</span>
//           </h2>
//           <p className="text-lg text-slate-500 max-w-2xl font-light">
//             {t('contact.subtitle')}
//           </p>
//         </motion.div>

//         <div className="grid lg:grid-cols-12 gap-0 overflow-hidden rounded-[1rem] bg-white border border-slate-100 shadow-lg shadow-blue-500/50">
          
//           {/* Sidebar - Visual Dark Mode */}
//           <div className="lg:col-span-4 bg-slate-900 p-12 text-white flex flex-col justify-between relative overflow-hidden">
//             <div className="relative z-10 space-y-12">
//               <div>
//                 <h3 className="text-2xl font-bold mb-3">{t('contact.getInTouch')}</h3>
//                 <p className="text-slate-400 font-light leading-relaxed">{t('contact.exclusiveHelp')}</p>
//               </div>

//               <div className="space-y-10">
//                 {[
//                   { icon: <Mail className="text-blue-400" />, title: t('contact.emailUs'), desc: "support@ifaceh.com" },
//                   { icon: <Headphones className="text-indigo-400" />, title: t('contact.support'), desc: t('contact.alwaysHere') }
//                 ].map((item, idx) => (
//                   <div key={idx} className="flex gap-5 group">
//                     <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-blue-500/20 transition-all">
//                       {item.icon}
//                     </div>
//                     <div>
//                       <h4 className="font-bold text-slate-100 mb-1">{item.title}</h4>
//                       <p className="text-sm text-slate-400 font-medium">{item.desc}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
            
//             {/* Soft decorative blur */}
//             <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-600/20 rounded-full blur-[80px]" />
//           </div>

//           {/* Form Area */}
//           <div className="lg:col-span-8 p-8 md:p-16">
//             <AnimatePresence>
//               {submitted && (
//                 <motion.div 
//                   initial={{ opacity: 0, height: 0 }} 
//                   animate={{ opacity: 1, height: 'auto' }} 
//                   exit={{ opacity: 0, height: 0 }}
//                   className="mb-8 p-3 bg-blue-50 border border-blue-100 rounded-xl text-blue-700 font-bold flex items-center gap-3"
//                 >
//                   <CheckCircle size={20} className="text-blue-600" /> {t('contact.success')}
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             <form onSubmit={handleSubmit} className="space-y-8">
//               <div className="grid md:grid-cols-2 gap-8">
//                 {/* Full Name */}
//                 <div className="space-y-2.5">
//                   <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
//                     <User size={14}/> {t('contact.fullName')}
//                   </label>
//                   <div className="relative">
//                     <input
//                       name="fullName"
//                       type="text"
//                       value={formData.fullName}
//                       onChange={handleChange}
//                       readOnly={isLoggedIn}
//                       className={`w-full px-5 py-2 rounded-lg border transition-all outline-none font-medium ${isLoggedIn ? 'bg-slate-50 text-slate-400 border-slate-100 cursor-default' : 'focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 border-slate-200 text-slate-700'}`}
//                       required
//                     />
//                     {isLoggedIn && <Info size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300" />}
//                   </div>
//                 </div>

//                 {/* Email */}
//                 <div className="space-y-2.5">
//                   <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
//                     <Mail size={14}/> {t('contact.email')}
//                   </label>
//                   <input
//                     name="email"
//                     type="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     readOnly={isLoggedIn}
//                     className={`w-full px-5 py-2 rounded-lg border transition-all outline-none font-medium ${isLoggedIn ? 'bg-slate-50 text-slate-400 border-slate-100 cursor-default' : 'focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 border-slate-200 text-slate-700'}`}
//                     required
//                   />
//                 </div>
//               </div>

//               {/* Subject */}
//               <div className="space-y-2.5">
//                 <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
//                   <Zap size={14}/> {t('contact.subject')}
//                 </label>
//                 <input
//                   name="subject"
//                   value={formData.subject}
//                   onChange={handleChange}
//                   placeholder={t('contact.subjectPlaceholder')}
//                   className="w-full px-5 py-3 rounded-lg border border-slate-200 focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 outline-none transition-all font-medium text-slate-700"
//                   required
//                 />
//               </div>

//               {/* Message */}
//               <div className="space-y-2.5">
//                 <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
//                   <MessageSquare size={14}/> {t('contact.message')}
//                 </label>
//                 <textarea
//                   name="message"
//                   rows={4}
//                   value={formData.message}
//                   onChange={handleChange}
//                   placeholder={t('contact.messagePlaceholder')}
//                   className="w-full px-5 py-4 rounded-lg border border-slate-200 focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 outline-none transition-all resize-none font-medium text-slate-700"
//                   required
//                 />
//               </div>

//               {/* Captcha Section */}
//               <div className="p-5 bg-slate-50/50 rounded-xl border border-slate-100 flex flex-col md:flex-row items-center gap-6">
//                 <div className="relative shrink-0">
//                   <canvas ref={canvasRef} width={150} height={50} className="rounded-lg border border-slate-200 bg-white" />
//                   <button 
//                     type="button" 
//                     onClick={generateCaptcha} 
//                     className="absolute -top-2 -right-2 p-2 bg-white shadow-lg rounded-full text-slate-400 hover:text-blue-600 border border-slate-100 transition-colors"
//                   >
//                     <RefreshCw size={14} />
//                   </button>
//                 </div>
//                 <input
//                   name="captchaInput"
//                   value={formData.captchaInput}
//                   onChange={handleChange}
//                   placeholder={t('contact.captchaPlaceholder')}
//                   className="w-full px-5 py-2.5 rounded-lg border border-slate-200 focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 outline-none font-bold text-slate-700"
//                   required
//                 />
//               </div>

//               {error && (
//                 <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-bold text-red-500">
//                   {error}
//                 </motion.p>
//               )}

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full md:w-auto px-10 py-2 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-full shadow-xl shadow-slate-200 transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center gap-3"
//               >
//                 {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <Send size={18} />}
//                 {loading ? t('contact.sending') : t('contact.sendButton')}
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }








import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  CheckCircle,
  Send,
  Loader2,
  RefreshCw,
  Headphones,
  Zap,
  Mail,
  MessageSquare,
  User,
  Info,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { API_BASE_URL } from '../../apiConfig';

const API_BASE = `${API_BASE_URL}/api/loyalty_homePage/contact`;

const SUBJECT_OPTIONS = [
  'Loyalty Points Issue',
  'Reward Redemption',
  'Customer Account Problem',
  'Shop Registration',
  'Employee Login Issue',
  'Employee Permission / Role',
  'QR Code Scanning Issue',
  'Points Not Credited',
  'Points Not Redeemed',
  'Subscription & Billing',
  'Plan Upgrade / Downgrade',
  'POS Integration',
  'Manual Loyalty Entry',
  'Transaction History Issue',
  'Technical Support',
  'Feature Request',
  'Bug Report',
  'Other Query',
];

export default function ContactUs() {
  const { t } = useTranslation();
  const canvasRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
    role: '',
    applicationName: 'Loyalty',
    captchaInput: '',
  });
  const [captchaText, setCaptchaText] = useState('');
  const [captchaReady, setCaptchaReady] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [customSubject, setCustomSubject] = useState('');

  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  const generateCaptcha = useCallback(() => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let text = '';
    for (let i = 0; i < 6; i += 1) {
      text += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(text);

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) {
      setCaptchaReady(true);
      return;
    }

    ctx.clearRect(0, 0, 150, 46);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 150, 46);
    ctx.font = 'bold 22px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = '#0f172a';
    ctx.fillText(text, 22, 31);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.25;
    for (let i = 0; i < 5; i += 1) {
      ctx.beginPath();
      ctx.moveTo(Math.random() * 150, Math.random() * 46);
      ctx.lineTo(Math.random() * 150, Math.random() * 46);
      ctx.stroke();
    }
    setCaptchaReady(true);
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      setFormData((prev) => ({
        ...prev,
        fullName: localStorage.getItem('name') || '',
        email: localStorage.getItem('email') || '',
        role: localStorage.getItem('role') || '',
      }));
    }
    generateCaptcha();
  }, [isLoggedIn, generateCaptcha]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (formData.captchaInput.trim().toUpperCase() !== captchaText) {
      setError(t('contact.captchaError'));
      generateCaptcha();
      setFormData((prev) => ({ ...prev, captchaInput: '' }));
      setLoading(false);
      return;
    }

    const payload = {
      ...formData,
      subject:
        formData.subject === 'Other Query' ? customSubject.trim() : formData.subject,
    };

    try {
      const res = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(t('contact.error'));

      setSubmitted(true);
      setCustomSubject('');
      if (isLoggedIn) {
        setFormData((prev) => ({
          ...prev,
          subject: '',
          message: '',
          captchaInput: '',
        }));
      } else {
        setFormData({
          fullName: '',
          email: '',
          subject: '',
          message: '',
          role: '',
          applicationName: 'Loyalty',
          captchaInput: '',
        });
      }
      generateCaptcha();
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError(err.message || t('contact.error'));
    } finally {
      setLoading(false);
    }
  };

  const inputBaseClass =
    'w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition focus:border-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-600/10';

  const readOnlyInputClass =
    'w-full rounded-md border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-500 cursor-not-allowed focus:outline-none';

  return (
    <div className="min-h-screen bg-slate-50/70 py-6 text-slate-900 antialiased sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200/90 pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
              <Headphones className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
              <span>
                {t('contact.badge', { defaultValue: 'Support & Helpdesk' })}
              </span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              {t('contact.header')}{' '}
              <span className="text-emerald-700">{t('contact.headerHighlight')}</span>
            </h1>
            <p className="mt-1.5 max-w-2xl text-xs text-slate-500">
              {t('contact.subtitle')}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-xs sm:self-auto">
            <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
            <span>
              {t('contact.statusBadge', { defaultValue: 'Support channels active' })}
            </span>
          </div>
        </header>

        <main className="grid grid-cols-1 overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-sm lg:grid-cols-12">
          <aside className="relative flex flex-col justify-between overflow-hidden bg-slate-950 p-7 text-white sm:p-9 lg:col-span-4">
            <div className="relative z-10 space-y-8">
              <div>
                <h2 className="text-md font-semibold tracking-tight text-white">
                  {t('contact.getInTouch')}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {t('contact.exclusiveHelp')}
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-white/10 bg-white/5 text-emerald-400">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {t('contact.emailUs')}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-medium text-slate-100">
                      support@ifaceh.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-white/10 bg-white/5 text-emerald-400">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {t('contact.support')}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-100">
                      {t('contact.alwaysHere')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-10 rounded-md border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {t('contact.ticketTipTitle', { defaultValue: 'Faster resolution tip' })}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {t('contact.ticketTipBody', {
                  defaultValue:
                    'Include relevant transaction IDs, customer details, or timestamps so our team can investigate immediately.',
                })}
              </p>
            </div>

            <div
              className="pointer-events-none absolute -bottom-24 -right-24 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl"
              aria-hidden="true"
            />
          </aside>

          <section className="bg-white p-6 sm:p-9 lg:col-span-8">
            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  role="status"
                  className="mb-6 flex items-center gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-xs font-semibold text-emerald-900"
                >
                  <CheckCircle
                    className="h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{t('contact.success')}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-fullName"
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                  >
                    <User className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>{t('contact.fullName')}</span>
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      readOnly={isLoggedIn}
                      className={
                        isLoggedIn ? `${readOnlyInputClass} pr-9` : inputBaseClass
                      }
                      required
                    />
                    {isLoggedIn && (
                      <Info
                        className="pointer-events-none absolute right-3 h-4 w-4 text-slate-400"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                  >
                    <Mail className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>{t('contact.email')}</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    readOnly={isLoggedIn}
                    className={isLoggedIn ? readOnlyInputClass : inputBaseClass}
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-subject"
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                >
                  <Zap className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>{t('contact.subject')}</span>
                </label>

                {isLoggedIn ? (
                  <>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={inputBaseClass}
                      required
                    >
                      <option value="">
                        {t('contact.selectQuery', { defaultValue: 'Select your query' })}
                      </option>
                      {SUBJECT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>

                    {formData.subject === 'Other Query' && (
                      <input
                        id="contact-customSubject"
                        type="text"
                        value={customSubject}
                        onChange={(e) => setCustomSubject(e.target.value)}
                        placeholder={t('contact.customSubjectPlaceholder', {
                          defaultValue: 'Enter your subject',
                        })}
                        className={`mt-2.5 ${inputBaseClass}`}
                        required
                      />
                    )}
                  </>
                ) : (
                  <input
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder={t('contact.subjectPlaceholder')}
                    className={inputBaseClass}
                    required
                  />
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                >
                  <MessageSquare
                    className="h-3.5 w-3.5 text-slate-400"
                    aria-hidden="true"
                  />
                  <span>{t('contact.message')}</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t('contact.messagePlaceholder')}
                  className={`${inputBaseClass} resize-none leading-relaxed`}
                  required
                />
              </div>

              <div className="flex flex-col gap-3 rounded-md border border-slate-200 bg-slate-50/80 p-3.5 sm:flex-row sm:items-center sm:gap-4">
                <div className="relative shrink-0 self-start select-none sm:self-auto">
                  {!captchaReady && (
                    <div
                      aria-hidden="true"
                      className="h-[46px] w-[150px] animate-pulse rounded-md border border-slate-200 bg-slate-200/80"
                    />
                  )}
                  <canvas
                    ref={canvasRef}
                    width={150}
                    height={46}
                    className={`rounded-md border border-slate-200 bg-white ${
                      captchaReady ? 'block' : 'hidden'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={generateCaptcha}
                    className="absolute -right-2 -top-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-xs transition hover:border-emerald-300 hover:text-emerald-700"
                    title={t('contact.regenerateCaptcha', {
                      defaultValue: 'Regenerate CAPTCHA',
                    })}
                    aria-label={t('contact.regenerateCaptcha', {
                      defaultValue: 'Regenerate CAPTCHA',
                    })}
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="w-full">
                  <label htmlFor="contact-captchaInput" className="sr-only">
                    {t('contact.captchaPlaceholder')}
                  </label>
                  <input
                    id="contact-captchaInput"
                    name="captchaInput"
                    value={formData.captchaInput}
                    onChange={handleChange}
                    placeholder={t('contact.captchaPlaceholder')}
                    className={`${inputBaseClass} font-semibold uppercase tracking-wider sm:tracking-widest`}
                    required
                  />
                </div>
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  role="alert"
                  className="text-xs font-semibold text-rose-600"
                >
                  {error}
                </motion.p>
              )}

              <div className="flex items-center justify-end border-t border-slate-100 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-600/20 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 sm:w-auto"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {loading ? t('contact.sending') : t('contact.sendButton')}
                  </span>
                </button>
              </div>
            </form>
          </section>
        </main>
      </div>
    </div>
  );
}