// import { useEffect, useMemo, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   ArrowLeft,
//   ArrowRight,
//   Store,
//   UserRound,
//   Users,
//   ShieldCheck,
//   LoaderCircle,
//   AlertCircle,
//   CheckCircle2,
// } from 'lucide-react';

// import { API_BASE_URL } from '../../apiConfig';

// const ROLE_CONFIG = {
//   USER: {
//     title: 'Customer account',
//     description: 'Access your loyalty rewards and customer dashboard.',
//     icon: UserRound,
//   },
//   SHOPKEEPER: {
//     title: 'Shop owner account',
//     description: 'Manage your business, customers and loyalty program.',
//     icon: Store,
//   },
//   EMPLOYEE: {
//     title: 'Employee account',
//     description: 'Continue to your assigned shop workspace.',
//     icon: Users,
//   },
// };

// export default function AccountSelection() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState('');
//   const [roles, setRoles] = useState([]);
//   const [selectedRole, setSelectedRole] = useState(null);
//   const [employeeShops, setEmployeeShops] = useState([]);
//   const [showShopSelection, setShowShopSelection] = useState(false);
//   const [brokenLogoIds, setBrokenLogoIds] = useState({});

//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     let active = true;

//     const loadPendingLogin = async () => {
//       try {
//         const response = await fetch(
//           `${API_BASE_URL}/api/auth/signIn/pending`,
//           {
//             method: 'GET',
//             credentials: 'include',
//           }
//         );

//         const data = await response.json();

//         if (!response.ok) {
//           throw new Error(
//             data.message || 'Your login session has expired.'
//           );
//         }

//         if (!active) return;

//         setEmail(data.email || '');
//         setRoles(data.roles || []);
//       } catch (err) {
//         if (!active) return;

//         setError(err.message);
//       } finally {
//         if (active) setLoading(false);
//       }
//     };

//     loadPendingLogin();

//     return () => {
//       active = false;
//     };
//   }, []);

//   const groupedRoles = useMemo(() => {
//     const grouped = [];

//     const employeeAccounts = roles.filter(
//       (item) => item.role === 'EMPLOYEE'
//     );

//     roles.forEach((item) => {
//       if (item.role !== 'EMPLOYEE') {
//         grouped.push({
//           ...item,
//           key: `${item.role}-${item.refId}`,
//         });
//       }
//     });

//     if (employeeAccounts.length > 0) {
//       grouped.push({
//         role: 'EMPLOYEE',
//         displayName:
//           employeeAccounts.length === 1
//             ? employeeAccounts[0].displayName
//             : `${employeeAccounts.length} assigned shops`,
//         shops: employeeAccounts,
//         key: 'EMPLOYEE',
//       });
//     }

//     return grouped;
//   }, [roles]);

//   const finishLogin = (data) => {
//     const loginRole = data.role;

//     localStorage.setItem('isLoggedIn', 'true');
//     localStorage.setItem('id', String(data.id || ''));
//     localStorage.setItem('name', data.name || '');
//     localStorage.setItem('companyEmail', data.companyEmail || '');
//     localStorage.setItem('role', loginRole || '');
//     localStorage.setItem('email', data.email || '');
//     localStorage.setItem('country', data.country || '');

//     if (data.allowedApplications) {
//       localStorage.setItem(
//         'allowedApplications',
//         JSON.stringify(data.allowedApplications)
//       );
//     }

//     if (loginRole === 'EMPLOYEE' && data.userId) {
//       localStorage.setItem('employeeUserId', String(data.userId));
//     }

//     if (loginRole === 'SHOPKEEPER') {
//       navigate('/shopkeeper/dashboard', { replace: true });
//     } else if (loginRole === 'USER') {
//       navigate('/user/dashboard', { replace: true });
//     } else if (loginRole === 'EMPLOYEE') {
//       navigate('/employee/dashboard', { replace: true });
//     } else {
//       setError('Unknown account type. Please contact support.');
//     }
//   };

//   const completeLogin = async (roleInfo) => {
//     if (!roleInfo?.role || roleInfo.refId == null) {
//       setError('Please select a valid account.');
//       return;
//     }

//     setSubmitting(true);
//     setError('');

//     try {
//       const response = await fetch(
//         `${API_BASE_URL}/api/auth/signIn/step2`,
//         {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           credentials: 'include',
//           body: JSON.stringify({
//             role: roleInfo.role,
//             contextId: roleInfo.refId,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           data.message || data.error || 'Unable to complete login.'
//         );
//       }

//       finishLogin(data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleRoleClick = (roleInfo) => {
//     setError('');

//     if (roleInfo.role === 'EMPLOYEE') {
//       const shops = roleInfo.shops || [];

//       if (shops.length === 1) {
//         completeLogin(shops[0]);
//         return;
//       }

//       setSelectedRole(roleInfo);
//       setEmployeeShops(shops);
//       setShowShopSelection(true);
//       return;
//     }

//     completeLogin(roleInfo);
//   };

//   const handleBack = () => {
//     if (showShopSelection) {
//       setShowShopSelection(false);
//       setEmployeeShops([]);
//       setSelectedRole(null);
//       setError('');
//       return;
//     }

//     navigate('/signin', { replace: true });
//   };

//   if (loading) {
//     return (
//       <section className="min-h-screen flex items-center justify-center bg-slate-50/60 px-4">
//         <div className="flex flex-col items-center gap-3">
//           <LoaderCircle className="w-8 h-8 animate-spin text-blue-600" />
//           <p className="text-sm font-medium text-slate-600">
//             Loading your available accounts...
//           </p>
//         </div>
//       </section>
//     );
//   }

//   if (error && roles.length === 0) {
//     return (
//       <section className="min-h-screen flex items-center justify-center bg-slate-50/60 px-4 py-12">
//         <div className="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-8 text-center shadow-xs">
//           <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 border border-amber-200/70">
//             <AlertCircle className="h-6 w-6 text-amber-600" />
//           </div>

//           <h2 className="text-xl font-bold tracking-tight text-slate-900">
//             Login session expired
//           </h2>

//           <p className="mt-2 text-sm text-slate-600 leading-relaxed">
//             {error}
//           </p>

//           <button
//             type="button"
//             onClick={() => navigate('/signin', { replace: true })}
//             className="mt-6 w-full h-11 rounded-xl bg-slate-900 hover:bg-blue-600 px-5 text-sm font-semibold text-white shadow-xs transition-colors cursor-pointer"
//           >
//             Back to sign in
//           </button>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="min-h-screen bg-slate-50/60 text-slate-900 px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
//       <div className="mx-auto max-w-7xl">
//         <button
//           type="button"
//           onClick={handleBack}
//           disabled={submitting}
//           className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors disabled:opacity-50 cursor-pointer"
//         >
//           <ArrowLeft className="h-4 w-4" />
//           <span>{showShopSelection ? 'Back to accounts' : 'Back to sign in'}</span>
//         </button>

//         <div className="mb-8 text-center">
//           <div className="mx-auto mb-4 flex h-13 w-10 items-center justify-center rounded-2xl bg-blue-50 border border-blue-200/70 text-blue-600">
//             {showShopSelection ? (
//               <Store className="h-6 w-6" strokeWidth={1.85} />
//             ) : (
//               <ShieldCheck className="h-6 w-6" strokeWidth={1.85} />
//             )}
//           </div>

//           <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
//             Account verification
//           </p>

//           <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
//             {showShopSelection ? 'Choose your shop' : 'Choose an account'}
//           </h1>

//           <p className="mx-auto mt-2.5 max-w-lg text-sm text-slate-600 leading-relaxed">
//             {showShopSelection
//               ? selectedRole?.displayName
//                 ? `Select a shop under ${selectedRole.displayName} to continue.`
//                 : 'Select the shop you want to access.'
//               : 'We found multiple accounts associated with your sign-in.'}
//           </p>

//           {email && (
//             <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full bg-white border border-slate-200/80 text-xs sm:text-sm font-semibold text-slate-700 shadow-2xs">
//               {email}
//             </div>
//           )}
//         </div>

//         {error && (
//           <div
//             role="alert"
//             className="mb-6 flex items-start gap-3 rounded-xl border border-rose-200/80 bg-rose-50 p-4 text-sm font-medium text-rose-700"
//           >
//             <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
//             <span>{error}</span>
//           </div>
//         )}

//         {!showShopSelection ? (
//           <div className="grid gap-4 sm:grid-cols-3">
//             {groupedRoles.map((item) => {
//               const config = ROLE_CONFIG[item.role] || {
//                 title: item.role,
//                 description: 'Continue to this account.',
//                 icon: ShieldCheck,
//               };

//               const Icon = config.icon;

//               return (
//                 <button
//                   type="button"
//                   key={item.key}
//                   disabled={submitting}
//                   onClick={() => handleRoleClick(item)}
//                   className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 text-left shadow-xs transition-all hover:border-blue-300 hover:shadow-sm disabled:cursor-wait disabled:opacity-60 cursor-pointer"
//                 >
//                   <div>
//                     <div className="flex items-start justify-between">
//                       <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors group-hover:bg-blue-50 group-hover:text-blue-600">
//                         <Icon className="h-5 w-5" strokeWidth={1.85} />
//                       </div>

//                       <ArrowRight className="h-5 w-5 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600" />
//                     </div>

//                     <h2 className="mt-5 text-base font-bold tracking-tight text-slate-900">
//                       {config.title}
//                     </h2>

//                     <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
//                       {config.description}
//                     </p>
//                   </div>

//                   <p className="mt-5 border-t border-slate-100 pt-3.5 text-sm font-semibold text-slate-800 truncate">
//                     {item.displayName}
//                   </p>
//                 </button>
//               );
//             })}
//           </div>
//         ) : (
//           <div className="grid gap-4 sm:grid-cols-3">
//             {employeeShops.map((shop) => {
//               const showLogo =
//                 Boolean(shop.shopLogoBase64) && !brokenLogoIds[shop.refId];

//               return (
//                 <button
//                   type="button"
//                   key={shop.refId}
//                   disabled={submitting}
//                   onClick={() => completeLogin(shop)}
//                   className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-xs transition-all hover:border-blue-300 hover:shadow-sm disabled:cursor-wait disabled:opacity-60 cursor-pointer"
//                 >
//                   <div className="flex h-13 w-13 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200/70 bg-slate-50">
//                     {showLogo ? (
//                       <img
//                         src={`data:image/png;base64,${shop.shopLogoBase64}`}
//                         alt={shop.displayName || 'Shop logo'}
//                         onError={() =>
//                           setBrokenLogoIds((prev) => ({
//                             ...prev,
//                             [shop.refId]: true,
//                           }))
//                         }
//                         className="h-full w-full object-cover"
//                       />
//                     ) : (
//                       <Store className="h-5 w-5 text-slate-400" strokeWidth={1.85} />
//                     )}
//                   </div>

//                   <div className="min-w-0 flex-1">
//                     <h3 className="truncate text-sm font-bold text-slate-900">
//                       {shop.displayName}
//                     </h3>
//                     <p className="mt-0.5 text-xs font-medium text-slate-500">
//                       Employee workspace
//                     </p>
//                   </div>

//                   <ArrowRight className="h-5 w-5 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600" />
//                 </button>
//               );
//             })}
//           </div>
//         )}

//         {submitting && (
//           <div className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-slate-700">
//             <LoaderCircle className="h-4 w-4 animate-spin text-blue-600" />
//             <span>Signing you in...</span>
//           </div>
//         )}

//         <div className="mt-10 flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
//           <CheckCircle2 className="h-4 w-4 text-emerald-600" />
//           <span>Secure account selection</span>
//         </div>
//       </div>
//     </section>
//   );
// }













import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Store,
  UserRound,
  Users,
  ShieldCheck,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  Gift,
  Sparkles,
  Building2,
  MonitorCheck,
  KeyRound,
} from 'lucide-react';
import { clearClientSession } from '../../auth/session';
import { API_BASE_URL } from '../../apiConfig';

const ROLE_CONFIG = {
  USER: {
    title: 'Customer account',
    description: 'Access your loyalty rewards and customer dashboard.',
    icon: UserRound,
  },
  SHOPKEEPER: {
    title: 'Shop owner account',
    description: 'Manage your business, customers and loyalty program.',
    icon: Store,
  },
  EMPLOYEE: {
    title: 'Employee account',
    description: 'Continue to your assigned shop workspace.',
    icon: Users,
  },
};

function RoleArtwork({ role }) {
  if (role === 'USER') {
    return (
      <div
        aria-hidden="true"
        className="relative h-28 w-full overflow-hidden rounded-md border border-indigo-100/90 bg-gradient-to-br from-indigo-50/90 via-white to-blue-50/70 p-3.5 transition-colors duration-200 group-hover:border-indigo-200"
      >
        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-indigo-500/10 blur-xl" />
        <div className="flex h-full items-center justify-between gap-3">
          <div className="relative flex flex-col justify-between h-full rounded-md border border-indigo-200/70 bg-white/95 px-3 py-2.5 shadow-2xs">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-indigo-500" />
              <span className="h-1.5 w-10 rounded-full bg-slate-200" />
            </div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              <span className="text-[11px] font-semibold tracking-tight text-slate-700">
                Rewards Pass
              </span>
            </div>
          </div>

          <div className="flex flex-col items-end justify-between h-full">
            <div className="flex h-10 w-10 items-center justify-center rounded border border-indigo-200/80 bg-indigo-600 text-white shadow-xs transition-transform duration-200 group-hover:scale-105">
              <Gift className="h-5 w-5" strokeWidth={1.85} />
            </div>
            <span className="rounded-full bg-indigo-100/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-700">
              Member
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (role === 'SHOPKEEPER') {
    return (
      <div
        aria-hidden="true"
        className="relative h-28 w-full overflow-hidden rounded-md border border-blue-100/90 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-3.5 text-white transition-colors duration-200 group-hover:border-blue-400/50"
      >
        <div className="pointer-events-none absolute -left-6 -bottom-6 h-24 w-24 rounded-full bg-blue-500/20 blur-xl" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="grid grid-cols-5 gap-1 rounded-md bg-white/10 p-1">
            <span className="h-1.5 rounded-xs bg-blue-300/80" />
            <span className="h-1.5 rounded-xs bg-white/70" />
            <span className="h-1.5 rounded-xs bg-blue-300/80" />
            <span className="h-1.5 rounded-xs bg-white/70" />
            <span className="h-1.5 rounded-xs bg-blue-300/80" />
          </div>

          <div className="flex items-end justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded border border-white/15 bg-white/10 text-blue-200">
                <Store className="h-4 w-4" strokeWidth={1.85} />
              </div>
              <div>
                <div className="h-1.5 w-14 rounded-full bg-white/30" />
                <div className="mt-1.5 h-1.5 w-9 rounded-full bg-blue-300/50" />
              </div>
            </div>
            <span className="rounded-full border border-blue-400/30 bg-blue-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-200">
              Storefront
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative h-28 w-full overflow-hidden rounded-md border border-slate-200/90 bg-gradient-to-br from-slate-100/90 via-white to-blue-50/60 p-3.5 transition-colors duration-200 group-hover:border-blue-300"
    >
      <div className="pointer-events-none absolute right-0 top-0 h-20 w-20 rounded-full bg-blue-600/10 blur-xl" />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-[11px] font-semibold text-slate-600">
              Active Terminal
            </span>
          </div>
          <span className="rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
            Workspace
          </span>
        </div>

        <div className="flex items-center justify-between rounded-md border border-slate-200/80 bg-white/95 px-3 py-2 shadow-2xs">
          <div className="flex items-center gap-2">
            <MonitorCheck className="h-4 w-4 text-blue-600" strokeWidth={1.85} />
            <div className="space-y-1">
              <div className="h-1.5 w-16 rounded-full bg-slate-200" />
              <div className="h-1.5 w-11 rounded-full bg-slate-100" />
            </div>
          </div>
          <Building2 className="h-4 w-4 text-slate-400" strokeWidth={1.85} />
        </div>
      </div>
    </div>
  );
}

function StorefrontFallbackArt() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-blue-50 via-slate-50 to-slate-100 p-2"
    >
      <div className="grid grid-cols-4 gap-0.5 rounded-t-md bg-blue-600/85 px-1 py-1">
        <span className="h-1 rounded-xs bg-white/80" />
        <span className="h-1 rounded-xs bg-blue-200" />
        <span className="h-1 rounded-xs bg-white/80" />
        <span className="h-1 rounded-xs bg-blue-200" />
      </div>
      <div className="flex flex-1 items-center justify-center">
        <Store className="h-5 w-5 text-slate-600" strokeWidth={1.85} />
      </div>
      <div className="h-1 w-full rounded-full bg-slate-300/80" />
    </div>
  );
}

export default function AccountSelection() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState(null);
  const [employeeShops, setEmployeeShops] = useState([]);
  const [showShopSelection, setShowShopSelection] = useState(false);
  const [brokenLogoIds, setBrokenLogoIds] = useState({});

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const loadPendingLogin = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/auth/signIn/pending`,
          {
            method: 'GET',
            credentials: 'include',
          }
        );

        const data = await response.json();

        // if (!response.ok) {
        //   throw new Error(
        //     data.message || 'Your login session has expired.'
        //   );
        // }
        if (!response.ok) {
          clearClientSession();

          throw new Error(
            data.message || 'Your login session has expired.'
          );
        }

        if (!active) return;

        setEmail(data.email || '');
        setRoles(data.roles || []);
      } catch (err) {
        if (!active) return;

        setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadPendingLogin();

    return () => {
      active = false;
    };
  }, []);

  const groupedRoles = useMemo(() => {
    const grouped = [];

    const employeeAccounts = roles.filter(
      (item) => item.role === 'EMPLOYEE'
    );

    roles.forEach((item) => {
      if (item.role !== 'EMPLOYEE') {
        grouped.push({
          ...item,
          key: `${item.role}-${item.refId}`,
        });
      }
    });

    if (employeeAccounts.length > 0) {
      grouped.push({
        role: 'EMPLOYEE',
        displayName:
          employeeAccounts.length === 1
            ? employeeAccounts[0].displayName
            : `${employeeAccounts.length} assigned shops`,
        shops: employeeAccounts,
        key: 'EMPLOYEE',
      });
    }

    return grouped;
  }, [roles]);

  const finishLogin = (data) => {
    const loginRole = data.role;

    if (!['SHOPKEEPER', 'USER', 'EMPLOYEE'].includes(loginRole)) {
      clearClientSession();
      setError('Unknown account type. Please contact support.');
      return;
    }

    // Remove stale session data before saving the selected account.
    clearClientSession();

    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('id', String(data.id || ''));
    localStorage.setItem('name', data.name || '');
    localStorage.setItem('companyEmail', data.companyEmail || '');
    localStorage.setItem('role', loginRole || '');
    localStorage.setItem('email', data.email || '');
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

    if (loginRole === 'SHOPKEEPER') {
      navigate('/shopkeeper/dashboard', { replace: true });
    } else if (loginRole === 'USER') {
      navigate('/user/dashboard', { replace: true });
    } else if (loginRole === 'EMPLOYEE') {
      navigate('/employee/dashboard', { replace: true });
    } else {
      setError('Unknown account type. Please contact support.');
    }
  };

  const completeLogin = async (roleInfo) => {
    if (!roleInfo?.role || roleInfo.refId == null) {
      setError('Please select a valid account.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/auth/signIn/step2`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify({
            role: roleInfo.role,
            contextId: roleInfo.refId,
          }),
        }
      );

      const data = await response.json();

      // if (!response.ok) {
      //   throw new Error(
      //     data.message || data.error || 'Unable to complete login.'
      //   );
      // }

      if (!response.ok) {
        if (response.status === 401) {
          clearClientSession();
        }

        throw new Error(
          data.message || data.error || 'Unable to complete login.'
        );
      }

      if (data.role !== roleInfo.role) {
        clearClientSession();

        throw new Error(
          'Selected account could not be verified. Please sign in again.'
        );
      }

      finishLogin(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRoleClick = (roleInfo) => {
    setError('');

    if (roleInfo.role === 'EMPLOYEE') {
      const shops = roleInfo.shops || [];

      if (shops.length === 1) {
        completeLogin(shops[0]);
        return;
      }

      setSelectedRole(roleInfo);
      setEmployeeShops(shops);
      setShowShopSelection(true);
      return;
    }

    completeLogin(roleInfo);
  };

  const handleBack = () => {
    if (showShopSelection) {
      setShowShopSelection(false);
      setEmployeeShops([]);
      setSelectedRole(null);
      setError('');
      return;
    }

    navigate('/signin', { replace: true });
  };

  if (loading) {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 px-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.08),_transparent_55%)]"
        />
        <div className="relative flex flex-col items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/95 px-8 py-7 shadow-xs">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-200/80 bg-blue-50 text-blue-600">
            <LoaderCircle className="h-5 w-5 animate-spin" />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-slate-900">
              Loading your available accounts...
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Verifying roles and assigned workspaces
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (error && roles.length === 0) {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 px-4 py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.07),_transparent_55%)]"
        />
        <div className="relative w-full max-w-md rounded-2xl border border-slate-200/90 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-200/80 bg-amber-50">
            <AlertCircle className="h-6 w-6 text-amber-600" />
          </div>

          <span className="inline-block rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-amber-700">
            Session notice
          </span>

          <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
            Login session expired
          </h2>

          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            {error}
          </p>

          <button
            type="button"
            onClick={() => navigate('/signin', { replace: true })}
            className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-slate-900 hover:bg-blue-600 px-5 text-sm font-semibold text-white shadow-xs transition-colors duration-200 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to sign in</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Subtle SaaS background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_45%_at_50%_-5%,_rgba(37,99,235,0.09),_transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_0.85px,transparent_0.85px)] [background-size:20px_20px] opacity-40"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Top bar */}
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-5">
          <button
            type="button"
            onClick={handleBack}
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-all hover:border-slate-300 hover:text-slate-900 disabled:opacity-50 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{showShopSelection ? 'Back to accounts' : 'Back to sign in'}</span>
          </button>

          {email && (
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-slate-400">Signed in as</span>
              <span className="font-semibold text-slate-900 truncate max-w-[210px] sm:max-w-xs">
                {email}
              </span>
            </div>
          )}
        </header>

        {/* Main heading block */}
        <div className="mx-auto mb-9 max-w-2xl text-center">
          <div className="mx-auto mb-3.5 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-700">
            {showShopSelection ? (
              <>
                <Store className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Store workspace</span>
              </>
            ) : (
              <>
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Account verification</span>
              </>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            {showShopSelection ? 'Choose your shop' : 'Choose an account'}
          </h1>

          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
            {showShopSelection
              ? selectedRole?.displayName
                ? `Select a shop under ${selectedRole.displayName} to continue.`
                : 'Select the shop you want to access.'
              : 'We found multiple accounts associated with your sign-in.'}
          </p>
        </div>

        {/* Inline error alert */}
        {error && (
          <div
            role="alert"
            className="mx-auto mb-7 flex max-w-4xl items-start gap-3 rounded-md border border-rose-200/90 bg-rose-50/95 p-3 text-sm font-medium text-rose-800 shadow-2xs"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Role selection or Empty state */}
        {!showShopSelection ? (
          groupedRoles.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {groupedRoles.map((item) => {
                const config = ROLE_CONFIG[item.role] || {
                  title: item.role,
                  description: 'Continue to this account.',
                  icon: ShieldCheck,
                };

                const Icon = config.icon;

                return (
                  <button
                    type="button"
                    key={item.key}
                    disabled={submitting}
                    onClick={() => handleRoleClick(item)}
                    className="group relative flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 sm:p-6 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/80 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-wait disabled:opacity-60 disabled:hover:translate-y-0 cursor-pointer"
                  >
                    <div>
                      <RoleArtwork role={item.role} />

                      <div className="mt-5 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-9 w-9 items-center justify-center rounded border border-slate-200/80 bg-slate-50 text-slate-700 transition-colors duration-200 group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-blue-600">
                            <Icon className="h-4 w-4" strokeWidth={1.9} />
                          </div>
                          <h2 className="text-sm font-bold tracking-tight text-slate-900 transition-colors group-hover:text-blue-700">
                            {config.title}
                          </h2>
                        </div>

                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-slate-200/70 bg-slate-50/80 text-slate-400 transition-all duration-200 group-hover:border-blue-200 group-hover:bg-blue-600 group-hover:text-white">
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </span>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-slate-600">
                        {config.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        <KeyRound className="h-3 w-3" />
                        Account
                      </span>
                      <span className="truncate text-sm font-semibold text-slate-800">
                        {item.displayName}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mx-auto max-w-md rounded-xl border border-slate-200/90 bg-white p-8 text-center shadow-xs">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500">
                <UserRound className="h-5 w-5" />
              </div>
              <h2 className="text-base font-bold text-slate-900">
                No accounts available
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                No active accounts were returned for this sign-in session.
              </p>
            </div>
          )
        ) : (
          /* Employee store workspace selection */
          employeeShops.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {employeeShops.map((shop) => {
                const showLogo =
                  Boolean(shop.shopLogoBase64) && !brokenLogoIds[shop.refId];

                return (
                  <button
                    type="button"
                    key={shop.refId}
                    disabled={submitting}
                    onClick={() => completeLogin(shop)}
                    className="group flex flex-col justify-between overflow-hidden rounded-lg border border-slate-200/90 bg-white text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/80 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-wait disabled:opacity-60 disabled:hover:translate-y-0 cursor-pointer"
                  >
                    <div>
                      {/* Storefront header strip */}
                      <div className="h-2 w-full bg-gradient-to-r from-slate-800 via-blue-600 to-indigo-500 opacity-85 transition-opacity group-hover:opacity-100" />

                      <div className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded border border-slate-200/80 bg-slate-50 shadow-2xs transition-colors group-hover:border-blue-200">
                            {showLogo ? (
                              <img
                                src={`data:image/png;base64,${shop.shopLogoBase64}`}
                                alt={shop.displayName || 'Shop logo'}
                                onError={() =>
                                  setBrokenLogoIds((prev) => ({
                                    ...prev,
                                    [shop.refId]: true,
                                  }))
                                }
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <StorefrontFallbackArt />
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <span className="inline-block rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                              Employee workspace
                            </span>
                            <h3 className="mt-1.5 truncate text-base font-bold tracking-tight text-slate-900 transition-colors group-hover:text-blue-700">
                              {shop.displayName}
                            </h3>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-5 py-3 text-xs font-semibold text-slate-600 transition-colors group-hover:bg-blue-50/70 group-hover:text-blue-700">
                      <span>Enter workspace</span>
                      <ArrowRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-blue-600" />
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mx-auto max-w-md rounded-xl border border-slate-200/90 bg-white p-8 text-center shadow-xs">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500">
                <Store className="h-5 w-5" />
              </div>
              <h2 className="text-base font-bold text-slate-900">
                No assigned shops found
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                There are no shop workspaces available for this employee account.
              </p>
            </div>
          )
        )}

        {/* Submitting feedback */}
        {submitting && (
          <div className="mx-auto mt-7 flex w-fit items-center gap-2.5 rounded-full border border-blue-200/80 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-xs">
            <LoaderCircle className="h-4 w-4 animate-spin text-blue-600" />
            <span>Signing you in...</span>
          </div>
        )}

        {/* Security footer indicator */}
        <footer className="mt-12 flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>Secure account selection</span>
        </footer>
      </div>
    </section>
  );
}