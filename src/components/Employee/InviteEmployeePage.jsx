// import { useState, useEffect } from 'react';
// import {
//   Mail, Phone, Users, Plus, Trash2, RefreshCw,
//   ToggleLeft, ToggleRight, Loader2, UserCheck, Calendar, Clock, X
// } from 'lucide-react';
// import { useTranslation } from 'react-i18next';
// import { API_BASE_URL } from '../../apiConfig';
// import { fetchWithAuth } from "../../auth/fetchWithAuth";

// const API_BASE = `${API_BASE_URL}/api`;

// const Modal = ({ isOpen, onClose, children, title }) => {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-zinc-950/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
//       <div className="bg-white rounded-md border border-zinc-200 shadow-xl w-full max-w-md overflow-hidden">
//         <div className="flex justify-between items-center px-6 py-4 border-b border-zinc-100 bg-zinc-50/50">
//           <h3 className="text-sm font-bold text-zinc-800 uppercase tracking-wide">{title}</h3>
//           <button onClick={onClose} className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 transition-colors">
//             <X className="w-4 h-4" />
//           </button>
//         </div>
//         <div className="p-6">{children}</div>
//       </div>
//     </div>
//   );
// };

// export default function InviteEmployeePage() {
//   const { t } = useTranslation();

//   const [shopId, setShopId] = useState(null);
//   const [email, setEmail] = useState('');
//   const [phone, setPhone] = useState('');
//   const [invitations, setInvitations] = useState([]);
//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [fetching, setFetching] = useState(true);
//   const [isModalOpen, setIsModalOpen] = useState(false);
  
//   // Active tab: 'employees' or 'invitations'
//   const [activeTab, setActiveTab] = useState('employees');

//   useEffect(() => {
//     const storedShopId = localStorage.getItem("id");
//     if (storedShopId) {
//       setShopId(parseInt(storedShopId, 10));
//     } else {
//       console.warn("Shop ID not found in localStorage");
//     }
//   }, []);

//   const fetchData = async () => {
//     if (!shopId) return;
//     setFetching(true);
//     try {
//       const [invRes, empRes] = await Promise.all([
//         fetchWithAuth(`${API_BASE}/employee/invitationList?shopId=${shopId}`, { credentials: 'include' }),
//         fetchWithAuth(`${API_BASE}/employee/listOfEmployee?shopId=${shopId}`, { credentials: 'include' })
//       ]);
//       if (!invRes.ok || !empRes.ok) throw new Error('Failed to load');
//       const [invData, empData] = await Promise.all([invRes.json(), empRes.json()]);
//       setInvitations(invData);
//       setEmployees(empData);
//     } catch (err) {
//       alert(t('employee.alerts.loadFailed'));
//     } finally {
//       setFetching(false);
//     }
//   };

//   useEffect(() => {
//     if (shopId) fetchData();
//   }, [shopId]);

//   const handleInvite = async (e) => {
//     e.preventDefault();
//     if (!email.trim()) return;
//     setLoading(true);
//     try {
//       const res = await fetchWithAuth(`${API_BASE}/employee/inviteEmployee?shopId=${shopId}`, {
//         method: 'POST',
//         credentials: 'include',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email: email.trim(), phone: phone.trim() || null }),
//       });
//       if (!res.ok) throw new Error(t('employee.alerts.inviteFailed'));
//       setEmail(''); setPhone('');
//       setIsModalOpen(false);
//       fetchData();
//     } catch (err) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const resendInvite = async (inviteId) => {
//     if (!confirm(t('employee.confirm.resend'))) return;
//     try {
//       const res = await fetchWithAuth(`${API_BASE}/employee/resendInvitation?inviteId=${inviteId}`, {
//         method: 'POST',
//         credentials: 'include',
//       });
//       if (!res.ok) throw new Error(t('employee.alerts.resendFailed'));
//       fetchData();
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   const deleteInvite = async (inviteId) => {
//     if (!confirm(t('employee.confirm.delete'))) return;
//     try {
//       const res = await fetchWithAuth(`${API_BASE}/employee/deleteInvitation?inviteId=${inviteId}`, {
//         method: 'DELETE',
//         credentials: 'include',
//       });
//       if (!res.ok) throw new Error(t('employee.alerts.deleteFailed'));
//       fetchData();
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   const toggleStatus = async (userId, current, shopId) => {
//     const willBeActive = !current;
//     if (!confirm(t('employee.confirm.toggle', { action: willBeActive ? t('employee.status.activate') : t('employee.status.deactivate') }))) return;

//     try {
//       const res = await fetchWithAuth(
//         `${API_BASE}/employee/toggleEmployeeStatus?shopId=${shopId}&userId=${userId}&active=${willBeActive}`, {
//           method: 'PATCH',
//           credentials: 'include',
//         });

//       if (!res.ok) {
//         const errData = await res.json();
//         throw new Error(errData.error || t('employee.alerts.toggleFailed'));
//       }

//       fetchData();
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   const pendingInvitations = invitations.filter(inv => inv.status !== 'SUCCESS');

//   return (
//     <div className="min-h-screen bg-zinc-50/60 text-zinc-900 antialiased py-6">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

//         {/* Modular Top Dashboard Row */}
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8 pb-6 border-b border-zinc-200/80">
//           <div>
//             <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-0.5">
//               <span>Staffing Directory Control</span>
//             </div>
//             <h1 className="text-xl md:text-2xl font-extrabold text-zinc-900 tracking-tight flex items-center gap-2.5">
//               {t('employee.page.title')}
//             </h1>
//             <p className="text-zinc-500 text-xs font-medium mt-0.5">{t('employee.page.subtitle')}</p>
//           </div>
          
//           <button
//             onClick={() => setIsModalOpen(true)}
//             className="inline-flex items-center justify-center gap-2 px-5 py-2 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-sm rounded-full transition-all shadow-sm active:scale-98 shrink-0"
//           >
//             <Plus className="w-4 h-4" />
//             {t('employee.buttons.invite')}
//           </button>
//         </div>

//         {fetching ? (
//           <div className="bg-white border border-zinc-200/80 rounded-md shadow-sm overflow-hidden animate-pulse">
//             {/* Skeleton Tab Controls Bar */}
//             <div className="border-b border-zinc-100 bg-zinc-50/40 p-2 flex gap-2">
//               <div className="h-10 w-40 bg-zinc-200/80 rounded-md" />
//               <div className="h-10 w-40 bg-zinc-200/60 rounded-md" />
//             </div>

//             {/* Skeleton List Items */}
//             <div className="p-6 space-y-3">
//               {[1, 2, 3].map((row) => (
//                 <div
//                   key={row}
//                   className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-zinc-50/40 border border-zinc-200/80 rounded-md gap-4"
//                 >
//                   <div className="flex items-center gap-4 min-w-0 flex-1">
//                     <div className="w-10 h-10 rounded-md bg-zinc-200 shrink-0" />
//                     <div className="space-y-2 flex-1 max-w-md">
//                       <div className="h-4 w-40 bg-zinc-200 rounded" />
//                       <div className="h-3 w-52 bg-zinc-200/80 rounded" />
//                       <div className="h-2.5 w-32 bg-zinc-100 rounded" />
//                     </div>
//                   </div>
//                   <div className="h-8 w-24 bg-zinc-200/80 rounded-full shrink-0" />
//                 </div>
//               ))}
//             </div>
//           </div>
//         ) : (
//           <div className="bg-white border border-zinc-200/80 rounded-md shadow-sm overflow-hidden">
            
//             {/* Tab Controls Bar Container */}
//             <div className="border-b border-zinc-100 bg-zinc-50/40 p-2 flex gap-1">
//               <button
//                 onClick={() => setActiveTab('employees')}
//                 className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md text-xs font-bold tracking-wider transition-all
//                   ${activeTab === 'employees'
//                     ? 'bg-white text-indigo-600 shadow-sm border border-zinc-200/60'
//                     : 'text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100/60'
//                   }`}
//               >
//                 <UserCheck className="w-4 h-4" />
//                 <span>{t('employee.sections.employees.title')}</span>
//                 <span className={`ml-1 text-[11px] font-extrabold px-2 py-0.5 rounded-full ${activeTab === 'employees' ? 'bg-indigo-50 text-indigo-700' : 'bg-zinc-200 text-zinc-500'}`}>
//                   {employees.length}
//                 </span>
//               </button>
              
//               <button
//                 onClick={() => setActiveTab('invitations')}
//                 className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md text-xs font-bold tracking-wider transition-all
//                   ${activeTab === 'invitations'
//                     ? 'bg-white text-indigo-600 shadow-sm border border-zinc-200/60'
//                     : 'text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100/60'
//                   }`}
//               >
//                 <Mail className="w-4 h-4" />
//                 <span>{t('employee.sections.invitations.title')}</span>
//                 <span className={`ml-1 text-[11px] font-extrabold px-2 py-0.5 rounded-full ${activeTab === 'invitations' ? 'bg-indigo-50 text-indigo-700' : 'bg-zinc-200 text-zinc-500'}`}>
//                   {pendingInvitations.length}
//                 </span>
//               </button>
//             </div>

//             {/* Dynamic Content Frame Viewport */}
//             <div className="p-6">
//               <div className="max-h-[64vh] overflow-y-auto pr-1 space-y-4">
                
//                 {/* EMPLOYEES TAB GRID RENDER */}
//                 {activeTab === 'employees' && (
//                   <div className="space-y-3">
//                     {employees.length === 0 ? (
//                       <div className="text-center py-16">
//                         <Users className="w-12 h-12 mx-auto mb-3 text-zinc-300" />
//                         <h4 className="text-sm font-bold text-zinc-700">{t('employee.sections.employees.empty')}</h4>
//                         <p className="text-xs text-zinc-400 max-w-xs mx-auto mt-1">{t('employee.sections.employees.emptyHint')}</p>
//                       </div>
//                     ) : (
//                       employees.map(emp => (
//                         <div
//                           key={emp.userId}
//                           className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white border border-zinc-200 rounded-md gap-4 hover:border-zinc-300 transition-all shadow-inner bg-zinc-50/20"
//                         >
//                           <div className="flex items-center gap-4 min-w-0">
//                             <div className="w-10 h-10 rounded-md bg-indigo-600 text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-sm">
//                               {emp.firstName?.[0] || ''}{emp.lastName?.[0] || ''}
//                             </div>

//                             <div className="min-w-0 space-y-0.5">
//                               <p className="text-sm font-bold text-zinc-900 truncate">
//                                 {emp.firstName} {emp.lastName}
//                               </p>
//                               <div className="flex flex-col gap-0.5 text-xs text-zinc-500">
//                                 {emp.email && (
//                                   <span className="flex items-center gap-1.5 truncate">
//                                     <Mail className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
//                                     <span className="truncate">{emp.email}</span>
//                                   </span>
//                                 )}
//                                 {emp.phone && (
//                                   <span className="flex items-center gap-1.5">
//                                     <Phone className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
//                                     <span>{emp.phone}</span>
//                                   </span>
//                                 )}
//                               </div>
//                               <div className="flex items-center gap-3 text-[11px] font-semibold mt-1">
//                                 <span className={`inline-flex items-center gap-1 ${emp.isActive ? 'text-emerald-600' : 'text-zinc-400'}`}>
//                                   <span className={`w-1.5 h-1.5 rounded-full ${emp.isActive ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-300'}`} />
//                                   {emp.isActive ? t('employee.status.active') : t('employee.status.inactive')}
//                                 </span>
//                                 <span className="text-zinc-400 inline-flex items-center gap-1">
//                                   <Calendar className="w-3 h-3" />
//                                   {t('employee.labels.joined')}: {new Date(emp.createdDate).toLocaleDateString()}
//                                 </span>
//                               </div>
//                             </div>
//                           </div>

//                           <button
//                             onClick={() => toggleStatus(emp.userId, emp.isActive, shopId)}
//                             disabled={loading}
//                             className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all disabled:opacity-40
//                               ${emp.isActive 
//                                 ? 'bg-rose-50 text-rose-700 hover:bg-rose-100/80 border-rose-200/60' 
//                                 : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100/80 border-emerald-200/60'}`}
//                           >
//                             <span>{emp.isActive ? t('employee.buttons.deactivate') : t('employee.buttons.activate')}</span>
//                             {emp.isActive ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
//                           </button>
//                         </div>
//                       ))
//                     )}
//                   </div>
//                 )}

//                 {/* INVITATIONS TAB GRID RENDER */}
//                 {activeTab === 'invitations' && (
//                   <div className="space-y-3">
//                     {pendingInvitations.length === 0 ? (
//                       <div className="text-center py-16">
//                         <Mail className="w-12 h-12 mx-auto mb-3 text-zinc-300" />
//                         <h4 className="text-sm font-bold text-zinc-700">{t('employee.sections.invitations.empty')}</h4>
//                       </div>
//                     ) : (
//                       pendingInvitations.map(inv => (
//                         <div
//                           key={inv.id}
//                           className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white border border-zinc-200 rounded-md gap-4 hover:border-zinc-300 transition-all shadow-inner bg-zinc-50/20"
//                         >
//                           <div className="flex items-start gap-3.5 min-w-0">
//                             <div className="w-9 h-9 bg-zinc-100 border border-zinc-200 text-zinc-600 rounded-md flex items-center justify-center shrink-0">
//                               {inv.email ? <Mail className="w-4 h-4" /> : <Phone className="w-4 h-4" />}
//                             </div>

//                             <div className="min-w-0 space-y-1">
//                               <p className="text-sm font-bold text-zinc-900 truncate">
//                                 {inv.email || inv.phone || '—'}
//                               </p>
//                               {inv.email && inv.phone && (
//                                 <p className="text-xs text-zinc-500 inline-flex items-center gap-1.5">
//                                   <Phone className="w-3.5 h-3.5 text-zinc-400" />
//                                   {inv.phone}
//                                 </p>
//                               )}
//                               <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-zinc-400">
//                                 <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-extrabold tracking-wide border ${
//                                   inv.status === 'PENDING' ? 'bg-amber-50 text-amber-700 border-amber-200/50' :
//                                   inv.status === 'EXPIRED' ? 'bg-rose-50 text-rose-700 border-rose-200/50' : 'bg-zinc-100 text-zinc-600 border-zinc-200'
//                                 }`}>
//                                   {inv.status}
//                                 </span>
//                                 <span className="inline-flex items-center gap-1">
//                                   <Calendar className="w-3 h-3" />
//                                   {t('employee.labels.sent')}: {new Date(inv.createdDate).toLocaleDateString()} @ {new Date(inv.createdDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
//                                 </span>
//                                 <span className="inline-flex items-center gap-1">
//                                   <Clock className="w-3 h-3" />
//                                   {t('employee.labels.expires')}: {new Date(inv.expiryDate).toLocaleDateString()}
//                                 </span>
//                               </div>
//                             </div>
//                           </div>

//                           <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
//                             <button
//                               onClick={() => resendInvite(inv.id)}
//                               className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1 px-3 py-1.5 bg-white border border-zinc-200 rounded-full text-xs font-bold text-zinc-700 hover:bg-zinc-50 transition shadow-sm hover:border-zinc-300"
//                               title={t('employee.buttons.resend')}
//                             >
//                               <RefreshCw className="w-3.5 h-3.5 text-zinc-400" />
//                               <span>{t('employee.buttons.resend')}</span>
//                             </button>
//                             <button
//                               onClick={() => deleteInvite(inv.id)}
//                               className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-md transition border border-rose-100"
//                               title={t('employee.buttons.delete')}
//                             >
//                               <Trash2 className="w-3.5 h-3.5" />
//                             </button>
//                           </div>
//                         </div>
//                       ))
//                     )}
//                   </div>
//                 )}

//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Invite Flow Overlay Modal Popup */}
//       <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t('employee.modal.title')}>
//         <form onSubmit={handleInvite} className="space-y-4">
//           <div className="flex flex-col gap-1.5">
//             <label className="text-xs font-bold tracking-wider text-zinc-400">
//               {t('employee.modal.emailLabel')} <span className="text-rose-500">*</span>
//             </label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="employee@business.com"
//               className="w-full px-4 py-2.5 border border-zinc-200 rounded-md outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 transition-all text-sm font-medium text-zinc-900"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading || !email.trim()}
//             className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-2 bg-zinc-900 disabled:bg-zinc-200 text-white font-bold text-sm rounded-full transition-all shadow-sm disabled:text-zinc-400"
//           >
//             {loading ? (
//               <>
//                 <Loader2 className="w-4 h-4 animate-spin" />
//                 <span>{t('employee.buttons.sending')}</span>
//               </>
//             ) : (
//               <>
//                 <Mail className="w-4 h-4" />
//                 <span>{t('employee.buttons.sendInvite')}</span>
//               </>
//             )}
//           </button>
//         </form>
//       </Modal>
//     </div>
//   );
// }










import { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  Users,
  Plus,
  Trash2,
  RefreshCw,
  ToggleLeft,
  ToggleRight,
  Loader2,
  UserCheck,
  Calendar,
  Clock,
  X,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { API_BASE_URL } from "../../apiConfig";
import { fetchWithAuth } from "../../auth/fetchWithAuth";

const API_BASE = `${API_BASE_URL}/api`;

const Modal = ({ isOpen, onClose, children, title }) => {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md overflow-hidden rounded-lg border border-slate-200 bg-white shadow-dropdown">
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-6 py-4">
          <h3 className="text-sm font-bold tracking-wide text-slate-900 uppercase">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded p-1.5 text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

export default function InviteEmployeePage() {
  const { t } = useTranslation();

  const [shopId, setShopId] = useState(null);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [invitations, setInvitations] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Active tab: 'employees' or 'invitations'
  const [activeTab, setActiveTab] = useState("employees");

  useEffect(() => {
    const storedShopId = localStorage.getItem("id");
    if (storedShopId) {
      setShopId(parseInt(storedShopId, 10));
    } else {
      setFetching(false);
      console.warn("Shop ID not found in localStorage");
    }
  }, []);

  const fetchData = async () => {
    if (!shopId) return;
    setFetching(true);
    try {
      const [invRes, empRes] = await Promise.all([
        fetchWithAuth(`${API_BASE}/employee/invitationList?shopId=${shopId}`, {
          credentials: "include",
        }),
        fetchWithAuth(`${API_BASE}/employee/listOfEmployee?shopId=${shopId}`, {
          credentials: "include",
        }),
      ]);
      if (!invRes.ok || !empRes.ok) throw new Error("Failed to load");
      const [invData, empData] = await Promise.all([
        invRes.json(),
        empRes.json(),
      ]);
      setInvitations(Array.isArray(invData) ? invData : []);
      setEmployees(Array.isArray(empData) ? empData : []);
    } catch (err) {
      alert(t("employee.alerts.loadFailed"));
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (shopId) fetchData();
  }, [shopId]);

  const handleInvite = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    try {
      const res = await fetchWithAuth(
        `${API_BASE}/employee/inviteEmployee?shopId=${shopId}`,
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: email.trim(),
            phone: phone.trim() || null,
          }),
        },
      );
      if (!res.ok) throw new Error(t("employee.alerts.inviteFailed"));
      setEmail("");
      setPhone("");
      setIsModalOpen(false);
      fetchData();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const resendInvite = async (inviteId) => {
    if (!confirm(t("employee.confirm.resend"))) return;
    try {
      const res = await fetchWithAuth(
        `${API_BASE}/employee/resendInvitation?inviteId=${inviteId}`,
        {
          method: "POST",
          credentials: "include",
        },
      );
      if (!res.ok) throw new Error(t("employee.alerts.resendFailed"));
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const deleteInvite = async (inviteId) => {
    if (!confirm(t("employee.confirm.delete"))) return;
    try {
      const res = await fetchWithAuth(
        `${API_BASE}/employee/deleteInvitation?inviteId=${inviteId}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );
      if (!res.ok) throw new Error(t("employee.alerts.deleteFailed"));
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const toggleStatus = async (userId, current, currentShopId) => {
    const willBeActive = !current;
    if (
      !confirm(
        t("employee.confirm.toggle", {
          action: willBeActive
            ? t("employee.status.activate")
            : t("employee.status.deactivate"),
        }),
      )
    ) {
      return;
    }

    try {
      const res = await fetchWithAuth(
        `${API_BASE}/employee/toggleEmployeeStatus?shopId=${currentShopId}&userId=${userId}&active=${willBeActive}`,
        {
          method: "PATCH",
          credentials: "include",
        },
      );

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || t("employee.alerts.toggleFailed"));
      }

      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const pendingInvitations = invitations.filter((inv) => inv.status !== "SUCCESS");

  return (
    <div className="min-h-screen bg-slate-50/70 py-2 text-slate-900 antialiased">
      <div className="mx-auto max-w-7xl px-2 sm:px-4">
        {/* Header Row */}
        <div className="mb-8 flex flex-col justify-between gap-6 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-center">
          <div>
            <div className="mb-0.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-700">
              <span>
                {t("employee.page.eyebrow", {
                  defaultValue: "Staffing Directory Control",
                })}
              </span>
            </div>
            <h1 className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-slate-900">
              {t("employee.page.title")}
            </h1>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              {t("employee.page.subtitle")}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-card transition-all hover:bg-indigo-700 active:scale-[0.99]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{t("employee.buttons.invite")}</span>
          </button>
        </div>

        {fetching ? (
          <div
            className="animate-pulse overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-card"
            aria-busy="true"
          >
            {/* Skeleton Tab Bar */}
            <div className="flex gap-2 border-b border-slate-100 bg-slate-50/60 p-2.5">
              <div className="h-10 w-40 rounded-lg bg-indigo-100/80" />
              <div className="h-10 w-40 rounded-lg bg-slate-200/70" />
            </div>

            {/* Skeleton List Rows */}
            <div className="space-y-3 p-6">
              {[1, 2, 3].map((row) => (
                <div
                  key={row}
                  className="flex flex-col justify-between gap-4 rounded-lg border border-slate-200/80 bg-slate-50/40 p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    <div className="h-10 w-10 shrink-0 rounded-lg bg-indigo-100" />
                    <div className="max-w-md flex-1 space-y-2">
                      <div className="h-4 w-40 rounded bg-slate-200" />
                      <div className="h-3 w-52 rounded bg-slate-200/80" />
                      <div className="h-2.5 w-32 rounded bg-slate-100" />
                    </div>
                  </div>
                  <div className="h-8 w-24 shrink-0 rounded-full bg-slate-200/80" />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-card">
            {/* Tab Controls Bar */}
            <div className="flex gap-1.5 border-b border-slate-100 bg-slate-50/60 p-2">
              <button
                type="button"
                onClick={() => setActiveTab("employees")}
                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md px-5 py-2.5 text-xs font-bold tracking-wider transition-all sm:flex-initial ${
                  activeTab === "employees"
                    ? "border border-slate-200/80 bg-white text-indigo-700 shadow-card"
                    : "text-slate-500 hover:bg-slate-100/80 hover:text-slate-800"
                }`}
              >
                <UserCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t("employee.sections.employees.title")}</span>
                <span
                  className={`ml-1 rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                    activeTab === "employees"
                      ? "bg-indigo-50 text-indigo-700"
                      : "bg-slate-200/80 text-slate-600"
                  }`}
                >
                  {employees.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("invitations")}
                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md px-5 py-2.5 text-xs font-bold tracking-wider transition-all sm:flex-initial ${
                  activeTab === "invitations"
                    ? "border border-slate-200/80 bg-white text-indigo-700 shadow-card"
                    : "text-slate-500 hover:bg-slate-100/80 hover:text-slate-800"
                }`}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t("employee.sections.invitations.title")}</span>
                <span
                  className={`ml-1 rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                    activeTab === "invitations"
                      ? "bg-indigo-50 text-indigo-700"
                      : "bg-slate-200/80 text-slate-600"
                  }`}
                >
                  {pendingInvitations.length}
                </span>
              </button>
            </div>

            {/* Dynamic Tab Content */}
            <div className="p-6">
              <div className="max-h-[64vh] space-y-4 overflow-y-auto pr-1">
                {activeTab === "employees" && (
                  <div className="space-y-3">
                    {employees.length === 0 ? (
                      <div className="py-16 text-center">
                        <Users
                          className="mx-auto mb-3 h-12 w-12 text-slate-300"
                          aria-hidden="true"
                        />
                        <h4 className="text-sm font-bold text-slate-800">
                          {t("employee.sections.employees.empty")}
                        </h4>
                        <p className="mx-auto mt-1 max-w-xs text-xs text-slate-500">
                          {t("employee.sections.employees.emptyHint")}
                        </p>
                      </div>
                    ) : (
                      employees.map((emp) => (
                        <div
                          key={emp.userId}
                          className="flex flex-col justify-between gap-4 rounded-md border border-slate-200/90 bg-slate-50/30 p-4 transition-all hover:border-slate-300 hover:bg-white sm:flex-row sm:items-center"
                        >
                          <div className="flex min-w-0 items-center gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-indigo-600 text-sm font-bold text-white shadow-card">
                              {emp.firstName?.[0] || ""}
                              {emp.lastName?.[0] || ""}
                            </div>

                            <div className="min-w-0 space-y-0.5">
                              <p className="truncate text-sm font-bold text-slate-900">
                                {emp.firstName} {emp.lastName}
                              </p>
                              <div className="flex flex-col gap-0.5 text-xs text-slate-500">
                                {emp.email && (
                                  <span className="flex items-center gap-1.5 truncate">
                                    <Mail
                                      className="h-3.5 w-3.5 shrink-0 text-slate-400"
                                      aria-hidden="true"
                                    />
                                    <span className="truncate">{emp.email}</span>
                                  </span>
                                )}
                                {emp.phone && (
                                  <span className="flex items-center gap-1.5">
                                    <Phone
                                      className="h-3.5 w-3.5 shrink-0 text-slate-400"
                                      aria-hidden="true"
                                    />
                                    <span>{emp.phone}</span>
                                  </span>
                                )}
                              </div>
                              <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] font-semibold">
                                <span
                                  className={`inline-flex items-center gap-1 ${
                                    emp.isActive
                                      ? "text-emerald-700"
                                      : "text-slate-400"
                                  }`}
                                >
                                  <span
                                    className={`h-1.5 w-1.5 rounded-full ${
                                      emp.isActive
                                        ? "bg-emerald-600"
                                        : "bg-slate-300"
                                    }`}
                                  />
                                  {emp.isActive
                                    ? t("employee.status.active")
                                    : t("employee.status.inactive")}
                                </span>
                                <span className="inline-flex items-center gap-1 text-slate-400">
                                  <Calendar
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />
                                  {t("employee.labels.joined")}:{" "}
                                  {new Date(emp.createdDate).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              toggleStatus(emp.userId, emp.isActive, shopId)
                            }
                            disabled={loading}
                            className={`inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto ${
                              emp.isActive
                                ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                                : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            }`}
                          >
                            <span>
                              {emp.isActive
                                ? t("employee.buttons.deactivate")
                                : t("employee.buttons.activate")}
                            </span>
                            {emp.isActive ? (
                              <ToggleRight
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                            ) : (
                              <ToggleLeft
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeTab === "invitations" && (
                  <div className="space-y-3">
                    {pendingInvitations.length === 0 ? (
                      <div className="py-16 text-center">
                        <Mail
                          className="mx-auto mb-3 h-12 w-12 text-slate-300"
                          aria-hidden="true"
                        />
                        <h4 className="text-sm font-bold text-slate-800">
                          {t("employee.sections.invitations.empty")}
                        </h4>
                      </div>
                    ) : (
                      pendingInvitations.map((inv) => (
                        <div
                          key={inv.id}
                          className="flex flex-col justify-between gap-4 rounded-md border border-slate-200/90 bg-slate-50/30 p-4 transition-all hover:border-slate-300 hover:bg-white sm:flex-row sm:items-center"
                        >
                          <div className="flex min-w-0 items-start gap-3.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-slate-200 bg-slate-100 text-slate-600">
                              {inv.email ? (
                                <Mail className="h-4 w-4" aria-hidden="true" />
                              ) : (
                                <Phone className="h-4 w-4" aria-hidden="true" />
                              )}
                            </div>

                            <div className="min-w-0 space-y-1">
                              <p className="truncate text-sm font-bold text-slate-900">
                                {inv.email || inv.phone || "—"}
                              </p>
                              {inv.email && inv.phone && (
                                <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                                  <Phone
                                    className="h-3.5 w-3.5 text-slate-400"
                                    aria-hidden="true"
                                  />
                                  <span>{inv.phone}</span>
                                </p>
                              )}
                              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-slate-400">
                                <span
                                  className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-extrabold tracking-wide ${
                                    inv.status === "PENDING"
                                      ? "border-amber-200 bg-amber-50 text-amber-700"
                                      : inv.status === "EXPIRED"
                                        ? "border-rose-200 bg-rose-50 text-rose-700"
                                        : "border-slate-200 bg-slate-100 text-slate-600"
                                  }`}
                                >
                                  {inv.status}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <Calendar
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />
                                  {t("employee.labels.sent")}:{" "}
                                  {new Date(inv.createdDate).toLocaleDateString()}{" "}
                                  @{" "}
                                  {new Date(inv.createdDate).toLocaleTimeString(
                                    [],
                                    { hour: "2-digit", minute: "2-digit" },
                                  )}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3 w-3" aria-hidden="true" />
                                  {t("employee.labels.expires")}:{" "}
                                  {new Date(inv.expiryDate).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex w-full items-center justify-end gap-2 sm:w-auto">
                            <button
                              type="button"
                              onClick={() => resendInvite(inv.id)}
                              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-card transition hover:border-slate-300 hover:bg-slate-50 sm:flex-initial"
                              title={t("employee.buttons.resend")}
                            >
                              <RefreshCw
                                className="h-3.5 w-3.5 text-slate-500"
                                aria-hidden="true"
                              />
                              <span>{t("employee.buttons.resend")}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteInvite(inv.id)}
                              className="cursor-pointer rounded border border-rose-200 bg-rose-50 p-1.5 text-rose-700 transition hover:bg-rose-100"
                              title={t("employee.buttons.delete")}
                              aria-label={t("employee.buttons.delete")}
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Invite Employee Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={t("employee.modal.title")}
      >
        <form onSubmit={handleInvite} className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="invite-employee-email"
              className="text-xs font-bold tracking-wider text-slate-500 uppercase"
            >
              {t("employee.modal.emailLabel")}{" "}
              <span className="text-rose-600">*</span>
            </label>
            <input
              id="invite-employee-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="employee@business.com"
              className="w-full rounded-md border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-900 outline-none transition-all focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/15"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading || !email.trim()}
            className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-card transition-all hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{t("employee.buttons.sending")}</span>
              </>
            ) : (
              <>
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t("employee.buttons.sendInvite")}</span>
              </>
            )}
          </button>
        </form>
      </Modal>
    </div>
  );
}