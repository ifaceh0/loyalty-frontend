// import { useState, useEffect } from 'react';
// import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
// import { FaUser, FaSignOutAlt, FaChevronDown } from 'react-icons/fa';
// import { X, Menu, LayoutDashboard, LogOut, User, CreditCard, List } from 'lucide-react'; // Added List icon
// import { useSidebar } from '../../context/SidebarContext';
// import { useTranslation } from 'react-i18next';
// import { motion, AnimatePresence } from 'framer-motion';
// import { API_BASE_URL } from '../../apiConfig';
// import LanguageSelector from './LanguageSelector';
// import logo from '../../assets/logo.png';

// const LOGOUT_API = `${API_BASE_URL}/api/auth/logout`;

// export default function Header() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   // const [userName, setUserName] = useState('');
//   // const [isLoggedIn, setIsLoggedIn] = useState(
//   //   () => localStorage.getItem("isLoggedIn") === "true"
//   // );
//   const [userName, setUserName] = useState(
//     () => localStorage.getItem("name") || ""
//   );

//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   const location = useLocation();
//   const navigate = useNavigate();
//   const { setSidebarOpen } = useSidebar();
//   const { t } = useTranslation();

//   // useEffect(() => {
//   //   const login = localStorage.getItem('isLoggedIn') === 'true';
//   //   setIsLoggedIn(login);
//   //   const name = localStorage.getItem('name');
//   //   if (name) setUserName(name);
//   //   setMobileMenuOpen(false);
//   // }, [location]);

//   // const handleLogout = async () => {
//   //   localStorage.clear();
//   //   document.cookie = "jwt=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
//   //   navigate('/signin');
//   //   setMobileMenuOpen(false);
//   //   fetch(LOGOUT_API, { method: 'POST', credentials: 'include' }).catch(() => {});
//   // };

//   const clearClientSession = () => {
//     localStorage.clear();
//     setIsLoggedIn(false);
//     setUserName("");
//   };

//   useEffect(() => {
//     let cancelled = false;

//     const verifySession = async () => {
//       if (localStorage.getItem("isLoggedIn") !== "true") {
//         if (!cancelled) {
//           setIsLoggedIn(false);
//           setUserName("");
//         }
//         setMobileMenuOpen(false);
//         return;
//       }

//       try {
//         const res = await fetch(`${API_BASE_URL}/api/auth/current-user`, {
//           credentials: "include",
//         });
//         if (cancelled) return;

//         if (!res.ok) {
//           clearClientSession();
//           const path = location.pathname;
//           const isPrivate =
//             path.startsWith("/shopkeeper") ||
//             path.startsWith("/user") ||
//             path.startsWith("/employee");
//           if (isPrivate) navigate("/signin", { replace: true });
//           setMobileMenuOpen(false);
//           return;
//         }

//         setIsLoggedIn(true);
//         setUserName(localStorage.getItem("name") || "");
//       } catch {
//         if (!cancelled) {
//           setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
//           setUserName(localStorage.getItem("name") || "");
//         }
//       }
//       setMobileMenuOpen(false);
//     };

//     verifySession();

//     const onVisible = () => {
//       if (document.visibilityState === "visible") verifySession();
//     };
//     document.addEventListener("visibilitychange", onVisible);

//     return () => {
//       cancelled = true;
//       document.removeEventListener("visibilitychange", onVisible);
//     };
//   }, [location, navigate]);

//   const handleLogout = async () => {
//     try {
//       await fetch(LOGOUT_API, { method: "POST", credentials: "include" });
//     } catch {}
//     clearClientSession();
//     setMobileMenuOpen(false);
//     navigate("/signin");
//   };

//   const navLinkClasses = ({ isActive }) =>
//     `relative px-4 py-1.5 text-sm font-bold tracking-tight transition-all duration-300 rounded-full
//      ${isActive ? 'text-blue-600 bg-blue-50/50' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`;

//   const itemVariants = {
//     closed: { opacity: 0, x: 20 },
//     opened: { opacity: 1, x: 0 }
//   };

//   const UserOnlineIcon = () => (
//     <div className="relative">
//       <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-white shadow-lg">
//         <User size={20} />
//       </div>
//       <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white animate-pulse"></span>
//     </div>
//   );

//   const GuestMobileDrawer = () => {
//     const linkStyles = "font-black text-slate-800 relative block w-max after:content-[''] after:absolute after:left-0 after:bottom-[-2px] after:w-full after:h-[2px] after:bg-slate-800 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left";

//     return (
//       <div className="flex flex-col gap-8 p-8 mt-4 flex-1 h-full">
//         <motion.div variants={itemVariants} className="flex flex-col gap-4">
//           {['home', 'features', 'resources'].map((item) => (
//             <NavLink 
//               key={item} 
//               to={item === 'home' ? '/' : `/${item}`} 
//               className={linkStyles} 
//               onClick={() => setMobileMenuOpen(false)}
//             >
//               {t(`header.${item}`)}
//             </NavLink>
//           ))}
          
//           <a 
//             href="https://subscription.ifaceh.com/subscription" 
//             target="_blank" 
//             rel="noopener noreferrer" 
//             className={`${linkStyles} flex items-center gap-2`} 
//             onClick={() => setMobileMenuOpen(false)}
//           >
//             {t('header.subscription')} <CreditCard size={20} />
//           </a>

//           <NavLink 
//             to="/onboarding-guide" 
//             className={linkStyles} 
//             onClick={() => setMobileMenuOpen(false)}
//           >
//             {t('header.faq')}
//           </NavLink>

//           {/* Contact Link */}
//           <NavLink 
//             to="/contact" 
//             className={linkStyles} 
//             onClick={() => setMobileMenuOpen(false)}
//           >
//             {t('header.contact')}
//           </NavLink>
//         </motion.div>

//         <motion.div variants={itemVariants} className="space-y-4 pt-4 border-t border-slate-50">
//           <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">{t('header.signUp')}</p>
//           <div className="grid gap-3">
//             <a href="https://subscription.ifaceh.com/subscription" className="w-full py-2 bg-slate-50 hover:bg-slate-200 text-slate-700 font-bold rounded-full border border-slate-100 text-center">{t('header.signUpShopkeeper')}</a>
//             <NavLink to="/signup-user" className="w-full py-2 bg-slate-50 hover:bg-slate-200 text-slate-700 font-bold rounded-full border border-slate-100 text-center">{t('header.signUpUser')}</NavLink>
//           </div>
//         </motion.div>

//         <motion.div variants={itemVariants} className="mt-4">
//           <NavLink to="/signin" className="w-full py-2 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-full shadow-md text-center block">
//             {t('header.signIn')}
//           </NavLink>
//         </motion.div>
//       </div>
//     );
//   };

//   const LoggedInMobileDrawer = () => (
//     <div className="flex flex-col gap-8 p-6 mt-4">
//       <motion.div variants={itemVariants} className="flex items-center gap-4 p-3 bg-blue-50/50 rounded-[0.5rem] border border-blue-100/50">
//         <div className="w-9 h-9 rounded-full bg-blue-600  shadow-sm flex items-center justify-center text-white border border-white font-black text-xl">
//           {userName?.charAt(0).toUpperCase()}
//         </div>
//         <div>
//           <p className="text-lg font-black text-slate-900 leading-tight">{userName || 'User'}</p>
//           <span className="text-[8px] font-black text-blue-600 uppercase tracking-widest bg-white px-2 py-0.5 rounded-full border border-blue-100">Online Now</span>
//         </div>
//       </motion.div>

//       <motion.div variants={itemVariants} className="flex flex-col gap-3">
//         <button onClick={() => { setSidebarOpen(true); setMobileMenuOpen(false); }} className="flex items-center gap-4 p-2 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-md shadow-lg shadow-slate-200">
//           <LayoutDashboard size={20} /> {t('header.openDashboard')}
//         </button>
//         <button onClick={handleLogout} className="flex items-center gap-4 p-2 text-red-500 font-bold bg-red-50 hover:bg-red-100 rounded-md">
//           <LogOut size={20} /> {t('header.logout')}
//         </button>
//       </motion.div>
//     </div>
//   );

//   return (
//     <header className="sticky top-0 z-50 bg-white border-b border-slate-100">
//       <nav className="max-w-8xl mx-auto px-4 sm:px-8 py-2.5 sm:py-2 shadow-md flex items-center justify-between">

//         <div className="flex items-center gap-3">
//           {isLoggedIn && (
//             <button
//               onClick={() => setSidebarOpen(true)}
//               className="lg:hidden text-slate-900"
//             >
//               <Menu size={24} />
//             </button>
//           )}

//           {/* Logo always visible */}
//           <div className="flex flex-col items-start gap-0.5">
//             {isLoggedIn ? (
//               <div className="relative group block select-none cursor-default">
//                 <span className="text-sm sm:text-md font-extrabold text-slate-800 tracking-tight transition-colors group-hover:text-slate-900">
//                   Loyalty
//                   <span className="text-blue-500 underline decoration-2 decoration-blue-200 underline-offset-4 group-hover:decoration-blue-400 transition-colors">
//                     Platform
//                   </span>
//                 </span>
//                 <span className="absolute -top-1 -right-2 h-1.5 w-1.5 rounded-full bg-blue-500"></span>
//               </div>
//             ) : (
//               <Link to="/" className="relative group block select-none">
//                 <span className="text-sm sm:text-md font-extrabold text-slate-800 tracking-tight transition-colors group-hover:text-slate-900">
//                   Loyalty
//                   <span className="text-blue-500 underline decoration-2 decoration-blue-200 underline-offset-4 group-hover:decoration-blue-400 transition-colors">
//                     Platform
//                   </span>
//                 </span>
//                 <span className="absolute -top-1 -right-2 h-1.5 w-1.5 rounded-full bg-blue-500 transition-transform group-hover:scale-125"></span>
//               </Link>
//             )}

//             <span className="text-[7px] sm:text-[8px] text-slate-400 tracking-wider uppercase">
//               powered by <span className="font-bold text-slate-500">interface hub</span>
//             </span>
//           </div>
//         </div>

//         {/* Center: Desktop Nav Pill */}
//         <div className="hidden lg:flex items-center bg-slate-100 rounded-full p-0.5 border border-slate-100 ring-4 ring-slate-50/30">
//           {!isLoggedIn && (
//             <>
//               <NavLink to="/" className={navLinkClasses}>{t('header.home')}</NavLink>
//               <NavLink to="/features" className={navLinkClasses}>{t('header.features')}</NavLink>
//               <NavLink to="/resources" className={navLinkClasses}>{t('header.resources')}</NavLink>
//               <a href="https://subscription.ifaceh.com/subscription" target="_blank" rel="noopener noreferrer" className="px-4 py-1.5 text-sm font-bold tracking-tight text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-full transition-colors">
//                 {t('header.subscription')}
//               </a>
//               <NavLink to="/onboarding-guide" className={navLinkClasses}>{t('header.faq')}</NavLink>
//               <NavLink to="/contact" className={navLinkClasses}>{t('header.contact')}</NavLink>
//             </>
//           )}
//         </div>

//         {/* Right Area */}
//         <div className="flex items-center gap-3">
//           <div className="hidden md:block">
//             <LanguageSelector />
//           </div>

//           {/* Desktop Auth */}
//           {!isLoggedIn ? (
//             <div className="hidden lg:flex items-center gap-4 pl-4 border-l border-slate-100">
//               <NavLink to="/signin" className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors">{t('header.signIn')}</NavLink>
//               <div className="relative group">
//                 <button className="bg-slate-900 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-blue-600 transition-all shadow-lg active:scale-95">{t('header.signUp')}</button>
//                 <div className="absolute right-0 mt-3 w-52 bg-white border border-slate-100 rounded-md shadow-2xl py-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-50 ring-1 ring-black/5">
//                   <a href="https://subscription.ifaceh.com/subscription" target="_blank" rel="noopener noreferrer" className="block px-5 py-1.5 text-sm font-bold text-slate-600 hover:bg-blue-50 hover:text-blue-600 border-b border-slate-50">{t('header.signUpShopkeeper')}</a>
//                   <NavLink to="/signup-user" className="block px-5 py-1.5 text-sm font-bold text-slate-600 hover:bg-blue-50 hover:text-blue-600">{t('header.signUpUser')}</NavLink>
//                 </div>
//               </div>
//             </div>
//           ) : (
//             <div className="hidden lg:block relative group">
//               <button className="flex items-center gap-3 pl-2 pr-4 py-0.5 rounded-full border border-slate-50 hover:bg-slate-50 transition-all">
//                 <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-inner shadow-white/20">
//                   {userName?.charAt(0).toUpperCase() || 'U'}
//                 </div>
//                 <span className="text-sm font-bold text-slate-700">{userName}</span>
//                 <FaChevronDown size={10} className="text-slate-400 transition-transform group-hover:rotate-180" />
//               </button>
//               <div className="absolute right-0 mt-2 w-42 bg-white border border-slate-100 rounded-lg shadow-2xl py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-50">
//                 <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 text-sm font-bold text-red-500 hover:bg-red-50 transition-colors">
//                   <LogOut size={14} /> {t('header.logout')}
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* Mobile Toggle Button (Conditional Icons) */}
//           <button 
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
//             className="lg:hidden active:scale-90 transition-transform"
//           >
//             {mobileMenuOpen ? (
//               <div className="w-9 h-9 flex items-center justify-center text-slate-900 border border-slate-200 shadow-sm">
//                 <X size={24} />
//               </div>
//             ) : isLoggedIn ? (
//               <UserOnlineIcon />
//             ) : (
//               <div className="w-9 h-9 flex items-center justify-center text-slate-900">
//                 <List size={24} />
//               </div>
//             )}
//           </button>
//         </div>
//       </nav>

//       {/* Mobile Drawer */}
//         {mobileMenuOpen && (
//           <>
//             <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={() => setMobileMenuOpen(false)}/>
//             <div className="fixed top-0 right-0 h-screen w-[85%] max-w-sm bg-white shadow-md z-50 lg:hidden overflow-y-auto rounded-l-[1rem] border-l border-slate-100 flex flex-col">
//               <div className="px-3 py-2.5 sm:py-2 flex items-center justify-between border-b border-slate-100 shadow-md">
//                 {/* <img src={logo} alt="Logo" className="h-8" /> */}
//                 <div className="flex items-center gap-3 group select-none">
//                   <div className="w-1 h-6 bg-blue-500 rounded-full group-hover:h-8 transition-all duration-300 origin-center"></div>
//                   <div className="flex flex-col -space-y-1">
//                     <span className="text-md font-black text-slate-800 tracking-tight">
//                       Loyalty
//                     </span>
//                     <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-500">
//                       Platform
//                     </span>
//                   </div>
//                 </div>
//                 {/* Language Selector added to Mobile Top */}
//                 <div className="flex items-center gap-2">
//                   <LanguageSelector />
                  
//                   {/* THE CLOSE BUTTON */}
//                   <button 
//                     onClick={() => setMobileMenuOpen(false)} 
//                     className="text-slate-600 transition-colors"
//                   >
//                     <X size={24} />
//                   </button>
//                 </div>
//               </div>
              
//               {isLoggedIn ? <LoggedInMobileDrawer /> : <GuestMobileDrawer />}
//             </div>
//           </>
//         )}
//     </header>
//   );
// }








// import { useState, useEffect, useCallback, useRef } from 'react';
import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { FaChevronDown } from 'react-icons/fa';
import {
  X,
  Menu,
  LayoutDashboard,
  LogOut,
  CreditCard,
  ArrowUpRight,
} from 'lucide-react';
import { useSidebar } from '../../context/SidebarContext';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { API_BASE_URL } from '../../apiConfig';
import { fetchWithAuth } from '../../auth/fetchWithAuth';
import { clearClientSession } from '../../auth/session';
import LanguageSelector from './LanguageSelector';

const LOGOUT_API = `${API_BASE_URL}/api/auth/logout`;
const SUBSCRIPTION_URL = 'https://subscription.ifaceh.com/subscription';

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => localStorage.getItem('isLoggedIn') === 'true'
  );
  const [userName, setUserName] = useState(
    () => localStorage.getItem('name') || ''
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [signUpMenuOpen, setSignUpMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { setSidebarOpen } = useSidebar();
  const { t } = useTranslation();

  const signUpRef = useRef(null);
  const userMenuRef = useRef(null);

  // const clearClientSession = useCallback(() => {
  //   localStorage.clear();
  //   setIsLoggedIn(false);
  //   setUserName('');
  // }, []);

  useEffect(() => {
    let cancelled = false;

    const verifySession = async () => {
      if (localStorage.getItem('isLoggedIn') !== 'true') {
        if (!cancelled) {
          setIsLoggedIn(false);
          setUserName('');
        }
        return;
      }

      try {
        // const res = await fetch(`${API_BASE_URL}/api/auth/current-user`, {
        //   credentials: 'include',
        // });
        const res = await fetchWithAuth(
          `${API_BASE_URL}/api/auth/current-user`
        );
        if (cancelled) return;

        // if (!res.ok) {
        //   clearClientSession();
        //   const path = location.pathname;
        //   const isPrivate =
        //     path.startsWith('/shopkeeper') ||
        //     path.startsWith('/user') ||
        //     path.startsWith('/employee');
        //   if (isPrivate) {
        //     navigate('/signin', { replace: true });
        //   }
        //   return;
        // }

        if (res.status === 401) {
          setIsLoggedIn(false);
          setUserName('');
          return;
        }

        if (!res.ok) {
          // Keep the current client state for 403 and server errors.
          return;
        }

        setIsLoggedIn(true);
        setUserName(localStorage.getItem('name') || '');
      } catch {
        if (!cancelled) {
          setIsLoggedIn(localStorage.getItem('isLoggedIn') === 'true');
          setUserName(localStorage.getItem('name') || '');
        }
      }
    };

    verifySession();

    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        verifySession();
      }
    };
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisible);
    };
  // }, [location, navigate, clearClientSession]);
  }, [location, navigate]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSignUpMenuOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (signUpRef.current && !signUpRef.current.contains(event.target)) {
        setSignUpMenuOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setSignUpMenuOpen(false);
        setUserMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // const handleLogout = async () => {
  //   try {
  //     await fetch(LOGOUT_API, { method: 'POST', credentials: 'include' });
  //   } catch {
  //     // Preserve client cleanup even if network call fails
  //   }
  //   clearClientSession();
  //   setUserMenuOpen(false);
  //   setMobileMenuOpen(false);
  //   navigate('/signin');
  // };
    
  const handleLogout = () => {
    // Invalidate the backend session.
    fetch(LOGOUT_API, {
      method: "POST",
      credentials: "include",
    }).catch((error) => {
      console.error("Backend logout request failed:", error);
    });

    // Clear local session immediately.
    clearClientSession();

    setIsLoggedIn(false);
    setUserName("");

    setUserMenuOpen(false);
    setMobileMenuOpen(false);

    navigate("/signin", { replace: true });
  };

  const navLinkClasses = ({ isActive }) =>
    `px-3.5 py-2 rounded text-xs font-medium transition-colors whitespace-nowrap ${
      isActive
        ? 'bg-blue-50 text-blue-700 font-semibold'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
    }`;

  const guestNavItems = [
    { key: 'home', to: '/' },
    { key: 'features', to: '/features' },
    { key: 'resources', to: '/resources' },
    { key: 'faq', to: '/onboarding-guide' },
    { key: 'contact', to: '/contact' },
  ];

  const userInitial = userName?.trim()?.charAt(0)?.toUpperCase() || 'U';

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xs border-b border-slate-200/80">
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-1 flex items-center justify-between gap-4"
      >
        {/* Left: Sidebar Trigger (Mobile Authenticated) & Brand Mark */}
        <div className="flex items-center gap-3 shrink-0">
          {isLoggedIn && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setSidebarOpen(true);
              }}
              aria-label={t('header.openDashboard')}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
          )}

          <div className="flex flex-col">
            {isLoggedIn ? (
              <div className="inline-flex items-center gap-2 select-none cursor-default">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                <span className="text-base sm:text-base font-bold tracking-tight text-slate-900">
                  Loyalty<span className="text-blue-600">Platform</span>
                </span>
              </div>
            ) : (
              <Link
                to="/"
                className="inline-flex items-center gap-2 group select-none"
              >
                {/* <span className="h-2 w-2 rounded-full bg-blue-600 transition-transform group-hover:scale-125" /> */}
                <span className="text-sm font-bold tracking-tight text-slate-900 group-hover:text-slate-950">
                  Loyalty <span className="text-blue-600">Platform.</span>
                </span>
              </Link>
            )}
            <span className="text-[7px] font-medium tracking-wider uppercase text-slate-400 leading-tight">
              powered by{' '}
              <span className="font-semibold text-slate-500">interface hub</span>
            </span>
          </div>
        </div>

        {/* Center: Desktop Guest Navigation */}
        {!isLoggedIn && (
          <div className="hidden lg:flex items-center gap-1">
            {guestNavItems.slice(0, 3).map((item) => (
              <NavLink key={item.key} to={item.to} className={navLinkClasses}>
                {t(`header.${item.key}`)}
              </NavLink>
            ))}

            <a
              href={SUBSCRIPTION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-colors whitespace-nowrap"
            >
              <span>{t('header.subscription')}</span>
              <ArrowUpRight className="w-3 h-3 text-slate-400" />
            </a>

            {guestNavItems.slice(3).map((item) => (
              <NavLink key={item.key} to={item.to} className={navLinkClasses}>
                {t(`header.${item.key}`)}
              </NavLink>
            ))}
          </div>
        )}

        {/* Right: Locale, Desktop Auth Controls, Mobile Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="hidden md:block">
            <LanguageSelector />
          </div>

          {!isLoggedIn ? (
            <div className="hidden lg:flex items-center gap-2.5 pl-3 border-l border-slate-200">
              <NavLink
                to="/signin"
                className="px-3.5 py-2 rounded text-xs font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100/80 transition-colors whitespace-nowrap"
              >
                {t('header.signIn')}
              </NavLink>

              <div ref={signUpRef} className="relative">
                <button
                  type="button"
                  onClick={() => setSignUpMenuOpen((prev) => !prev)}
                  aria-expanded={signUpMenuOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t('header.signUp')}</span>
                  <FaChevronDown
                    size={10}
                    className={`transition-transform duration-200 ${
                      signUpMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {signUpMenuOpen && (
                    <motion.div
                      role="menu"
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-48 rounded-2xl bg-white border border-slate-200/90 shadow-lg py-1 z-50"
                    >
                      <a
                        role="menuitem"
                        href={SUBSCRIPTION_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setSignUpMenuOpen(false)}
                        className="flex items-center justify-between px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                      >
                        <span>{t('header.signUpShopkeeper')}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                      </a>
                      <div className="my-1 border-t border-slate-100" />
                      <Link
                        role="menuitem"
                        to="/signup-user"
                        onClick={() => setSignUpMenuOpen(false)}
                        className="flex items-center justify-between px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                      >
                        <span>{t('header.signUpUser')}</span>
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ) : (
            <div ref={userMenuRef} className="hidden lg:block relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                aria-expanded={userMenuOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full border border-slate-200 bg-white hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white text-xs font-semibold">
                  {userInitial}
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                </span>
                <span className="text-sm font-medium text-slate-800 max-w-[140px] truncate">
                  {userName || 'User'}
                </span>
                <FaChevronDown
                  size={10}
                  className={`text-slate-400 transition-transform duration-200 ${
                    userMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-48 rounded-xl bg-white border border-slate-200/90 shadow-lg py-1.5 z-50"
                  >
                    <div className="px-3.5 py-2 border-b border-slate-100">
                      <p className="text-xs font-semibold text-slate-900 truncate">
                        {userName || 'User'}
                      </p>
                      <p className="text-[11px] text-emerald-600 font-medium">
                        Online
                      </p>
                    </div>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>{t('header.logout')}</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/35 backdrop-blur-2xs"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              aria-label="Mobile navigation"
              className="fixed top-0 right-0 h-full w-[86%] max-w-sm bg-white border-l border-slate-200 shadow-xl flex flex-col justify-between overflow-y-auto"
            >
              <div>
                {/* Drawer Top Bar */}
                <div className="h-16 px-4 border-b border-slate-200/80 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {/* <span className="h-2 w-2 rounded-full bg-blue-600" /> */}
                    <span className="text-sm font-bold tracking-tight text-slate-900">
                      Loyalty <span className="text-blue-600">Platform.</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <LanguageSelector />
                    <button
                      type="button"
                      onClick={() => setMobileMenuOpen(false)}
                      aria-label="Close navigation menu"
                      className="inline-flex items-center justify-center w-8 h-8 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Drawer Body */}
                {isLoggedIn ? (
                  <div className="p-5 space-y-6">
                    <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-semibold text-base flex items-center justify-center shrink-0">
                        {userInitial}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {userName || 'User'}
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 mt-0.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Online Now
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setSidebarOpen(true);
                        }}
                        className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        <span>{t('header.openDashboard')}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>{t('header.logout')}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-5 space-y-6">
                    <nav
                      aria-label="Mobile guest links"
                      className="flex flex-col gap-1"
                    >
                      {guestNavItems.slice(0, 3).map((item) => (
                        <NavLink
                          key={item.key}
                          to={item.to}
                          onClick={() => setMobileMenuOpen(false)}
                          className={({ isActive }) =>
                            `px-3.5 py-2.5 rounded text-xs font-medium transition-colors ${
                              isActive
                                ? 'bg-blue-50 text-blue-700 font-semibold'
                                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                            }`
                          }
                        >
                          {t(`header.${item.key}`)}
                        </NavLink>
                      ))}

                      <a
                        href={SUBSCRIPTION_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                      >
                        <span className="inline-flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-slate-400" />
                          <span>{t('header.subscription')}</span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                      </a>

                      {guestNavItems.slice(3).map((item) => (
                        <NavLink
                          key={item.key}
                          to={item.to}
                          onClick={() => setMobileMenuOpen(false)}
                          className={({ isActive }) =>
                            `px-3.5 py-2.5 rounded text-xs font-medium transition-colors ${
                              isActive
                                ? 'bg-blue-50 text-blue-700 font-semibold'
                                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                            }`
                          }
                        >
                          {t(`header.${item.key}`)}
                        </NavLink>
                      ))}
                    </nav>

                    <div className="pt-5 border-t border-slate-200/80 space-y-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-1">
                        {t('header.signUp')}
                      </p>
                      <div className="flex flex-col gap-2">
                        <a
                          href={SUBSCRIPTION_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setMobileMenuOpen(false)}
                          className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold transition-colors"
                        >
                          <span>{t('header.signUpShopkeeper')}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                        </a>

                        <Link
                          to="/signup-user"
                          onClick={() => setMobileMenuOpen(false)}
                          className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold transition-colors"
                        >
                          {t('header.signUpUser')}
                        </Link>
                      </div>
                    </div>

                    <div className="pt-2">
                      <Link
                        to="/signin"
                        onClick={() => setMobileMenuOpen(false)}
                        className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold shadow-xs transition-colors"
                      >
                        {t('header.signIn')}
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}