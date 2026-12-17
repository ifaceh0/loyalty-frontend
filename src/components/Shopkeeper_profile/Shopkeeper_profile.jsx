// import Select from "react-select";
// import React, { useEffect, useState } from "react";
// import { 
//     FiTrash2, 
//     FiEdit3, 
//     FiSave, 
//     FiX, 
//     FiUploadCloud, 
//     FiLoader, 
//     FiAlertCircle,
//     FiUser,
//     FiBriefcase,
//     FiMapPin,
//     FiGlobe
// } from "react-icons/fi";
// import { useTranslation } from "react-i18next";
// import { API_BASE_URL } from '../../apiConfig';
// import { fetchWithAuth } from "../../auth/fetchWithAuth";

// // Modern input styling matching premium dashboard guidelines
// const inputStyle = (isEditing, hasError = false) => 
//   `w-full px-4 py-2.5 border rounded-md outline-none transition-all duration-200 text-sm font-medium ${
//     hasError 
//       ? "border-rose-400 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/5 bg-white text-zinc-900"
//       : isEditing 
//         ? "border-zinc-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/5 bg-white text-zinc-900 shadow-sm" 
//         : "border-zinc-200/60 bg-zinc-50/80 text-zinc-500 cursor-default"
//   }`;

// // Premium Custom React-Select Styling Object
// const customSelectStyles = (isEditing) => ({
//   control: (base, state) => ({
//     ...base,
//     padding: '2px 4px',
//     borderRadius: '6px',
//     borderWidth: '1px',
//     borderColor: state.isFocused ? '#4f46e5' : '#e4e4e7',
//     backgroundColor: isEditing ? '#ffffff' : '#f4f4f5',
//     boxShadow: state.isFocused ? '0 0 0 4px rgba(79, 70, 229, 0.05)' : 'none',
//     opacity: isEditing ? 1 : 0.8,
//     cursor: isEditing ? 'pointer' : 'default',
//     transition: 'all 0.2s ease',
//     fontSize: '0.875rem',
//     fontWeight: '500',
//   }),
//   singleValue: (base) => ({
//     ...base,
//     color: isEditing ? '#18181b' : '#71717a',
//   }),
// });

// const SectionWrapper = ({ title, children, icon, className = "" }) => (
//   <div className={`bg-white p-6 sm:p-8 rounded-md border border-zinc-200/80 shadow-sm ${className}`}>
//     <div className="flex items-center gap-2.5 border-b border-zinc-100 pb-4 mb-6">
//       <div className="w-9 h-9 bg-zinc-100 rounded-md flex items-center justify-center text-zinc-700 border border-zinc-100">
//         {icon}
//       </div>
//       <h3 className="text-base font-bold text-zinc-800 tracking-tight">
//         {title}
//       </h3>
//     </div>
//     <div className="space-y-5">
//       {children}
//     </div>
//   </div>
// );

// const InputField = ({ label, name, value, onChange, type = "text", disabled = false, required = false, pattern }) => (
//   <div className="flex flex-col gap-1.5">
//     <label className="text-xs font-bold tracking-wider text-zinc-400">
//       {label}{required && <span className="text-rose-500"> *</span>}
//     </label>
//     <input
//       type={type}
//       name={name}
//       value={value || ""}
//       onChange={onChange}
//       disabled={disabled}
//       required={required}
//       pattern={pattern}
//       placeholder={label}
//       className={inputStyle(!disabled)}
//     />
//   </div>
// );

// const PhoneInputField = ({ label, name, value, onChange, disabled = false, required = false }) => {
//   const { t } = useTranslation();
//   const [error, setError] = useState("");

//   const validatePhone = (val) => {
//     const digitsOnly = val.replace(/\D/g, "");
//     if (val && !/^\d{0,10}$/.test(val)) {
//       setError(t("shopProfile.phone.onlyDigits"));
//     } else if (digitsOnly.length > 0 && digitsOnly.length !== 10) {
//       setError(t("shopProfile.phone.mustBe10"));
//     } else {
//       setError("");
//     }
//     return digitsOnly;
//   };

//   const handleInputChange = (e) => {
//     let inputValue = e.target.value;
//     if (!/^\d*$/.test(inputValue)) return;
//     if (inputValue.length > 10) inputValue = inputValue.slice(0, 10);
//     const formatted = validatePhone(inputValue);
//     onChange({ target: { name, value: formatted } });
//   };

//   return (
//     <div className="flex flex-col gap-1.5">
//       <label className="text-xs font-bold tracking-wider text-zinc-400">
//         {label}{required && <span className="text-rose-500"> *</span>}
//       </label>
//       <input
//         type="text"
//         inputMode="numeric"
//         name={name}
//         value={value || ""}
//         onChange={handleInputChange}
//         disabled={disabled}
//         required={required}
//         placeholder={t("shopProfile.phone.placeholder")}
//         maxLength={10}
//         className={inputStyle(!disabled, !!error)}
//       />
//       {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
//       {value && value.length === 10 && !error && (
//         <p className="text-xs font-medium text-emerald-600">{t("shopProfile.phone.valid")}</p>
//       )}
//     </div>
//   );
// };

// const ShopkeeperProfile = () => {
//   const { t } = useTranslation();

//   const [formData, setFormData] = useState({
//     shopId: "",
//     shopName: "",
//     email: "",
//     phone: "",
//     companyName: "",
//     companyAddress: "",
//     companyEmail: "",
//     companyPhone: "",
//     city: "",
//     country: "",
//     state: "",
//     zipcode: "",
//     logoImage: null, 
//   });

//   const [originalData, setOriginalData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [isEditing, setIsEditing] = useState(false);
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [isUploading, setIsUploading] = useState(false);
//   const [isRemoving, setIsRemoving] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const [countries, setCountries] = useState([]);
//   const [states, setStates] = useState([]);
//   const [cities, setCities] = useState([]);
//   const [zipcodes, setZipcodes] = useState([]);

//   useEffect(() => {
//     fetch(`${API_BASE_URL}/api/location/countries`)
//       .then(res => res.json())
//       .then(data => {
//         const formatted = data.map(country => ({
//           value: country,
//           label: country
//         }));
//         setCountries(formatted);
//       });
//   }, []);

//   const loadStates = async (country) => {
//     const response = await fetch(`${API_BASE_URL}/api/location/states?country=${country}`);
//     const data = await response.json();
//     const formatted = data.map(state => ({ value: state, label: state }));
//     setStates(formatted);
//   };

//   const loadCities = async (country, state) => {
//     const response = await fetch(`${API_BASE_URL}/api/location/cities?country=${country}&state=${state}`);
//     const data = await response.json();
//     const formatted = data.map(city => ({ value: city, label: city }));
//     setCities(formatted);
//   };

//   const loadZipcodes = async (country, state, city) => {
//     const response = await fetch(`${API_BASE_URL}/api/location/zipcodes?country=${country}&state=${state}&city=${city}`);
//     const data = await response.json();
//     const formatted = data.map(zip => ({ value: zip, label: zip }));
//     setZipcodes(formatted);
//   };

//   const fetchProfile = async () => {
//     const storedId = localStorage.getItem("id");
//     if (!storedId) {
//       alert(t("shopProfile.alerts.noId"));
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/shop/get-profile?shopId=${storedId}`, {
//         credentials: "include"
//       });
//       if (!res.ok) throw new Error("Failed to fetch profile");
      
//       const data = await res.json();
//       const dataWithDefaults = { ...data, companyEmail: data.companyEmail || data.email };

//       setFormData(dataWithDefaults);
//       if (data.country) await loadStates(data.country);
//       if (data.country && data.state) await loadCities(data.country, data.state);
//       if (data.country && data.state && data.city) await loadZipcodes(data.country, data.state, data.city);
//       setOriginalData(dataWithDefaults);
//     } catch (err) {
//       console.error("Error loading profile", err);
//       alert(t("shopProfile.alerts.loadFailed"));
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   const handleChange = (e) => {
//     if (!isEditing) return;
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleFileChange = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       setSelectedFile(e.target.files[0]);
//     }
//   };

//   const uploadImage = async () => {
//     const storedId = localStorage.getItem("id");
//     if (!storedId || !selectedFile) return;

//     setIsUploading(true);
//     const formDataUpload = new FormData();
//     formDataUpload.append("shopId", storedId);
//     formDataUpload.append("file", selectedFile);

//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/shop/upload-image`, {
//         credentials: "include",
//         method: "POST",
//         body: formDataUpload,
//       });
//       const data = await res.json();

//       if (res.ok && data.status === "success") {
//         alert(t("shopProfile.alerts.logoSuccess"));
//         fetchProfile(); 
//         setSelectedFile(null);
//       } else {
//         alert(t("shopProfile.alerts.logoFailed") + (data.message || ""));
//       }
//     } catch (err) {
//       console.error("Upload error", err);
//       alert(t("shopProfile.alerts.uploadError"));
//     } finally {
//       setIsUploading(false);
//     }
//   };

//   const removeImage = async () => {
//     const storedId = localStorage.getItem("id");
//     if (!storedId || !window.confirm(t("shopProfile.confirm.removeLogo"))) return;

//     setIsRemoving(true);
//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/shop/remove-image?shopId=${storedId}`, {
//         credentials: "include",
//         method: "DELETE",
//       });
//       const data = await res.json();

//       if (res.ok && data.status === "success") {
//         alert(t("shopProfile.alerts.logoRemoved"));
//         fetchProfile(); 
//       } else {
//         alert(t("shopProfile.alerts.removeFailed") + (data.message || ""));
//       }
//     } catch (err) {
//       console.error("Remove error", err);
//       alert(t("shopProfile.alerts.removeError"));
//     } finally {
//       setIsRemoving(false);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const phoneDigits = (formData.phone || "").replace(/\D/g, "");
//     if (formData.phone && phoneDigits.length !== 10) {
//       alert(t("shopProfile.validation.personalPhone"));
//       return;
//     }

//     const companyPhoneDigits = (formData.companyPhone || "").replace(/\D/g, "");
//     if (formData.companyPhone && companyPhoneDigits.length > 0 && companyPhoneDigits.length !== 10) {
//       alert(t("shopProfile.validation.companyPhone"));
//       return;
//     }

//     setIsSubmitting(true);
//     const { logoImage, ...submitData } = formData;
    
//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/shop/update-profile`, {
//         credentials: "include",
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(submitData),
//       });

//       if (res.ok) {
//         alert(t("shopProfile.alerts.profileSuccess"));
//         setOriginalData(formData);
//         setIsEditing(false);
//       } else {
//         alert(t("shopProfile.alerts.profileFailed"));
//       }
//     } catch (err) {
//       console.error("Submit error", err);
//       alert(t("shopProfile.alerts.networkError"));
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleCancel = () => {
//     setFormData(originalData);
//     setIsEditing(false);
//     setSelectedFile(null); 
//   };

//   if (loading) {
//     return (
//       <div className="max-w-7xl mx-auto text-zinc-950 antialiased px-2 sm:px-0 py-6 animate-pulse">
//         {/* Skeleton Top Profile Header */}
//         <div className="flex flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-200/80">
//           <div className="space-y-2">
//             <div className="h-3 w-32 bg-zinc-200 rounded" />
//             <div className="h-7 w-52 bg-zinc-200 rounded-md" />
//           </div>
//           <div className="h-8 w-24 bg-zinc-200 rounded-full" />
//         </div>

//         <div className="space-y-6">
//           {/* Skeleton Section 1: Branding & Ownership */}
//           <div className="bg-white p-6 sm:p-8 rounded-md border border-zinc-200/80 shadow-sm">
//             <div className="flex items-center gap-2.5 border-b border-zinc-100 pb-4 mb-6">
//               <div className="w-9 h-9 bg-zinc-100 rounded-md border border-zinc-200/60" />
//               <div className="h-4 w-44 bg-zinc-200 rounded" />
//             </div>
//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
//               <div className="lg:col-span-4 bg-zinc-50 border border-zinc-200 rounded-md p-5 flex flex-col items-center justify-center space-y-3">
//                 <div className="h-3 w-24 bg-zinc-200 rounded" />
//                 <div className="w-24 h-24 sm:w-28 sm:h-28 bg-zinc-200/80 rounded-2xl" />
//               </div>
//               <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <div className="h-3 w-24 bg-zinc-200 rounded" />
//                   <div className="h-10 w-full bg-zinc-200/80 rounded-md" />
//                 </div>
//                 <div className="space-y-2">
//                   <div className="h-3 w-28 bg-zinc-200 rounded" />
//                   <div className="h-10 w-full bg-zinc-200/80 rounded-md" />
//                 </div>
//                 <div className="sm:col-span-2 space-y-2">
//                   <div className="h-3 w-20 bg-zinc-200 rounded" />
//                   <div className="h-10 w-full bg-zinc-200/80 rounded-md" />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Skeleton Section 2: Business & Location */}
//           <div className="bg-white p-6 sm:p-8 rounded-md border border-zinc-200/80 shadow-sm">
//             <div className="flex items-center gap-2.5 border-b border-zinc-100 pb-4 mb-6">
//               <div className="w-9 h-9 bg-zinc-100 rounded-md border border-zinc-200/60" />
//               <div className="h-4 w-52 bg-zinc-200 rounded" />
//             </div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//               {[1, 2, 3, 4, 5, 6, 7].map((field) => (
//                 <div key={field} className="space-y-2">
//                   <div className="h-3 w-24 bg-zinc-200 rounded" />
//                   <div className="h-10 w-full bg-zinc-200/80 rounded-md" />
//                 </div>
//               ))}
//               <div className="sm:col-span-2 space-y-2">
//                 <div className="h-3 w-28 bg-zinc-200 rounded" />
//                 <div className="h-[46px] w-full bg-zinc-200/80 rounded-md" />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-7xl mx-auto text-zinc-950 antialiased px-2 sm:px-0 py-6">
      
//       {/* Top Profile Header Component Block */}
//       <nav className="flex flex-row sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-200/80">
//         <div>
//           <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-0.5">
//             <span>Identity Governance</span>
//           </div>
//           <h2 className="text-xl md:text-2xl font-extrabold text-zinc-900 tracking-tight">
//             {t("shopProfile.header.title")}
//           </h2>
//         </div>
        
//         {/* Dynamic Contextual Top Action Controllers */}
//         <div className="flex items-center gap-3">
//           {isEditing ? (
//             <>
//               <button
//                 type="button"
//                 onClick={handleCancel}
//                 disabled={isSubmitting}
//                 className="inline-flex items-center justify-center gap-2 px-4 py-1.5 bg-white border border-zinc-200 rounded-full hover:bg-zinc-50 text-zinc-700 font-semibold text-sm transition-all shadow-sm hover:border-zinc-300 disabled:opacity-50"
//               >
//                 {/* <FiX className="w-4 h-4 text-zinc-400" /> */}
//                 <span>{t("shopProfile.buttons.cancel")}</span>
//               </button>
              
//               <button
//                 type="submit"
//                 form="profile-form"
//                 disabled={isSubmitting}
//                 className={`inline-flex items-center justify-center gap-2 px-5 py-1.5 rounded-full font-bold text-sm text-white shadow-sm transition-all ${
//                   isSubmitting ? 'bg-zinc-300 cursor-not-allowed' : 'bg-zinc-900 hover:bg-zinc-800'
//                 }`}
//               >
//                 {isSubmitting ? (
//                   <>
//                     <FiLoader className="w-4 h-4 animate-spin" />
//                     <span>{t("shopProfile.buttons.saving")}</span>
//                   </>
//                 ) : (
//                   <>
//                     {/* <FiSave className="w-4 h-4" /> */}
//                     <span>{t("shopProfile.buttons.save")}</span>
//                   </>
//                 )}
//               </button>
//             </>
//           ) : (
//             <button
//               type="button"
//               onClick={() => setIsEditing(true)}
//               className="inline-flex items-center justify-center gap-2 px-5 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-sm rounded-full transition-all shadow-sm"
//             >
//               {/* <FiEdit3 className="w-4 h-4" /> */}
//               <span>{t("shopProfile.buttons.edit")}</span>
//             </button>
//           )}
//         </div>
//       </nav>

//       {/* Main Structural Data Grid Layer */}
//       <div className="space-y-6">
//         <form onSubmit={handleSubmit} id="profile-form" className="space-y-6">
          
//           {/* Section 1: Brand Assets & Ownership Essentials */}
//           <SectionWrapper 
//             title={t("shopProfile.sections.branding")} 
//             icon={<FiUser className="w-4 h-4"/>}
//           >
//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
//               {/* Dynamic Image Avatar Sandbox container */}
//               <div className="lg:col-span-4 bg-zinc-50 border border-zinc-200 rounded-md p-5 text-center flex flex-col items-center justify-center">
//                 <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-4 block">
//                   {t("shopProfile.logo.label")}
//                 </label>
                
//                 <div className="relative group mb-4">
//                   {formData.logoImage ? (
//                     <img
//                       src={`data:image/jpeg;base64,${formData.logoImage}`}
//                       alt="Shop Logo"
//                       className="w-24 h-24 sm:w-28 sm:h-28 object-contain bg-white rounded-2xl border border-zinc-200 shadow-sm"
//                     />
//                   ) : (
//                     <div className="w-24 h-24 sm:w-28 sm:h-28 bg-zinc-200/50 rounded-2xl flex flex-col items-center justify-center text-zinc-400 border border-zinc-300 border-dashed p-3">
//                       <FiAlertCircle className="w-5 h-5 mb-1 text-zinc-300"/>
//                       <span className="text-[10px] font-semibold tracking-tight">{t("shopProfile.logo.noLogo")}</span>
//                     </div>
//                   )}
//                 </div>

//                 {isEditing && (
//                   <div className="w-full space-y-3">
//                     <input
//                       type="file"
//                       id="logo-upload-input"
//                       accept="image/jpeg,image/png"
//                       onChange={handleFileChange}
//                       className="hidden"
//                     />
//                     <label 
//                       htmlFor="logo-upload-input"
//                       className="inline-flex w-full items-center justify-center px-4 py-2 bg-white border border-zinc-200 rounded-full text-xs font-bold text-zinc-700 shadow-sm hover:bg-zinc-50 cursor-pointer transition-colors"
//                     >
//                       Choose Visual Asset File
//                     </label>
                    
//                     {selectedFile && (
//                       <div className="p-2 bg-zinc-100 rounded-lg text-left">
//                         <p className="text-[11px] font-medium text-zinc-500 truncate">Ready: {selectedFile.name}</p>
//                       </div>
//                     )}

//                     <div className="flex items-center gap-2">
//                       {selectedFile && (
//                         <button
//                           type="button"
//                           onClick={uploadImage}
//                           disabled={isUploading}
//                           className="flex-1 inline-flex items-center justify-center px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full text-xs font-bold transition disabled:opacity-50"
//                         >
//                           {isUploading ? t("shopProfile.logo.uploading") : t("shopProfile.logo.upload")}
//                         </button>
//                       )}
//                       {formData.logoImage && (
//                         <button
//                           type="button"
//                           onClick={removeImage}
//                           disabled={isRemoving}
//                           className="inline-flex items-center justify-center p-2 bg-rose-50 border border-rose-100 text-rose-600 hover:bg-rose-100 rounded-md text-xs font-bold transition disabled:opacity-50"
//                           title={t("shopProfile.logo.remove")}
//                         >
//                           <FiTrash2 className="w-3.5 h-3.5" />
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Fundamental Text Input Field Array grids */}
//               <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <InputField
//                   label={t("shopProfile.fields.shopName")}
//                   name="shopName"
//                   value={formData.shopName}
//                   onChange={handleChange}
//                   disabled={!isEditing}
//                   required
//                 />

//                 <PhoneInputField
//                   label={t("shopProfile.fields.personalPhone")}
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   disabled={!isEditing}
//                   required
//                 />

//                 <div className="sm:col-span-2">
//                   <InputField
//                     label={t("shopProfile.fields.email")}
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     disabled={!isEditing}
//                     required
//                     type="email"
//                   />
//                 </div>
//               </div>

//             </div>
//           </SectionWrapper>

//           {/* Section 2: Enterprise Legalities & Core Geolocation Details */}
//           <SectionWrapper 
//             title={t("shopProfile.sections.business")} 
//             icon={<FiBriefcase className="w-4 h-4"/>}
//           >
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//               <InputField
//                 label={t("shopProfile.fields.companyName")}
//                 name="companyName"
//                 value={formData.companyName}
//                 onChange={handleChange}
//                 disabled={!isEditing}
//               />

//               <PhoneInputField
//                 label={t("shopProfile.fields.companyPhone")}
//                 name="companyPhone"
//                 value={formData.companyPhone}
//                 onChange={handleChange}
//                 disabled={!isEditing}
//               />

//               <InputField
//                 label={t("shopProfile.fields.companyEmail")}
//                 name="companyEmail"
//                 value={formData.companyEmail}
//                 onChange={handleChange}
//                 disabled={!isEditing}
//                 type="email"
//               />

//               {/* Location Select Grid Items */}
//               <div className="flex flex-col gap-1.5">
//                 <label className="text-xs font-bold tracking-wider text-zinc-400">
//                   {t("shopProfile.fields.country")}
//                 </label>
//                 <Select
//                   options={countries}
//                   value={countries.find(c => c.value === formData.country)}
//                   styles={customSelectStyles(isEditing)}
//                   onChange={(selected) => {
//                     setFormData(prev => ({
//                       ...prev,
//                       country: selected.value,
//                       state: "",
//                       city: "",
//                       zipcode: ""
//                     }));
//                     setStates([]);
//                     setCities([]);
//                     setZipcodes([]);
//                     loadStates(selected.value);
//                   }}
//                   isDisabled={!isEditing}
//                   isSearchable
//                 />
//               </div>

//               <div className="flex flex-col gap-1.5">
//                 <label className="text-xs font-bold tracking-wider text-zinc-400">
//                   {t("shopProfile.fields.state")}
//                 </label>
//                 <Select
//                   options={states}
//                   value={states.find(s => s.value === formData.state)}
//                   styles={customSelectStyles(isEditing)}
//                   onChange={(selected) => {
//                     setFormData(prev => ({
//                       ...prev,
//                       state: selected.value,
//                       city: "",
//                       zipcode: ""
//                     }));
//                     setCities([]);
//                     setZipcodes([]);
//                     loadCities(formData.country, selected.value);
//                   }}
//                   isDisabled={!isEditing || !formData.country}
//                   isSearchable
//                 />
//               </div>

//               <div className="flex flex-col gap-1.5">
//                 <label className="text-xs font-bold tracking-wider text-zinc-400">
//                   {t("shopProfile.fields.city")}
//                 </label>
//                 <Select
//                   options={cities}
//                   value={cities.find(c => c.value === formData.city)}
//                   styles={customSelectStyles(isEditing)}
//                   onChange={(selected) => {
//                     setFormData(prev => ({ ...prev, city: selected.value }));
//                     loadZipcodes(formData.country, formData.state, selected.value);
//                   }}
//                   isDisabled={!isEditing || !formData.state}
//                   isSearchable
//                 />
//               </div>

//               <div className="flex flex-col gap-1.5">
//                 <label className="text-xs font-bold tracking-wider text-zinc-400">
//                   {t("shopProfile.fields.zipcode")}
//                 </label>
//                 <Select
//                   options={zipcodes}
//                   value={zipcodes.find(z => z.value === formData.zipcode)}
//                   styles={customSelectStyles(isEditing)}
//                   onChange={(selected) => {
//                     setFormData(prev => ({ ...prev, zipcode: selected.value }));
//                   }}
//                   isDisabled={!isEditing || !formData.city}
//                   isSearchable
//                 />
//               </div>

//               <div className="flex flex-col gap-1.5 sm:col-span-2">
//                 <label className="text-xs font-bold tracking-wider text-zinc-400">
//                   {t("shopProfile.fields.address")}
//                 </label>
//                 <textarea
//                   name="companyAddress"
//                   value={formData.companyAddress}
//                   onChange={handleChange}
//                   disabled={!isEditing}
//                   placeholder={t("shopProfile.fields.addressPlaceholder")}
//                   rows={1}
//                   className={inputStyle(isEditing) + " resize-none min-h-[46px] h-[46px]"}
//                 />
//               </div>
//             </div>
//           </SectionWrapper>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ShopkeeperProfile;













import Select from "react-select";
import React, { useEffect, useState } from "react";
import {
  FiTrash2,
  FiLoader,
  FiAlertCircle,
  FiUser,
  FiBriefcase,
} from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { API_BASE_URL } from "../../apiConfig";
import { fetchWithAuth } from "../../auth/fetchWithAuth";

const inputStyle = (isEditing, hasError = false) =>
  `w-full rounded-md border px-4 py-2 text-sm font-medium outline-none transition-all duration-200 ${
    hasError
      ? "border-rose-400 bg-white text-slate-900 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10"
      : isEditing
        ? "border-slate-200 bg-white text-slate-900 shadow-card focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/15"
        : "cursor-default border-slate-200/80 bg-slate-50/80 text-slate-600"
  }`;

const customSelectStyles = (isEditing) => ({
  control: (base, state) => ({
    ...base,
    padding: "2px 4px",
    borderRadius: "8px",
    borderWidth: "1px",
    borderColor: state.isFocused ? "#4338CA" : "#e2e8f0",
    backgroundColor: isEditing ? "#ffffff" : "#f8fafc",
    boxShadow: state.isFocused ? "0 0 0 4px rgba(67, 56, 202, 0.14)" : "none",
    opacity: isEditing ? 1 : 0.85,
    cursor: isEditing ? "pointer" : "default",
    transition: "all 0.2s ease",
    fontSize: "0.875rem",
    fontWeight: "500",
  }),
  singleValue: (base) => ({
    ...base,
    color: isEditing ? "#0f172a" : "#475569",
  }),
});

const SectionWrapper = ({ title, children, icon, className = "" }) => (
  <div
    className={`rounded-lg border border-slate-200/90 bg-white p-6 shadow-card sm:p-8 ${className}`}
  >
    <div className="mb-6 flex items-center gap-2.5 border-b border-slate-100 pb-4">
      <div className="flex h-9 w-9 items-center justify-center rounded border border-indigo-100 bg-indigo-50 text-indigo-700">
        {icon}
      </div>
      <h3 className="text-sm font-bold tracking-tight text-slate-900">
        {title}
      </h3>
    </div>
    <div className="space-y-5">{children}</div>
  </div>
);

const InputField = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  disabled = false,
  required = false,
  pattern,
}) => (
  <div className="flex flex-col gap-1.5">
    <label
      htmlFor={name}
      className="text-xs font-bold tracking-wider text-slate-500 uppercase"
    >
      {label}
      {required && <span className="text-rose-600"> *</span>}
    </label>
    <input
      id={name}
      type={type}
      name={name}
      value={value || ""}
      onChange={onChange}
      disabled={disabled}
      required={required}
      pattern={pattern}
      placeholder={label}
      className={inputStyle(!disabled)}
    />
  </div>
);

const PhoneInputField = ({
  label,
  name,
  value,
  onChange,
  disabled = false,
  required = false,
}) => {
  const { t } = useTranslation();
  const [error, setError] = useState("");

  const validatePhone = (val) => {
    const digitsOnly = val.replace(/\D/g, "");
    if (val && !/^\d{0,10}$/.test(val)) {
      setError(t("shopProfile.phone.onlyDigits"));
    } else if (digitsOnly.length > 0 && digitsOnly.length !== 10) {
      setError(t("shopProfile.phone.mustBe10"));
    } else {
      setError("");
    }
    return digitsOnly;
  };

  const handleInputChange = (e) => {
    const inputValue = e.target.value;
    if (!/^\d*$/.test(inputValue)) return;
    const sliced = inputValue.length > 10 ? inputValue.slice(0, 10) : inputValue;
    const formatted = validatePhone(sliced);
    onChange({ target: { name, value: formatted } });
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={name}
        className="text-xs font-bold tracking-wider text-slate-500 uppercase"
      >
        {label}
        {required && <span className="text-rose-600"> *</span>}
      </label>
      <input
        id={name}
        type="text"
        inputMode="numeric"
        name={name}
        value={value || ""}
        onChange={handleInputChange}
        disabled={disabled}
        required={required}
        placeholder={t("shopProfile.phone.placeholder")}
        maxLength={10}
        className={inputStyle(!disabled, !!error)}
      />
      {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
      {value && value.length === 10 && !error && (
        <p className="text-xs font-medium text-emerald-700">
          {t("shopProfile.phone.valid")}
        </p>
      )}
    </div>
  );
};

const ShopkeeperProfile = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    shopId: "",
    shopName: "",
    email: "",
    phone: "",
    companyName: "",
    companyAddress: "",
    companyEmail: "",
    companyPhone: "",
    city: "",
    country: "",
    state: "",
    zipcode: "",
    logoImage: null,
  });

  const [originalData, setOriginalData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [zipcodes, setZipcodes] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/location/countries`)
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        const formatted = list.map((country) => ({
          value: country,
          label: country,
        }));
        setCountries(formatted);
      })
      .catch((err) => console.error("Error loading countries", err));
  }, []);

  const loadStates = async (country) => {
    const response = await fetch(
      `${API_BASE_URL}/api/location/states?country=${encodeURIComponent(country)}`,
    );
    const data = await response.json();
    const formatted = (Array.isArray(data) ? data : []).map((state) => ({
      value: state,
      label: state,
    }));
    setStates(formatted);
  };

  const loadCities = async (country, state) => {
    const response = await fetch(
      `${API_BASE_URL}/api/location/cities?country=${encodeURIComponent(country)}&state=${encodeURIComponent(state)}`,
    );
    const data = await response.json();
    const formatted = (Array.isArray(data) ? data : []).map((city) => ({
      value: city,
      label: city,
    }));
    setCities(formatted);
  };

  const loadZipcodes = async (country, state, city) => {
    const response = await fetch(
      `${API_BASE_URL}/api/location/zipcodes?country=${encodeURIComponent(country)}&state=${encodeURIComponent(state)}&city=${encodeURIComponent(city)}`,
    );
    const data = await response.json();
    const formatted = (Array.isArray(data) ? data : []).map((zip) => ({
      value: zip,
      label: zip,
    }));
    setZipcodes(formatted);
  };

  const fetchProfile = async () => {
    const storedId = localStorage.getItem("id");
    if (!storedId) {
      alert(t("shopProfile.alerts.noId"));
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const res = await fetchWithAuth(
        `${API_BASE_URL}/api/shop/get-profile?shopId=${storedId}`,
        {
          credentials: "include",
        },
      );
      if (!res.ok) throw new Error("Failed to fetch profile");

      const data = await res.json();
      const dataWithDefaults = {
        ...data,
        companyEmail: data.companyEmail || data.email,
      };

      setFormData(dataWithDefaults);
      if (data.country) await loadStates(data.country);
      if (data.country && data.state) await loadCities(data.country, data.state);
      if (data.country && data.state && data.city) {
        await loadZipcodes(data.country, data.state, data.city);
      }
      setOriginalData(dataWithDefaults);
    } catch (err) {
      console.error("Error loading profile", err);
      alert(t("shopProfile.alerts.loadFailed"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    if (!isEditing) return;
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const uploadImage = async () => {
    const storedId = localStorage.getItem("id");
    if (!storedId || !selectedFile) return;

    setIsUploading(true);
    const formDataUpload = new FormData();
    formDataUpload.append("shopId", storedId);
    formDataUpload.append("file", selectedFile);

    try {
      const res = await fetchWithAuth(`${API_BASE_URL}/api/shop/upload-image`, {
        credentials: "include",
        method: "POST",
        body: formDataUpload,
      });
      const data = await res.json();

      if (res.ok && data.status === "success") {
        alert(t("shopProfile.alerts.logoSuccess"));
        fetchProfile();
        setSelectedFile(null);
      } else {
        alert(t("shopProfile.alerts.logoFailed") + (data.message || ""));
      }
    } catch (err) {
      console.error("Upload error", err);
      alert(t("shopProfile.alerts.uploadError"));
    } finally {
      setIsUploading(false);
    }
  };

  const removeImage = async () => {
    const storedId = localStorage.getItem("id");
    if (!storedId || !window.confirm(t("shopProfile.confirm.removeLogo"))) return;

    setIsRemoving(true);
    try {
      const res = await fetchWithAuth(
        `${API_BASE_URL}/api/shop/remove-image?shopId=${storedId}`,
        {
          credentials: "include",
          method: "DELETE",
        },
      );
      const data = await res.json();

      if (res.ok && data.status === "success") {
        alert(t("shopProfile.alerts.logoRemoved"));
        fetchProfile();
      } else {
        alert(t("shopProfile.alerts.removeFailed") + (data.message || ""));
      }
    } catch (err) {
      console.error("Remove error", err);
      alert(t("shopProfile.alerts.removeError"));
    } finally {
      setIsRemoving(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const phoneDigits = (formData.phone || "").replace(/\D/g, "");
    if (formData.phone && phoneDigits.length !== 10) {
      alert(t("shopProfile.validation.personalPhone"));
      return;
    }

    const companyPhoneDigits = (formData.companyPhone || "").replace(/\D/g, "");
    if (
      formData.companyPhone &&
      companyPhoneDigits.length > 0 &&
      companyPhoneDigits.length !== 10
    ) {
      alert(t("shopProfile.validation.companyPhone"));
      return;
    }

    setIsSubmitting(true);
    const { logoImage, ...submitData } = formData;

    try {
      const res = await fetchWithAuth(`${API_BASE_URL}/api/shop/update-profile`, {
        credentials: "include",
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submitData),
      });

      if (res.ok) {
        alert(t("shopProfile.alerts.profileSuccess"));
        setOriginalData(formData);
        setIsEditing(false);
      } else {
        alert(t("shopProfile.alerts.profileFailed"));
      }
    } catch (err) {
      console.error("Submit error", err);
      alert(t("shopProfile.alerts.networkError"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setFormData(originalData);
    setIsEditing(false);
    setSelectedFile(null);
  };

  if (loading) {
    return (
      <div
        className="mx-auto max-w-7xl animate-pulse px-2 py-4 text-slate-900 antialiased sm:px-4"
        aria-busy="true"
      >
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
          <div className="space-y-2">
            <div className="h-3 w-32 rounded bg-indigo-100" />
            <div className="h-7 w-52 rounded-md bg-slate-200" />
          </div>
          <div className="h-9 w-24 rounded-full bg-slate-200" />
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-8">
            <div className="mb-6 flex items-center gap-2.5 border-b border-slate-100 pb-4">
              <div className="h-9 w-9 rounded-lg bg-indigo-50" />
              <div className="h-4 w-44 rounded bg-slate-200" />
            </div>
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <div className="flex flex-col items-center justify-center space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-4">
                <div className="h-3 w-24 rounded bg-slate-200" />
                <div className="h-24 w-24 rounded-2xl bg-slate-200/80 sm:h-28 sm:w-28" />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                <div className="space-y-2">
                  <div className="h-3 w-24 rounded bg-slate-200" />
                  <div className="h-10 w-full rounded-lg bg-slate-100" />
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-28 rounded bg-slate-200" />
                  <div className="h-10 w-full rounded-lg bg-slate-100" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <div className="h-3 w-20 rounded bg-slate-200" />
                  <div className="h-10 w-full rounded-lg bg-slate-100" />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-8">
            <div className="mb-6 flex items-center gap-2.5 border-b border-slate-100 pb-4">
              <div className="h-9 w-9 rounded-lg bg-indigo-50" />
              <div className="h-4 w-52 rounded bg-slate-200" />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6, 7].map((field) => (
                <div key={field} className="space-y-2">
                  <div className="h-3 w-24 rounded bg-slate-200" />
                  <div className="h-10 w-full rounded-lg bg-slate-100" />
                </div>
              ))}
              <div className="space-y-2 sm:col-span-2">
                <div className="h-3 w-28 rounded bg-slate-200" />
                <div className="h-[46px] w-full rounded-lg bg-slate-100" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-2 py-2 text-slate-900 antialiased sm:px-4">
      {/* Top Profile Header */}
      <nav className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
        <div>
          <div className="mb-0.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-700">
            <span>{t("shopProfile.header.eyebrow", { defaultValue: "Identity Governance" })}</span>
          </div>
          <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
            {t("shopProfile.header.title")}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={handleCancel}
                disabled={isSubmitting}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-card transition-all hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span>{t("shopProfile.buttons.cancel")}</span>
              </button>

              <button
                type="submit"
                form="profile-form"
                disabled={isSubmitting}
                className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-1.5 text-xs font-bold text-white shadow-card transition-all ${
                  isSubmitting
                    ? "cursor-not-allowed bg-slate-300"
                    : "bg-indigo-600 hover:bg-indigo-700"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <FiLoader className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{t("shopProfile.buttons.saving")}</span>
                  </>
                ) : (
                  <span>{t("shopProfile.buttons.save")}</span>
                )}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 py-1.5 text-xs font-bold text-white shadow-card transition-all hover:bg-indigo-700"
            >
              <span>{t("shopProfile.buttons.edit")}</span>
            </button>
          )}
        </div>
      </nav>

      {/* Main Profile Form Grid */}
      <div className="space-y-6">
        <form onSubmit={handleSubmit} id="profile-form" className="space-y-6">
          {/* Section 1: Brand Assets & Ownership Essentials */}
          <SectionWrapper
            title={t("shopProfile.sections.branding")}
            icon={<FiUser className="h-4 w-4" aria-hidden="true" />}
          >
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              {/* Shop Logo Card */}
              <div className="flex flex-col items-center justify-center rounded-md border border-slate-200 bg-slate-50/80 p-5 text-center lg:col-span-4">
                <span className="mb-4 block text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t("shopProfile.logo.label")}
                </span>

                <div className="relative mb-4">
                  {formData.logoImage ? (
                    <img
                      src={`data:image/jpeg;base64,${formData.logoImage}`}
                      alt={t("shopProfile.logo.alt", { defaultValue: "Shop Logo" })}
                      className="h-24 w-24 rounded-md border border-slate-200 bg-white object-contain shadow-card sm:h-28 sm:w-28"
                    />
                  ) : (
                    <div className="flex h-24 w-24 flex-col items-center justify-center rounded border border-dashed border-slate-300 bg-white p-3 text-slate-400 sm:h-28 sm:w-28">
                      <FiAlertCircle className="mb-1 h-5 w-5 text-slate-300" aria-hidden="true" />
                      <span className="text-[10px] font-semibold tracking-tight">
                        {t("shopProfile.logo.noLogo")}
                      </span>
                    </div>
                  )}
                </div>

                {isEditing && (
                  <div className="w-full space-y-3">
                    <input
                      type="file"
                      id="logo-upload-input"
                      accept="image/jpeg,image/png"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <label
                      htmlFor="logo-upload-input"
                      className="inline-flex w-full cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-bold text-slate-700 shadow-card transition-colors hover:bg-slate-50"
                    >
                      {t("shopProfile.logo.chooseFile", {
                        defaultValue: "Choose Visual Asset File",
                      })}
                    </label>

                    {selectedFile && (
                      <div className="rounded-md bg-slate-100 p-2 text-left">
                        <p className="truncate text-[11px] font-medium text-slate-600">
                          {t("shopProfile.logo.readyFile", {
                            name: selectedFile.name,
                            defaultValue: `Ready: ${selectedFile.name}`,
                          })}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      {selectedFile && (
                        <button
                          type="button"
                          onClick={uploadImage}
                          disabled={isUploading}
                          className="inline-flex flex-1 cursor-pointer items-center justify-center rounded-full bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isUploading
                            ? t("shopProfile.logo.uploading")
                            : t("shopProfile.logo.upload")}
                        </button>
                      )}
                      {formData.logoImage && (
                        <button
                          type="button"
                          onClick={removeImage}
                          disabled={isRemoving}
                          className="inline-flex cursor-pointer items-center justify-center rounded border border-rose-200 bg-rose-50 p-2 text-xs font-bold text-rose-700 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50"
                          title={t("shopProfile.logo.remove")}
                          aria-label={t("shopProfile.logo.remove")}
                        >
                          <FiTrash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Primary Shop Details */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                <InputField
                  label={t("shopProfile.fields.shopName")}
                  name="shopName"
                  value={formData.shopName}
                  onChange={handleChange}
                  disabled={!isEditing}
                  required
                />

                <PhoneInputField
                  label={t("shopProfile.fields.personalPhone")}
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                  required
                />

                <div className="sm:col-span-2">
                  <InputField
                    label={t("shopProfile.fields.email")}
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={!isEditing}
                    required
                    type="email"
                  />
                </div>
              </div>
            </div>
          </SectionWrapper>

          {/* Section 2: Business & Geolocation Details */}
          <SectionWrapper
            title={t("shopProfile.sections.business")}
            icon={<FiBriefcase className="h-4 w-4" aria-hidden="true" />}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <InputField
                label={t("shopProfile.fields.companyName")}
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                disabled={!isEditing}
              />

              <PhoneInputField
                label={t("shopProfile.fields.companyPhone")}
                name="companyPhone"
                value={formData.companyPhone}
                onChange={handleChange}
                disabled={!isEditing}
              />

              <InputField
                label={t("shopProfile.fields.companyEmail")}
                name="companyEmail"
                value={formData.companyEmail}
                onChange={handleChange}
                disabled={!isEditing}
                type="email"
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                  {t("shopProfile.fields.country")}
                </label>
                <Select
                  options={countries}
                  value={countries.find((c) => c.value === formData.country) || null}
                  styles={customSelectStyles(isEditing)}
                  onChange={(selected) => {
                    const nextCountry = selected ? selected.value : "";
                    setFormData((prev) => ({
                      ...prev,
                      country: nextCountry,
                      state: "",
                      city: "",
                      zipcode: "",
                    }));
                    setStates([]);
                    setCities([]);
                    setZipcodes([]);
                    if (nextCountry) loadStates(nextCountry);
                  }}
                  isDisabled={!isEditing}
                  isClearable={isEditing}
                  isSearchable
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                  {t("shopProfile.fields.state")}
                </label>
                <Select
                  options={states}
                  value={states.find((s) => s.value === formData.state) || null}
                  styles={customSelectStyles(isEditing)}
                  onChange={(selected) => {
                    const nextState = selected ? selected.value : "";
                    setFormData((prev) => ({
                      ...prev,
                      state: nextState,
                      city: "",
                      zipcode: "",
                    }));
                    setCities([]);
                    setZipcodes([]);
                    if (formData.country && nextState) {
                      loadCities(formData.country, nextState);
                    }
                  }}
                  isDisabled={!isEditing || !formData.country}
                  isClearable={isEditing}
                  isSearchable
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                  {t("shopProfile.fields.city")}
                </label>
                <Select
                  options={cities}
                  value={cities.find((c) => c.value === formData.city) || null}
                  styles={customSelectStyles(isEditing)}
                  onChange={(selected) => {
                    const nextCity = selected ? selected.value : "";
                    setFormData((prev) => ({ ...prev, city: nextCity, zipcode: "" }));
                    setZipcodes([]);
                    if (formData.country && formData.state && nextCity) {
                      loadZipcodes(formData.country, formData.state, nextCity);
                    }
                  }}
                  isDisabled={!isEditing || !formData.state}
                  isClearable={isEditing}
                  isSearchable
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                  {t("shopProfile.fields.zipcode")}
                </label>
                <Select
                  options={zipcodes}
                  value={zipcodes.find((z) => z.value === formData.zipcode) || null}
                  styles={customSelectStyles(isEditing)}
                  onChange={(selected) => {
                    setFormData((prev) => ({
                      ...prev,
                      zipcode: selected ? selected.value : "",
                    }));
                  }}
                  isDisabled={!isEditing || !formData.city}
                  isClearable={isEditing}
                  isSearchable
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label
                  htmlFor="companyAddress"
                  className="text-xs font-bold tracking-wider text-slate-500 uppercase"
                >
                  {t("shopProfile.fields.address")}
                </label>
                <textarea
                  id="companyAddress"
                  name="companyAddress"
                  value={formData.companyAddress || ""}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder={t("shopProfile.fields.addressPlaceholder")}
                  rows={1}
                  className={`${inputStyle(isEditing)} h-[46px] min-h-[46px] resize-none`}
                />
              </div>
            </div>
          </SectionWrapper>
        </form>
      </div>
    </div>
  );
};

export default ShopkeeperProfile;