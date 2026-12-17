// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faUser, faHome, faStore, faEnvelope, faExchangeAlt, faChevronRight, faChevronLeft } from "@fortawesome/free-solid-svg-icons";
// import { X, Menu } from "lucide-react";
// import { useTranslation } from "react-i18next";
// import { useSidebar } from "../../context/SidebarContext";
// import User_profile from "../User-Profile/User_profile";
// import ExploreShops from "../ShopList/ExploreShops";
// import UserShopList from "../ShopList/UserShopList";
// import UserTransactions from "../bar chart/UserTransactions";
// import ContactUs from "../Contact/Contact";

// const Userdashboard = () => {
//   const { t } = useTranslation();
//   const navigate = useNavigate();
//   const { sidebarOpen, setSidebarOpen } = useSidebar();
//   const [activeTab, setActiveTab] = useState("user-stats");
//   const [isExpanded, setIsExpanded] = useState(false);

//   const menuItems = [
//     { tab: "user-stats", icon: faHome, label: t("userDashboard.sidebar.dashboard") },
//     { tab: "user_profile", icon: faUser, label: t("userDashboard.sidebar.profile") },
//     { tab: "transactions", icon: faExchangeAlt, label: t("userDashboard.sidebar.transactions") },
//     { tab: "shop", icon: faStore, label: t("userDashboard.sidebar.RegisteredShops") },
//     { tab: "contact_support", icon: faEnvelope, label: t("userDashboard.sidebar.contactUs") },
//   ];

//   return (
//     <div className="flex min-h-screen font-sans text-slate-900">
//       {/* Sidebar */}
//       <aside
//           className={`fixed top-[56px] left-0 bottom-0 z-40 bg-white rounded-r-[0rem] border-r shadow-md transition-all duration-300 ease-in-out
//           ${sidebarOpen ? "translate-x-0 w-[85%] max-w-xs" : "-translate-x-full lg:translate-x-0"} 
//           ${isExpanded ? "lg:w-64" : "lg:w-16"}
//         `}
//       >
//         <div className="flex flex-col h-full p-4">
//           {/* Header Area */}
//           <div className={`flex items-center mb-8 h-10 ${isExpanded || sidebarOpen ? "justify-between" : "justify-center"}`}>
//             {(isExpanded || sidebarOpen) && (
//               <div className="flex items-center gap-3 ml-2 animate-fade-in">
//                 {/* Clean Geometric Ring Emblem */}
//                 <div className="w-8 h-8 rounded-md bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 shadow-sm">
//                   <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
//                   </svg>
//                 </div>
                
//                 {/* Clean Typography Title */}
//                 <span className="font-extrabold text-md text-zinc-900 tracking-tight">
//                   {t("userDashboard.sidebar.title", { defaultValue: "My Rewards" })}
//                 </span>
//               </div>
//             )}
            
//             <button
//               onClick={() => setIsExpanded(!isExpanded)}
//               className={`hidden lg:flex items-center justify-center w-8 h-8 shadow-inner rounded-full bg-slate-100 hover:bg-blue-100 text-slate-500 hover:text-blue-600 transition-all border border-slate-100
//                 ${!isExpanded && !sidebarOpen ? "" : "ml-auto"} 
//               `}
//             >
//               <FontAwesomeIcon icon={isExpanded ? faChevronLeft : faChevronRight} />
//             </button>

//             <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-2 text-slate-500">
//               <X size={24} />
//             </button>
//           </div>

//           {/* Navigation */}
//           <nav className="flex-1 space-y-5 sm:space-y-3 mt-4">
//             {menuItems.map(({ tab, icon, label }) => {
//               const isActive = activeTab === tab;
//               const showText = isExpanded || sidebarOpen;
              
//               return (
//                 <button
//                   key={tab}
//                   onClick={() => {
//                     setActiveTab(tab);
//                     if (sidebarOpen) setSidebarOpen(false);
//                   }}
//                   className={`flex items-center w-full p-3 transition-all group relative
//                     ${isActive 
//                       ? "bg-white text-slate-600 hover:bg-slate-50 hover:text-blue-600" 
//                       : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"}
//                     ${!showText ? "justify-center" : "justify-start"}
//                   `}
//                 >
//                   <FontAwesomeIcon icon={icon} className={`text-lg ${showText ? "mr-4" : ""}`} />
                  
//                   {showText && <span className="font-medium whitespace-nowrap">{label}</span>}

//                   {/* Tooltip for collapsed state */}
//                   {!showText && (
//                     <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-[60]">
//                       {label}
//                     </div>
//                   )}
//                 </button>
//               );
//             })}
//           </nav>
//         </div>
//       </aside>

//       {/* Main Content Area */}
//       <div className={`flex-1 flex flex-col transition-all duration-300 overflow-x-hidden
//         ${isExpanded ? "lg:ml-64" : "lg:ml-20"}
//       `}>
//         <main className="p-4 sm:p-6 overflow-x-hidden w-full">
//           <div>
//             {activeTab === "user-stats" && <ExploreShops />}
//             {activeTab === "user_profile" && <User_profile />}
//             {activeTab === "shop" && <UserShopList />}
//             {activeTab === "transactions" && <UserTransactions />}
//             {activeTab === "contact_support" && <ContactUs />}
//           </div>
//         </main>
//       </div>

//       {/* Mobile Overlay */}
//       {sidebarOpen && (
//         <div
//           className="fixed top-[56px] left-0 right-0 bottom-0 bg-slate-900/20 backdrop-blur-sm z-30 lg:hidden"
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}
//     </div>
//   );
// };

// export default Userdashboard;










// // new route page authenticated

// import React, { useMemo } from "react";
// import {
//   faUser,
//   faHome,
//   faStore,
//   faEnvelope,
//   faExchangeAlt,
// } from "@fortawesome/free-solid-svg-icons";
// import { useTranslation } from "react-i18next";
// import { Outlet, useLocation, useNavigate } from "react-router-dom";
// import { useSidebar } from "../../context/SidebarContext";
// import DashboardFooter from "../Dashboard/DashboardFooter";
// import { ROLE_KEYS } from "../../theme/designTokens";
// import {
//   DashboardSidebar,
//   DashboardHeader,
//   DashboardMobileDrawer,
//   DashboardNavigationList,
//   DashboardPageContainer,
// } from "../Dashboard";

// const Userdashboard = () => {
//   const { t } = useTranslation();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { sidebarOpen, setSidebarOpen } = useSidebar();

//   const menuItems = useMemo(
//     () => [
//       { id: "user-stats", path: "/user/dashboard", icon: faHome, label: t("userDashboard.sidebar.dashboard") },
//       { id: "user_profile", path: "/user/dashboard/profile", icon: faUser, label: t("userDashboard.sidebar.profile") },
//       { id: "transactions", path: "/user/dashboard/transactions", icon: faExchangeAlt, label: t("userDashboard.sidebar.transactions") },
//       { id: "shop", path: "/user/dashboard/registered-shops", icon: faStore, label: t("userDashboard.sidebar.RegisteredShops") },
//       { id: "contact_support", path: "/user/dashboard/contact", icon: faEnvelope, label: t("userDashboard.sidebar.contactUs") },
//     ],
//     [t],
//   );

//   const activeItem =
//     menuItems.find((item) => item.path === location.pathname) ?? menuItems[0];
//   const activePageTitle =
//     activeItem.label ?? t("userDashboard.sidebar.title", { defaultValue: "My Rewards" });

//   const handleNavigate = (item) => {
//     navigate(item.path);
//     setSidebarOpen(false);
//   };

//   return (
//     <div data-role={ROLE_KEYS.USER} className="min-h-screen bg-brand-bg text-slate-900">
//       <DashboardSidebar
//         role={ROLE_KEYS.USER}
//         items={menuItems}
//         activeItem={activeItem.id}
//         onNavigate={handleNavigate}
//         onMobileClose={() => setSidebarOpen(false)}
//         topOffset="0"
//         desktopWidth="16rem"
//         className="hidden lg:flex"
//       />

//       <DashboardMobileDrawer
//         open={sidebarOpen}
//         onClose={() => setSidebarOpen(false)}
//         role={ROLE_KEYS.USER}
//         topOffset="0"
//         zIndex={50}
//       >
//         <DashboardNavigationList
//           items={menuItems}
//           activeItem={activeItem.id}
//           role={ROLE_KEYS.USER}
//           onNavigate={handleNavigate}
//           variant="drawer"
//           ariaLabel="User navigation"
//         />
//       </DashboardMobileDrawer>

//       <DashboardPageContainer
//         sidebarWidthClassName="lg:ml-64"
//         paddingClassName="p-0"
//         className="text-slate-900"
//       >
//         <DashboardHeader
//           title={activePageTitle}
//           subtitle={t("userDashboard.subtitle", {
//             defaultValue: "Track your points, rewards, and enrolled shops",
//           })}
//           role={ROLE_KEYS.USER}
//           onMenuClick={() => setSidebarOpen(true)}
//         />

//         <main className="w-full min-w-0 flex-1 p-4 sm:p-6">
//           <Outlet />
//         </main>
//         <DashboardFooter />
//       </DashboardPageContainer>
//     </div>
//   );
// };

// export default Userdashboard;






import React, { useMemo } from "react";
import {
  faUser,
  faHome,
  faStore,
  faEnvelope,
  faExchangeAlt,
} from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useSidebar } from "../../context/SidebarContext";
import DashboardFooter from "../Dashboard/DashboardFooter";
import { ROLE_KEYS } from "../../theme/designTokens";
import {
  DashboardSidebar,
  DashboardHeader,
  DashboardMobileDrawer,
  DashboardNavigationList,
  DashboardPageContainer,
} from "../Dashboard";

const Userdashboard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarOpen, setSidebarOpen } = useSidebar();

  const menuItems = useMemo(
    () => [
      {
        id: "user-stats",
        path: "/user/dashboard",
        icon: faHome,
        category: t("userDashboard.sidebar.categories.rewards", {
          defaultValue: "Rewards & Shops",
        }),
        label: t("userDashboard.sidebar.dashboard"),
      },
      {
        id: "transactions",
        path: "/user/dashboard/transactions",
        icon: faExchangeAlt,
        category: t("userDashboard.sidebar.categories.rewards", {
          defaultValue: "Rewards & Shops",
        }),
        label: t("userDashboard.sidebar.transactions"),
      },
      // {
      //   id: "shop",
      //   path: "/user/dashboard/registered-shops",
      //   icon: faStore,
      //   category: t("userDashboard.sidebar.categories.rewards", {
      //     defaultValue: "Rewards & Shops",
      //   }),
      //   label: t("userDashboard.sidebar.RegisteredShops"),
      // },
      {
        id: "explore-shops",
        path: "/user/dashboard/explore-shops",
        icon: faStore,
        category: t("userDashboard.sidebar.categories.rewards", {
          defaultValue: "Rewards & Shops",
        }),
        label: t("userDashboard.sidebar.exploreShops", {
          defaultValue: "Explore Shops",
        }),
      },
      {
        id: "user_profile",
        path: "/user/dashboard/profile",
        icon: faUser,
        category: t("userDashboard.sidebar.categories.account", {
          defaultValue: "Account & Support",
        }),
        label: t("userDashboard.sidebar.profile"),
      },
      {
        id: "contact_support",
        path: "/user/dashboard/contact",
        icon: faEnvelope,
        category: t("userDashboard.sidebar.categories.account", {
          defaultValue: "Account & Support",
        }),
        label: t("userDashboard.sidebar.contactUs"),
      },
    ],
    [t],
  );

  const activeItem =
    menuItems.find((item) => item.path === location.pathname) ?? menuItems[0];
  const activePageTitle =
    activeItem.label ?? t("userDashboard.sidebar.title", { defaultValue: "My Rewards" });

  const handleNavigate = (item) => {
    navigate(item.path);
    setSidebarOpen(false);
  };

  return (
    <div data-role={ROLE_KEYS.USER} className="min-h-screen bg-brand-bg text-slate-900">
      <DashboardSidebar
        role={ROLE_KEYS.USER}
        items={menuItems}
        activeItem={activeItem.id}
        onNavigate={handleNavigate}
        onMobileClose={() => setSidebarOpen(false)}
        topOffset="0"
        desktopWidth="16rem"
        className="hidden lg:flex"
      />

      <DashboardMobileDrawer
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        role={ROLE_KEYS.USER}
        topOffset="0"
        zIndex={50}
      >
        <DashboardNavigationList
          items={menuItems}
          activeItem={activeItem.id}
          role={ROLE_KEYS.USER}
          onNavigate={handleNavigate}
          variant="drawer"
          ariaLabel="User navigation"
        />
      </DashboardMobileDrawer>

      <DashboardPageContainer
        sidebarWidthClassName="lg:ml-64"
        paddingClassName="p-0"
        className="text-slate-900"
      >
        <DashboardHeader
          title={activePageTitle}
          subtitle={t("userDashboard.subtitle", {
            defaultValue: "Track your points, rewards, and enrolled shops",
          })}
          role={ROLE_KEYS.USER}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="w-full min-w-0 flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
        <DashboardFooter />
      </DashboardPageContainer>
    </div>
  );
};

export default Userdashboard;