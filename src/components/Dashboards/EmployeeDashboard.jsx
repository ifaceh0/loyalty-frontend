// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { 
//   faChartBar, 
//   faEnvelope, 
//   faStore, 
//   faChevronRight, 
//   faChevronLeft 
// } from "@fortawesome/free-solid-svg-icons";
// import { X } from "lucide-react";
// import { useSidebar } from "../../context/SidebarContext";
// import { useTranslation } from "react-i18next";
// import CustomerLookup from "../Customer/CustomerLookup"; 
// import InactiveShopsPage from "../Employee/InactiveShopsPage";
// import ContactUs from "../Contact/Contact";

// const EmployeeDashboard = () => {
//   const { t } = useTranslation();
//   const navigate = useNavigate();
//   const { sidebarOpen, setSidebarOpen } = useSidebar();

//   const [activeTab, setActiveTab] = useState("customer-lookup");
//   const [isExpanded, setIsExpanded] = useState(false);

//   useEffect(() => {
//     const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
//     const role = localStorage.getItem("role");

//     if (!isLoggedIn || role !== "EMPLOYEE") {
//       navigate("/signin");
//     }
//   }, [navigate]);

//   const menuItems = [
//     {
//       tab: "customer-lookup",
//       icon: faChartBar,
//       label: t("employeeDashboard.sidebar.dashboard") || "Customer Lookup"
//     },
//     {
//       tab: "inactive-shops",
//       icon: faStore,
//       label: t("employeeDashboard.sidebar.inactiveShops") || "Inactive Shops"
//     },
//     {
//       tab: "contact_support",
//       icon: faEnvelope,
//       label: t("employeeDashboard.sidebar.contactUs") || "Contact Us"
//     }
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
//                 {/* Team Session Protection Shield */}
//                 <div className="w-8 h-8 rounded-md bg-indigo-50 border border-indigo-100/70 text-indigo-600 flex items-center justify-center shrink-0">
//                   <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
//                   </svg>
//                 </div>
                
//                 <span className="font-extrabold text-md text-zinc-900 tracking-tight">
//                   {t("employeeDashboard.sidebar.title", { defaultValue: "Workspace" })}
//                 </span>
//               </div>
//             )}
            
//             {/* Desktop Toggle Button */}
//             <button
//               onClick={() => setIsExpanded(!isExpanded)}
//               className={`hidden lg:flex items-center justify-center w-8 h-8 shadow-inner rounded-full bg-slate-100 hover:bg-blue-100 text-slate-500 hover:text-blue-600 transition-all border border-slate-100
//                 ${!isExpanded && !sidebarOpen ? "" : "ml-auto"} 
//               `}
//             >
//               <FontAwesomeIcon icon={isExpanded ? faChevronLeft : faChevronRight} />
//             </button>

//             {/* Mobile Close Button */}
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
                  
//                   {showText && <span className="font-medium whitespace-nowrap text-sm">{label}</span>}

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
//           <div className="min-h-[80vh]">
//             {activeTab === "customer-lookup" && <CustomerLookup />}
//             {activeTab === "inactive-shops" && <InactiveShopsPage />}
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

// export default EmployeeDashboard;









// // new route page authenticated

// import React, { useMemo } from "react";
// import { Outlet, useLocation, useNavigate } from "react-router-dom";
// import {
//   faChartBar,
//   faEnvelope,
//   faStore,
// } from "@fortawesome/free-solid-svg-icons";
// import { useTranslation } from "react-i18next";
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

// const EmployeeDashboard = () => {
//   const { t } = useTranslation();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { sidebarOpen, setSidebarOpen } = useSidebar();

//   const menuItems = useMemo(
//     () => [
//       {
//         id: "customer-lookup",
//         path: "/employee/dashboard",
//         icon: faChartBar,
//         label: t("employeeDashboard.sidebar.dashboard", {
//           defaultValue: "Customer Lookup",
//         }),
//       },
//       {
//         id: "inactive-shops",
//         path: "/employee/dashboard/inactive-shops",
//         icon: faStore,
//         label: t("employeeDashboard.sidebar.inactiveShops", {
//           defaultValue: "Inactive Shops",
//         }),
//       },
//       {
//         id: "contact_support",
//         path: "/employee/dashboard/contact",
//         icon: faEnvelope,
//         label: t("employeeDashboard.sidebar.contactUs", {
//           defaultValue: "Contact Us",
//         }),
//       },
//     ],
//     [t],
//   );

//   const activeItem =
//     menuItems.find((item) => item.path === location.pathname) ?? menuItems[0];
//   const activePageTitle =
//     activeItem.label ??
//     t("employeeDashboard.sidebar.title", { defaultValue: "Employee Workspace" });

//   const handleNavigate = (item) => {
//     navigate(item.path);
//     setSidebarOpen(false);
//   };

//   return (
//     <div data-role={ROLE_KEYS.EMPLOYEE} className="min-h-screen bg-brand-bg text-slate-900">
//       <DashboardSidebar
//         role={ROLE_KEYS.EMPLOYEE}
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
//         role={ROLE_KEYS.EMPLOYEE}
//         topOffset="0"
//         zIndex={50}
//       >
//         <DashboardNavigationList
//           items={menuItems}
//           activeItem={activeItem.id}
//           role={ROLE_KEYS.EMPLOYEE}
//           onNavigate={handleNavigate}
//           variant="drawer"
//           ariaLabel="Employee navigation"
//         />
//       </DashboardMobileDrawer>

//       <DashboardPageContainer
//         sidebarWidthClassName="lg:ml-64"
//         paddingClassName="p-0"
//         className="text-slate-900"
//       >
//         <DashboardHeader
//           title={activePageTitle}
//           subtitle={t("employeeDashboard.subtitle", {
//             defaultValue: "Customer lookup, shop status checks, and support",
//           })}
//           role={ROLE_KEYS.EMPLOYEE}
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

// export default EmployeeDashboard;








import React, { useMemo } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  faChartBar,
  faEnvelope,
  faStore,
} from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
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

const EmployeeDashboard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarOpen, setSidebarOpen } = useSidebar();

  const menuItems = useMemo(
    () => [
      {
        id: "customer-lookup",
        path: "/employee/dashboard",
        icon: faChartBar,
        category: t("employeeDashboard.sidebar.categories.operations", {
          defaultValue: "Operations",
        }),
        label: t("employeeDashboard.sidebar.dashboard", {
          defaultValue: "Customer Lookup",
        }),
      },
      {
        id: "inactive-shops",
        path: "/employee/dashboard/inactive-shops",
        icon: faStore,
        category: t("employeeDashboard.sidebar.categories.operations", {
          defaultValue: "Operations",
        }),
        label: t("employeeDashboard.sidebar.inactiveShops", {
          defaultValue: "Inactive Shops",
        }),
      },
      {
        id: "contact_support",
        path: "/employee/dashboard/contact",
        icon: faEnvelope,
        category: t("employeeDashboard.sidebar.categories.support", {
          defaultValue: "Support",
        }),
        label: t("employeeDashboard.sidebar.contactUs", {
          defaultValue: "Contact Us",
        }),
      },
    ],
    [t],
  );

  const activeItem =
    menuItems.find((item) => item.path === location.pathname) ?? menuItems[0];
  const activePageTitle =
    activeItem.label ??
    t("employeeDashboard.sidebar.title", { defaultValue: "Employee Workspace" });

  const handleNavigate = (item) => {
    navigate(item.path);
    setSidebarOpen(false);
  };

  return (
    <div data-role={ROLE_KEYS.EMPLOYEE} className="min-h-screen bg-brand-bg text-slate-900">
      <DashboardSidebar
        role={ROLE_KEYS.EMPLOYEE}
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
        role={ROLE_KEYS.EMPLOYEE}
        topOffset="0"
        zIndex={50}
      >
        <DashboardNavigationList
          items={menuItems}
          activeItem={activeItem.id}
          role={ROLE_KEYS.EMPLOYEE}
          onNavigate={handleNavigate}
          variant="drawer"
          ariaLabel="Employee navigation"
        />
      </DashboardMobileDrawer>

      <DashboardPageContainer
        sidebarWidthClassName="lg:ml-64"
        paddingClassName="p-0"
        className="text-slate-900"
      >
        <DashboardHeader
          title={activePageTitle}
          subtitle={t("employeeDashboard.subtitle", {
            defaultValue: "Customer lookup, shop status checks, and support",
          })}
          role={ROLE_KEYS.EMPLOYEE}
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

export default EmployeeDashboard;