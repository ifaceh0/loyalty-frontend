// import React, { useState, useEffect } from "react";
// import { FiEdit3, FiSave, FiX, FiUser, FiMail, FiPhone, FiCheckCircle, FiInfo } from "react-icons/fi";
// import { motion, AnimatePresence } from "framer-motion";
// import { Loader2 } from 'lucide-react';
// import { useTranslation } from "react-i18next";
// import { API_BASE_URL } from '../../apiConfig';
// import { fetchWithAuth } from "../../auth/fetchWithAuth";

// const ProfileInputField = ({ label, name, value, onChange, disabled, type = 'text' }) => (
//   <div className="space-y-1.5">
//     <label htmlFor={name} className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
//       {label}
//     </label>
//     <input
//       type={type}
//       id={name}
//       name={name}
//       value={value}
//       onChange={onChange}
//       className={`w-full transition-all duration-200 text-sm rounded-lg py-2.5 px-4 outline-none border ${
//         disabled
//           ? 'bg-slate-50 border-slate-100 text-slate-600 cursor-not-allowed select-none'
//           : 'bg-white border-slate-200 text-slate-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 shadow-sm'
//       }`}
//       placeholder={label}
//       disabled={disabled}
//       required
//     />
//   </div>
// );

// const PhoneInputField = ({ label, name, value, onChange, disabled }) => {
//   const { t } = useTranslation();
//   const [error, setError] = useState("");

//   const validatePhone = (val) => {
//     const digitsOnly = val.replace(/\D/g, "");
//     if (val && !/^\d{0,10}$/.test(val)) {
//       setError(t('profile.phone.onlyDigits'));
//     } else if (digitsOnly.length > 0 && digitsOnly.length !== 10) {
//       setError(t('profile.phone.mustBe10'));
//     } else {
//       setError("");
//     }
//     return digitsOnly;
//   };

//   const handleChange = (e) => {
//     let inputValue = e.target.value;
//     if (!/^\d*$/.test(inputValue)) return;
//     if (inputValue.length > 10) inputValue = inputValue.slice(0, 10);
//     const formatted = validatePhone(inputValue);
//     onChange({ target: { name, value: formatted } });
//   };

//   return (
//     <div className="space-y-1.5">
//       <label htmlFor={name} className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
//         {label}
//       </label>
//       <input
//         type="text"
//         id={name}
//         name={name}
//         value={value || ""}
//         onChange={handleChange}
//         disabled={disabled}
//         placeholder={t('profile.phone.placeholder')}
//         maxLength={10}
//         inputMode="numeric"
//         className={`w-full transition-all duration-200 text-sm rounded-lg py-2.5 px-4 outline-none border ${
//           disabled
//             ? 'bg-slate-50 border-slate-100 text-slate-600 cursor-not-allowed'
//             : error
//               ? 'border-red-300 bg-red-50/30 text-slate-900 focus:border-red-500 focus:ring-4 focus:ring-red-500/10'
//               : 'bg-white border-slate-200 text-slate-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 shadow-sm'
//         }`}
//       />
//       <AnimatePresence>
//         {error && (
//           <motion.p 
//             initial={{ opacity: 0, y: -5 }} 
//             animate={{ opacity: 1, y: 0 }} 
//             className="text-[11px] font-medium text-red-500 mt-1"
//           >
//             {error}
//           </motion.p>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// const UserProfile = () => {
//   const { t } = useTranslation();

//   const [userData, setUserData] = useState({
//     userId: null,
//     firstName: '',
//     lastName: '',
//     phone: '',
//     email: '',
//   });
//   const [initialData, setInitialData] = useState({});
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);
//   const [successMessage, setSuccessMessage] = useState(null);

//   useEffect(() => {
//     if (successMessage) {
//       const timer = setTimeout(() => setSuccessMessage(null), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [successMessage]);

//   useEffect(() => {
//     const userId = localStorage.getItem('id');
//     if (userId) {
//       fetchUserDetails(userId);
//     } else {
//       setError(t('profile.errors.noUserId'));
//     }
//   }, [t]);

//   const fetchUserDetails = async (userId) => {
//     setIsLoading(true);
//     try {
//       const response = await fetchWithAuth(
//         `${API_BASE_URL}/api/user/get-profile?userId=${userId}`, {
//           credentials: "include",
//           method: 'GET', 
//           headers: { 'Content-Type': 'application/json' } 
//         });

//       if (response.ok) {
//         const user = await response.json();
//         const data = {
//           userId: user.userId || null,
//           firstName: user.firstName || '',
//           lastName: user.lastName || '',
//           phone: user.phone || '',
//           email: user.email || '',
//         };
//         setUserData(data);
//         setInitialData(data);
//       } else {
//         const errorData = await response.json();
//         setError(errorData.message || t('profile.errors.fetchFailed'));
//       }
//     } catch (error) {
//       setError(t('profile.errors.networkError'));
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setUserData(prev => ({ ...prev, [name]: value }));
//   };

//   const validateForm = () => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const phoneDigits = (userData.phone || "").replace(/\D/g, "");
//     if (!userData.firstName.trim()) return t('profile.validation.firstName');
//     if (!userData.lastName.trim()) return t('profile.validation.lastName');
//     if (userData.phone && phoneDigits.length !== 10) return t('profile.validation.phone10');
//     if (!emailRegex.test(userData.email)) return t('profile.validation.email');
//     return null;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError(null);

//     const validationError = validateForm();
//     if (validationError) {
//       setError(validationError);
//       setIsLoading(false);
//       return;
//     }

//     try {
//       const userId = parseInt(localStorage.getItem('id'), 10);
//       const payload = {
//         userId,
//         firstName: userData.firstName.trim(),
//         lastName: userData.lastName.trim(),
//         phone: userData.phone.trim(),
//         email: userData.email.trim(),
//       };

//       const response = await fetchWithAuth(
//         `${API_BASE_URL}/api/user/update-profile`,
//         {
//           credentials: "include",
//           method: 'PUT',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify(payload),
//         }
//       );

//       if (response.ok) {
//         setSuccessMessage(t('profile.success.updated'));
//         setIsEditing(false);
//         setInitialData(userData);
//       } else {
//         const errorData = await response.json();
//         setError(errorData.message || t('profile.errors.updateFailed'));
//       }
//     } catch (err) {
//       setError(t('profile.errors.submitError') + err.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleEditToggle = () => {
//     if (isEditing) setUserData(initialData);
//     setIsEditing(!isEditing);
//     setError(null);
//   };

//   if (isLoading && !userData.userId) {
//     return (
//       <div className="flex items-center justify-center min-h-[60vh]">
//         <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-50/50 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-3xl mx-auto space-y-8">
        
//         {/* Page Header */}
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-6">
//           <div>
//             <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
//               {t('profile.section.title')}
//             </h1>
//             <p className="text-sm text-slate-500 mt-1">
//               {t('profile.header.subtitle')}
//             </p>
//           </div>
//           <button
//             onClick={handleEditToggle}
//             className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
//               isEditing 
//                 ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' 
//                 : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-200'
//             }`}
//           >
//             {isEditing ? <><FiX /> {t('profile.buttons.cancel')}</> : <><FiEdit3 /> {t('profile.buttons.edit')}</>}
//           </button>
//         </div>

//         {/* Feedback Messages */}
//         <AnimatePresence mode="wait">
//           {successMessage && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: 'auto' }}
//               exit={{ opacity: 0, height: 0 }}
//               className="bg-emerald-50 border border-emerald-100 text-emerald-700 p-3 rounded-xl flex items-center gap-3 text-sm font-medium"
//             >
//               <FiCheckCircle className="shrink-0" /> {successMessage}
//             </motion.div>
//           )}
//           {error && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: 'auto' }}
//               exit={{ opacity: 0, height: 0 }}
//               className="bg-red-50 border border-red-100 text-red-700 p-3 rounded-xl flex items-start gap-3 text-sm"
//             >
//               <FiInfo className="mt-0.5 shrink-0" />
//               <div>
//                 <p className="font-bold">{t('profile.errors.title')}</p>
//                 <p className="opacity-90">{error}</p>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* Profile Card */}
//         <motion.div
//           layout
//           className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
//         >
//           <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-8">
//             {/* Form Grid */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//               <ProfileInputField
//                 label={t('profile.fields.firstName')}
//                 name="firstName"
//                 value={userData.firstName}
//                 onChange={handleChange}
//                 disabled={!isEditing}
//               />
//               <ProfileInputField
//                 label={t('profile.fields.lastName')}
//                 name="lastName"
//                 value={userData.lastName}
//                 onChange={handleChange}
//                 disabled={!isEditing}
//               />
//               <div className="sm:col-span-2">
//                  <ProfileInputField
//                   label={t('profile.fields.email')}
//                   name="email"
//                   value={userData.email}
//                   onChange={handleChange}
//                   disabled={!isEditing}
//                   type="email"
//                 />
//               </div>
//               <div className="sm:col-span-2">
//                 <PhoneInputField
//                   label={t('profile.fields.phone')}
//                   name="phone"
//                   value={userData.phone}
//                   onChange={handleChange}
//                   disabled={!isEditing}
//                 />
//               </div>
//             </div>

//             {/* Form Footer Action */}
//             <AnimatePresence>
//               {isEditing && (
//                 <motion.div
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: 10 }}
//                   className="pt-6 border-t border-slate-100 flex justify-end"
//                 >
//                   <button
//                     type="submit"
//                     disabled={isLoading}
//                     className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-full text-sm font-bold hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-lg shadow-indigo-100"
//                   >
//                     {isLoading ? (
//                       <Loader2 className="w-4 h-4 animate-spin" />
//                     ) : (
//                       <FiSave className="w-4 h-4" />
//                     )}
//                     {isLoading ? t('profile.buttons.saving') : t('profile.buttons.save')}
//                   </button>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </form>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default UserProfile;








import React, { useState, useEffect } from "react";
import {
  FiEdit3,
  FiSave,
  FiX,
  FiCheckCircle,
  FiInfo,
} from "react-icons/fi";
import { Mail, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { API_BASE_URL } from "../../apiConfig";
import { fetchWithAuth } from "../../auth/fetchWithAuth";

const ProfileInputField = ({
  label,
  name,
  value,
  onChange,
  disabled,
  type = "text",
}) => (
  <div className="space-y-1.5">
    <label
      htmlFor={name}
      className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
    >
      {label}
    </label>
    <input
      type={type}
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      className={`w-full rounded-md border px-4 py-2.5 text-sm outline-none transition-all duration-200 ${
        disabled
          ? "cursor-not-allowed select-none border-slate-200/70 bg-slate-50 text-slate-600"
          : "border-slate-200 bg-white text-slate-900 shadow-card focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15"
      }`}
      placeholder={label}
      disabled={disabled}
      required
    />
  </div>
);

const PhoneInputField = ({ label, name, value, onChange, disabled }) => {
  const { t } = useTranslation();
  const [error, setError] = useState("");

  const validatePhone = (val) => {
    const digitsOnly = val.replace(/\D/g, "");
    if (val && !/^\d{0,10}$/.test(val)) {
      setError(t("profile.phone.onlyDigits"));
    } else if (digitsOnly.length > 0 && digitsOnly.length !== 10) {
      setError(t("profile.phone.mustBe10"));
    } else {
      setError("");
    }
    return digitsOnly;
  };

  const handleChange = (e) => {
    const inputValue = e.target.value;
    if (!/^\d*$/.test(inputValue)) return;
    const sliced = inputValue.length > 10 ? inputValue.slice(0, 10) : inputValue;
    const formatted = validatePhone(sliced);
    onChange({ target: { name, value: formatted } });
  };

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={name}
        className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
      >
        {label}
      </label>
      <input
        type="text"
        id={name}
        name={name}
        value={value || ""}
        onChange={handleChange}
        disabled={disabled}
        placeholder={t("profile.phone.placeholder")}
        maxLength={10}
        inputMode="numeric"
        className={`w-full rounded-md border px-4 py-2.5 text-sm outline-none transition-all duration-200 ${
          disabled
            ? "cursor-not-allowed border-slate-200/70 bg-slate-50 text-slate-600"
            : error
              ? "border-red-300 bg-red-50/40 text-slate-900 focus:border-red-500 focus:ring-4 focus:ring-red-500/15"
              : "border-slate-200 bg-white text-slate-900 shadow-card focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15"
        }`}
      />
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-1 text-xs font-medium text-red-600"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProfileSkeleton = () => (
  <div className="w-full max-w-3xl space-y-6" aria-busy="true">
    <div className="flex items-center justify-between border-b border-slate-200 pb-5">
      <div className="space-y-2">
        <div className="h-6 w-40 animate-pulse rounded-md bg-slate-200" />
        <div className="h-4 w-64 animate-pulse rounded bg-slate-100" />
      </div>
      <div className="h-9 w-24 animate-pulse rounded-full bg-slate-200" />
    </div>
    <div className="rounded-lg border border-slate-200/90 bg-white p-6 shadow-card sm:p-8">
      <div className="mb-6 flex items-center gap-4 border-b border-slate-100 pb-6">
        <div className="h-12 w-12 animate-pulse rounded-full bg-blue-100" />
        <div className="space-y-2">
          <div className="h-4 w-36 animate-pulse rounded bg-slate-200" />
          <div className="h-3 w-48 animate-pulse rounded bg-slate-100" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className={`space-y-2 ${idx >= 2 ? "sm:col-span-2" : ""}`}
          >
            <div className="h-3 w-24 animate-pulse rounded bg-slate-100" />
            <div className="h-10 w-full animate-pulse rounded-lg bg-slate-100" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const UserProfile = () => {
  const { t } = useTranslation();

  const [userData, setUserData] = useState({
    userId: null,
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
  });
  const [initialData, setInitialData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(null), 3000);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [successMessage]);

  useEffect(() => {
    const userId = localStorage.getItem("id");
    if (userId) {
      fetchUserDetails(userId);
    } else {
      setError(t("profile.errors.noUserId"));
    }
  }, [t]);

  const fetchUserDetails = async (userId) => {
    setIsLoading(true);
    try {
      const response = await fetchWithAuth(
        `${API_BASE_URL}/api/user/get-profile?userId=${userId}`,
        {
          credentials: "include",
          method: "GET",
          headers: { "Content-Type": "application/json" },
        },
      );

      if (response.ok) {
        const user = await response.json();
        const data = {
          userId: user.userId || null,
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          phone: user.phone || "",
          email: user.email || "",
        };
        setUserData(data);
        setInitialData(data);
      } else {
        const errorData = await response.json();
        setError(errorData.message || t("profile.errors.fetchFailed"));
      }
    } catch {
      setError(t("profile.errors.networkError"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = (userData.phone || "").replace(/\D/g, "");
    if (!userData.firstName.trim()) return t("profile.validation.firstName");
    if (!userData.lastName.trim()) return t("profile.validation.lastName");
    if (userData.phone && phoneDigits.length !== 10)
      return t("profile.validation.phone10");
    if (!emailRegex.test(userData.email)) return t("profile.validation.email");
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setIsLoading(false);
      return;
    }

    try {
      const userId = parseInt(localStorage.getItem("id"), 10);
      const payload = {
        userId,
        firstName: userData.firstName.trim(),
        lastName: userData.lastName.trim(),
        phone: userData.phone.trim(),
        email: userData.email.trim(),
      };

      const response = await fetchWithAuth(
        `${API_BASE_URL}/api/user/update-profile`,
        {
          credentials: "include",
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );

      if (response.ok) {
        setSuccessMessage(t("profile.success.updated"));
        setIsEditing(false);
        setInitialData(userData);
      } else {
        const errorData = await response.json();
        setError(errorData.message || t("profile.errors.updateFailed"));
      }
    } catch (err) {
      setError(t("profile.errors.submitError") + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditToggle = () => {
    if (isEditing) setUserData(initialData);
    setIsEditing(!isEditing);
    setError(null);
  };

  if (isLoading && !userData.userId) {
    return <ProfileSkeleton />;
  }

  const fullName =
    `${userData.firstName || ""} ${userData.lastName || ""}`.trim() ||
    t("header.accountFallback", { defaultValue: "Member Account" });
  const avatarInitial =
    userData.firstName?.trim()?.charAt(0)?.toUpperCase() ||
    userData.email?.trim()?.charAt(0)?.toUpperCase() ||
    "U";

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 text-slate-900">
      {/* Page Header */}
      <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            {t("profile.eyebrow", { defaultValue: "Member account" })}
          </p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
            {t("profile.section.title")}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {t("profile.header.subtitle")}
          </p>
        </div>
        <button
          type="button"
          onClick={handleEditToggle}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
            isEditing
              ? "border border-slate-200 bg-white text-slate-700 shadow-card hover:bg-slate-50"
              : "bg-blue-600 text-white shadow-card hover:bg-blue-700"
          }`}
        >
          {isEditing ? (
            <>
              <FiX aria-hidden="true" />
              <span>{t("profile.buttons.cancel")}</span>
            </>
          ) : (
            <>
              <FiEdit3 aria-hidden="true" />
              <span>{t("profile.buttons.edit")}</span>
            </>
          )}
        </button>
      </div>

      {/* Feedback Messages */}
      <AnimatePresence mode="wait">
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="flex items-center gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 shadow-card"
          >
            <FiCheckCircle className="shrink-0 text-emerald-600" aria-hidden="true" />
            <span>{successMessage}</span>
          </motion.div>
        )}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 shadow-card"
          >
            <FiInfo className="mt-0.5 shrink-0 text-red-600" aria-hidden="true" />
            <div>
              <p className="font-bold">{t("profile.errors.title")}</p>
              <p className="opacity-90">{error}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Card */}
      <motion.div
        layout
        className="overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-card"
      >
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 bg-slate-50/60 px-6 py-4 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-base font-bold text-white shadow-card">
              {avatarInitial}
            </div>
            <div className="min-w-0">
              <p className="truncate text-base font-bold text-slate-900">
                {fullName}
              </p>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                {userData.email && (
                  <span className="inline-flex items-center gap-1 truncate">
                    <Mail className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                    <span className="truncate">{userData.email}</span>
                  </span>
                )}
                {userData.phone && (
                  <span className="inline-flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                    <span>{userData.phone}</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <ProfileInputField
              label={t("profile.fields.firstName")}
              name="firstName"
              value={userData.firstName}
              onChange={handleChange}
              disabled={!isEditing}
            />
            <ProfileInputField
              label={t("profile.fields.lastName")}
              name="lastName"
              value={userData.lastName}
              onChange={handleChange}
              disabled={!isEditing}
            />
            <div className="sm:col-span-2">
              <ProfileInputField
                label={t("profile.fields.email")}
                name="email"
                value={userData.email}
                onChange={handleChange}
                disabled={!isEditing}
                type="email"
              />
            </div>
            <div className="sm:col-span-2">
              <PhoneInputField
                label={t("profile.fields.phone")}
                name="phone"
                value={userData.phone}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
          </div>

          <AnimatePresence>
            {isEditing && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="flex justify-end border-t border-slate-100 pt-5"
              >
                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-blue-600 px-6 py-2.5 text-xs font-bold text-white shadow-card transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <FiSave className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {isLoading
                      ? t("profile.buttons.saving")
                      : t("profile.buttons.save")}
                  </span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </motion.div>
    </div>
  );
};

export default UserProfile;