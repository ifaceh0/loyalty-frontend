// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { Table, Card, Col, Row } from "antd";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   LabelList
// } from "recharts";
// import { X } from "lucide-react";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { 
//   faChartBar, 
//   faUser, 
//   faCog, 
//   faUsers, 
//   faEnvelope, 
//   faCreditCard, 
//   faUserTie, 
//   faFileInvoiceDollar,
//   faChevronRight,
//   faChevronLeft,
//   faGift, 
//   faTicketAlt,
//   faQrcode
// } from "@fortawesome/free-solid-svg-icons";
// import { useTranslation } from "react-i18next";

// // Context & Config
// import { useSidebar } from "../../context/SidebarContext";
// import { API_BASE_URL } from '../../apiConfig';
// import { getCurrencySymbol } from "../../utils/currency";
// import { fetchWithAuth } from "../../auth/fetchWithAuth";

// // Tab Components
// import ShopkeeperProfile from "../Shopkeeper_profile/Shopkeeper_profile";
// import Shopkeeper_setting from "../Shopkeeper-setting/Shopkeeper_setting";
// import CustomerLookup from "../Customer/CustomerLookup";
// import SubscriptionDashboard from "../Subscription/SubscriptionDashboard";
// import DailyTransactionReport from "../Customer/DailyTransaction";
// import InviteEmployeePage from "../Employee/InviteEmployeePage";
// import UserPurchaseChart from "../bar chart/UserPurchaseChart";
// import ContactUs from "../Contact/Contact";
// import JoinQrPage from "../Customer/JoinQrPage";

// const Shopdashboard = () => {
//   const { t } = useTranslation();
//   const navigate = useNavigate();
//   const { sidebarOpen, setSidebarOpen } = useSidebar();
  
//   // Sidebar & Tab State
//   const [activeTab, setActiveTab] = useState("user_stats");
//   const [isExpanded, setIsExpanded] = useState(false);

//   // Data States
//   const [totalUsers, setTotalUsers] = useState(0);
//   const [topVisitedUsers, setTopVisitedUsers] = useState([]);
//   const [topSpendingUsers, setTopSpendingUsers] = useState([]);
//   const [monthlySalesData, setMonthlySalesData] = useState([]);
//   const [customerComparisonData, setCustomerComparisonData] = useState([]);

//   const country = localStorage.getItem("country");
//   const currencySymbol = getCurrencySymbol(country);
//   const currentYear = new Date().getFullYear();

//   useEffect(() => {
//     const shopId = localStorage.getItem("id");

//     const loadData = async () => {
//       await Promise.all([
//         fetchDashboardData(shopId),
//         fetchMonthlySales(shopId),
//         fetchCustomerComparison(shopId),
//       ]);
//     };

//     loadData();
//   }, [navigate]);

//   const allowedApps = JSON.parse(localStorage.getItem("allowedApplications") || "[]")
//     .map(a => a.toLowerCase());

//   const hasReferral = allowedApps.includes("referral");
//   const hasCoupon   = allowedApps.includes("coupon");

//   // --- DATA FETCHING FUNCTIONS ---
//   const fetchDashboardData = async (shopId) => {
//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/dashboard/dashboardChat/${shopId}`, {
//         credentials: "include",
//       });
//       if (!res.ok) throw new Error("Unauthorized");
//       const data = await res.json();
//       setTotalUsers(data.totalUsers || 0);
//       setTopVisitedUsers(data.topVisitedUsers || []);
//       setTopSpendingUsers(data.topSpendingUsers || []);
//     } catch (error) {
//       console.error("Error:", error);
//     }
//   };

//   const fetchMonthlySales = async (shopId) => {
//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/dashboard/monthlySales/${shopId}`, {
//         credentials: "include",
//       });
//       if (!res.ok) throw new Error("Unauthorized");
//       const data = await res.json();
//       const sortedData = rotateMonthsToEndWithCurrent(data);
//       const withGrowth = sortedData.map((d, i, arr) => ({
//         ...d,
//         growth: i === 0 ? 0 : d.sales - arr[i - 1].sales
//       }));
//       setMonthlySalesData(withGrowth);
//     } catch (error) {
//       console.error("Error fetching monthly sales data:", error);
//     }
//   };

//   const fetchCustomerComparison = async (shopId) => {
//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/dashboard/customerCount/${shopId}`, {
//         credentials: "include",
//       });
//       if (!res.ok) throw new Error("Unauthorized");
//       const data = await res.json();
//       const formatted = Object.entries(data).map(([key, value], i, arr) => {
//         const prev = i > 0 ? arr[i - 1][1] : value;
//         const growth = prev !== 0 ? ((value - prev) / prev) * 100 : 0;
//         return { name: key, customers: value, growth };
//       });
//       setCustomerComparisonData(formatted);
//     } catch (error) {
//       console.error("Error fetching customer comparison data:", error);
//     }
//   };

//   const rotateMonthsToEndWithCurrent = (rawData) => {
//     const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
//     const currentMonth = new Date().toLocaleString("default", { month: "short" });
//     const currentIndex = monthOrder.indexOf(currentMonth);
//     const rotated = [...monthOrder.slice(currentIndex + 1), ...monthOrder.slice(0, currentIndex + 1)];
//     return rotated.map((month) => ({ month, sales: rawData[month] || 0 }));
//   };

//   // --- TABLE COLUMNS ---
//   const mostVisitorsColumns = [
//     // { title: t("shopdashboard.table.id"), dataIndex: "userId", key: "id" },
//     { title: t("shopdashboard.table.firstName"), dataIndex: "firstName", key: "firstName" },
//     { title: t("shopdashboard.table.lastName"), dataIndex: "lastName", key: "lastName" },
//     { title: t("shopdashboard.table.email"), dataIndex: "email", key: "email" },
//     { title: t("shopdashboard.table.phone"), dataIndex: "phone", key: "phone" },
//     { title: t("shopdashboard.table.visits"), dataIndex: "visitCount", key: "visits" },
//   ];

//   const topRevenueColumns = [
//     // { title: t("shopdashboard.table.id"), dataIndex: "userId", key: "id" },
//     { title: t("shopdashboard.table.firstName"), dataIndex: "firstName", key: "firstName" },
//     { title: t("shopdashboard.table.lastName"), dataIndex: "lastName", key: "lastName" },
//     { title: t("shopdashboard.table.email"), dataIndex: "email", key: "email" },
//     { title: t("shopdashboard.table.phone"), dataIndex: "phone", key: "phone" },
//     {
//       title: t("shopdashboard.table.revenue"),
//       dataIndex: "totalSpent",
//       key: "revenue",
//       render: (amount) => `${currencySymbol}${amount}`,
//     },
//   ];

//   const menuItems = [
//     { tab: "user_stats", icon: faChartBar, label: t("shopdashboard.sidebar.dashboard") },
//     { tab: "interactions", icon: faUsers, label: t("shopdashboard.sidebar.interactions") },
//     { tab: "daily_transaction_report", icon: faFileInvoiceDollar, label: t("shopdashboard.sidebar.transactions") },
//     { tab: "shopkeeper", icon: faUser, label: t("shopdashboard.sidebar.profile") },
//     { tab: "shopkeeper_setting", icon: faCog, label: t("shopdashboard.sidebar.settings") },
//     { tab: "employee_management", icon: faUserTie, label: t("shopdashboard.sidebar.employees") },
//     { tab: "subscription", icon: faCreditCard, label: t("shopdashboard.sidebar.subscription") },
//     { tab: "join_qr", icon: faQrcode, label: t("shopdashboard.sidebar.joinQR") },
//     { tab: "contact_support", icon: faEnvelope, label: t("shopdashboard.sidebar.contactUs") },
//   ];

//   const goToOtherApp = async (appName) => {
//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/auth/generate-transfer-token`, {
//         method: "POST",
//         credentials: "include",
//         headers: { "Content-Type": "application/json" },
//       });

//       if (!res.ok) {
//         const err = await res.json();
//         throw new Error(err.error || "Failed to generate transfer token");
//       }

//       const data = await res.json();
//       const transferToken = data.transferToken;

//       const baseUrl = import.meta.env.VITE_REFERRAL_FRONTEND_URL;
//       // Both Referral and Coupon currently live on the same frontend
//       const targetUrl = `${baseUrl}/sso-login?token=${transferToken}&app=${appName}`;
//       window.location.href = targetUrl;

//     } catch (err) {
//       console.error(err);
//       alert(err.message || "Unable to switch application");
//     }
//   };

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
//           <div className={`flex items-center mb-6 h-10 ${isExpanded || sidebarOpen ? "justify-between" : "justify-center"}`}>
//             {(isExpanded || sidebarOpen) && (
//               <div className="flex items-center gap-2.5 ml-2 animate-fade-in">
//                 <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white shadow-sm shadow-indigo-600/20 shrink-0">
//                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" />
//                   </svg>
//                 </div>
                
//                 <div className="flex flex-col min-w-0">
//                   <span className="font-black text-md text-zinc-900 tracking-tight leading-none">
//                     {t("shopdashboard.sidebar.title", { defaultValue: "LoyaltyHub" })}
//                   </span>
//                   {/* <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mt-0.5 leading-none">
//                     Enterprise
//                   </span> */}
//                 </div>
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

//           {/* Navigation Items */}
//           <nav className="flex-1 space-y-3 sm:space-y-2 mt-2">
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
//                   className={`flex items-center w-full p-2 transition-all group relative
//                     ${isActive 
//                       ? "bg-white text-slate-600 hover:bg-slate-50 hover:text-blue-600" 
//                       : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"}
//                     ${!showText ? "justify-center" : "justify-start"}
//                   `}
//                 >
//                   <FontAwesomeIcon icon={icon} className={`text-lg ${showText ? "mr-4 w-5" : ""}`} />
                  
//                   {showText && <span className="font-small whitespace-nowrap text-sm">{label}</span>}

//                   {!showText && (
//                     <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-[60]">
//                       {label}
//                     </div>
//                   )}
//                 </button>
//               );
//             })}

//             {(hasReferral || hasCoupon) && (
//               <div className={`pt-2 mt-2 border-t border-slate-200 ${!isExpanded && !sidebarOpen ? "px-0" : ""}`}>
//                 {hasReferral && (
//                   <button
//                     onClick={() => goToOtherApp("referral")}
//                     className={`flex items-center w-full p-2 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 transition-all group relative
//                       ${!isExpanded && !sidebarOpen ? "justify-center" : "justify-start"}
//                     `}
//                   >
//                     <FontAwesomeIcon icon={faGift} className={`text-lg ${isExpanded || sidebarOpen ? "mr-4 w-5" : ""}`} />
//                     {(isExpanded || sidebarOpen) && (
//                       <span className="font-small whitespace-nowrap text-sm">Switch to Referral</span>
//                     )}
//                     {!isExpanded && !sidebarOpen && (
//                       <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none z-[60]">
//                         Switch to Referral
//                       </div>
//                     )}
//                   </button>
//                 )}

//                 {hasCoupon && (
//                   <button
//                     onClick={() => goToOtherApp("coupon")}
//                     className={`flex items-center w-full p-2 text-slate-600 hover:bg-orange-50 hover:text-orange-700 transition-all group relative
//                       ${!isExpanded && !sidebarOpen ? "justify-center" : "justify-start"}
//                     `}
//                   >
//                     <FontAwesomeIcon icon={faTicketAlt} className={`text-lg ${isExpanded || sidebarOpen ? "mr-4 w-5" : ""}`} />
//                     {(isExpanded || sidebarOpen) && (
//                       <span className="font-small whitespace-nowrap text-sm">Switch to Coupon</span>
//                     )}
//                     {!isExpanded && !sidebarOpen && (
//                       <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none z-[60]">
//                         Switch to Coupon
//                       </div>
//                     )}
//                   </button>
//                 )}
//               </div>
//             )}
//           </nav>
//         </div>
//       </aside>

//       {/* Main Content Area */}
//       <div className={`flex-1 flex flex-col transition-all duration-300 overflow-x-hidden
//         ${isExpanded ? "lg:ml-64" : "lg:ml-20"}
//       `}>
//         <main className="p-4 sm:p-6 overflow-x-hidden w-full">
//           {activeTab === "user_stats" ? (
//             <div className="space-y-6">
                
//                 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 mb-4 pb-6 border-b border-zinc-200/80">
//                   <div>
//                     <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-0.5">
//                       <span>Operational Command</span>
//                     </div>
//                     <h1 className="text-xl md:text-2xl font-extrabold text-zinc-900 tracking-tight">
//                       {t("shopdashboard.header.title", { defaultValue: "Merchant Command" })}
//                     </h1>
//                     <p className="text-zinc-500 text-xs font-medium mt-0.5">
//                       Monitor live monthly sales, top revenue generators, and customer comparison .
//                     </p>
//                   </div>
                  
//                   {/* Live Session Pill Counter */}
//                   <div className="flex items-center gap-2 bg-white border border-zinc-200 shadow-sm px-4 py-1 rounded-full self-start sm:self-auto">
//                     <span className="relative flex h-2 w-2">
//                       <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
//                       <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
//                     </span>
//                     <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 font-mono">
//                       Terminal Sync Active
//                     </span>
//                   </div>
//                 </div>
                
//                 {/* Top Chart Section */}
//                 <UserPurchaseChart />

//                 {/* Sales Trend Section */}
//                 <section className="mb-8">
//                   <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm transition-all duration-300 hover:shadow-md">
//                     {/* Header Section */}
//                     <div className="flex flex-col mb-8">
//                       <h3 className="text-lg font-bold text-gray-900 tracking-tight">
//                         {t("shopdashboard.monthlySales.title")} ({currentYear})
//                       </h3>
//                       <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mt-1">
//                         {t("shopdashboard.monthlySales.subtitle")}
//                       </p>
//                     </div>

//                     {/* Chart Area */}
//                     <div className="h-[280px] w-full">
//                       <ResponsiveContainer width="100%" height="100%">
//                         <LineChart
//                           data={monthlySalesData}
//                           margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
//                         >
//                           {/* Subtle horizontal grid lines only */}
//                           {/* <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /> */}
                          
//                           <XAxis 
//                             dataKey="month" 
//                             axisLine={false}
//                             tickLine={false}
//                             tick={{ fill: "#9ca3af", fontSize: 11, fontWeight: 500 }}
//                             dy={10}
//                           />
//                           <YAxis 
//                             axisLine={false}
//                             tickLine={false}
//                             tickFormatter={(val) => `${currencySymbol}${val}`} 
//                             tick={{ fill: "#9ca3af", fontSize: 11 }}
//                           />
                          
//                           <Tooltip 
//                             contentStyle={{ 
//                               backgroundColor: "#ffffff", 
//                               borderRadius: "12px", 
//                               border: "none", 
//                               boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
//                               padding: "12px"
//                             }} 
//                             formatter={(value) => [`${currencySymbol}${value}`, t("shopdashboard.monthlySales.sales")]}
//                           />
                          
//                           <Legend 
//                             verticalAlign="top" 
//                             align="right" 
//                             iconType="circle"
//                             wrapperStyle={{ paddingBottom: "25px", fontSize: "12px", fontWeight: 500, color: "#6b7280" }}
//                           />
                          
//                           <Line
//                             type="monotone"
//                             dataKey="sales"
//                             stroke="#f97316"
//                             strokeWidth={3}
//                             dot={false}
//                             activeDot={{ r: 6, fill: "#f97316", stroke: "#fff", strokeWidth: 2 }}
//                             name={`${t("shopdashboard.monthlySales.sales")} (${currencySymbol})`}
//                             animationDuration={1500}
//                           />
//                         </LineChart>
//                       </ResponsiveContainer>
//                     </div>
//                   </div>
//                 </section>

//               <section className="mb-8">
//                 <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm transition-all duration-300 hover:shadow-md">
//                   {/* Header Section */}
//                   <div className="flex flex-col mb-8">
//                     <h3 className="text-lg font-bold text-gray-900 tracking-tight">
//                       {t("shopdashboard.customerComparison.title")} ({currentYear})
//                     </h3>
//                     <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mt-1">
//                       {t("shopdashboard.customerComparison.subtitle")}
//                     </p>
//                   </div>

//                   {/* Chart Area */}
//                   <div className="h-[280px] w-full">
//                     <ResponsiveContainer width="100%" height="100%">
//                       <BarChart 
//                         data={customerComparisonData} 
//                         margin={{ top: 20, right: 10, left: -25, bottom: 0 }}
//                       >
//                         {/* Light horizontal rules only for a modern feel */}
//                         {/* <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /> */}
                        
//                         <XAxis 
//                           dataKey="name" 
//                           axisLine={false}
//                           tickLine={false}
//                           tick={{ fill: "#9ca3af", fontSize: 11, fontWeight: 500 }}
//                           height={40}
//                           // Removed the -45 angle for a cleaner horizontal look if names are short, 
//                           // but kept a slight angle if needed for responsiveness
//                         />
//                         <YAxis 
//                           axisLine={false}
//                           tickLine={false}
//                           tick={{ fill: "#9ca3af", fontSize: 11 }}
//                           allowDecimals={false} 
//                         />
                        
//                         <Tooltip 
//                           cursor={{ fill: '#f8fafc' }}
//                           contentStyle={{ 
//                             backgroundColor: "#ffffff", 
//                             borderRadius: "12px", 
//                             border: "none", 
//                             boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
//                             padding: "12px"
//                           }} 
//                         />
                        
//                         <Legend 
//                           verticalAlign="top" 
//                           align="right" 
//                           iconType="circle"
//                           wrapperStyle={{ paddingBottom: "25px", fontSize: "12px", fontWeight: 500, color: "#6b7280" }}
//                         />
                        
//                         <Bar 
//                           dataKey="customers" 
//                           name={t("shopdashboard.customerComparison.customers")} 
//                           fill="#3b82f6" 
//                           barSize={24} 
//                           radius={[6, 6, 0, 0]} // Fully rounded top
//                         >
//                           <LabelList
//                             dataKey="growth"
//                             position="top"
//                             offset={10}
//                             formatter={(val) => `${val >= 0 ? "↑" : "↓"} ${Math.abs(val).toFixed(1)}%`}
//                             fill="#94a3b8"
//                             fontSize={10}
//                             fontWeight={600}
//                           />
//                         </Bar>
//                       </BarChart>
//                     </ResponsiveContainer>
//                   </div>
//                 </div>
//               </section>
//               {/* Tables Section */}
//               <Row gutter={[24, 24]}>
//                 <Col xs={24} lg={12}>
//                   <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 h-full overflow-x-auto">
//                     <h4 className="text-lg font-bold text-slate-800 mb-6">{t("shopdashboard.cards.mostVisitors")}</h4>
//                     <Table 
//                       columns={mostVisitorsColumns} 
//                       dataSource={topVisitedUsers} 
//                       pagination={{ pageSize: 5 }} 
//                       rowKey="userId" 
//                       size="small" 
//                       className="custom-ant-table"
//                     />
//                   </div>
//                 </Col>
//                 <Col xs={24} lg={12}>
//                   <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 h-full overflow-x-auto">
//                     <h4 className="text-lg font-bold text-slate-800 mb-6">{t("shopdashboard.cards.topRevenue")}</h4>
//                     <Table 
//                       columns={topRevenueColumns} 
//                       dataSource={topSpendingUsers} 
//                       pagination={false} 
//                       rowKey="userId" 
//                       size="small" 
//                       scroll={{ y: 240 }}
//                       className="custom-ant-table"
//                     />
//                   </div>
//                 </Col>
//               </Row>
//             </div>
//           ) : (
//             /* Render Active Tab Components */
//             <div className="w-full">
//               {activeTab === "shopkeeper" && <ShopkeeperProfile />}
//               {activeTab === "shopkeeper_setting" && <Shopkeeper_setting />}
//               {activeTab === "interactions" && <CustomerLookup />}
//               {activeTab === "subscription" && <SubscriptionDashboard />}
//               {activeTab === "employee_management" && <InviteEmployeePage />}
//               {activeTab === "daily_transaction_report" && <DailyTransactionReport />}
//               {activeTab === "join_qr" && <JoinQrPage />}
//               {activeTab === "contact_support" && <ContactUs />}
//             </div>
//           )}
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

// export default Shopdashboard;
















// // new route page authenticated
// import React, { useState, useEffect, useMemo } from "react";
// import { Outlet, useLocation, useNavigate } from "react-router-dom";
// import {
//   faChartBar,
//   faUser,
//   faCog,
//   faUsers,
//   faEnvelope,
//   faCreditCard,
//   faUserTie,
//   faFileInvoiceDollar,
//   faGift,
//   faTicketAlt,
//   faQrcode,
// } from "@fortawesome/free-solid-svg-icons";
// import { AlertCircle, X } from "lucide-react";
// import { useTranslation } from "react-i18next";
// import DashboardFooter from "../Dashboard/DashboardFooter";
// import { useSidebar } from "../../context/SidebarContext";
// import { API_BASE_URL } from "../../apiConfig";
// import { getCurrencySymbol } from "../../utils/currency";
// import { fetchWithAuth } from "../../auth/fetchWithAuth";
// import { ROLE_KEYS } from "../../theme/designTokens";

// import {
//   DashboardSidebar,
//   DashboardHeader,
//   DashboardMobileDrawer,
//   DashboardNavigationList,
//   DashboardPageContainer,
// } from "../Dashboard";

// const Shopdashboard = () => {
//   const { t } = useTranslation();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { sidebarOpen, setSidebarOpen } = useSidebar();

//   const [topVisitedUsers, setTopVisitedUsers] = useState([]);
//   const [topSpendingUsers, setTopSpendingUsers] = useState([]);
//   const [monthlySalesData, setMonthlySalesData] = useState([]);
//   const [customerComparisonData, setCustomerComparisonData] = useState([]);
//   const [loadingDashboard, setLoadingDashboard] = useState(true);
//   const [switchingApp, setSwitchingApp] = useState(null);
//   const [switchError, setSwitchError] = useState("");

//   const country = localStorage.getItem("country");
//   const currencySymbol = getCurrencySymbol(country);
//   const currentYear = new Date().getFullYear();

//   useEffect(() => {
//     const shopId = localStorage.getItem("id");
//     let cancelled = false;

//     const loadData = async () => {
//       setLoadingDashboard(true);
//       await Promise.all([
//         fetchDashboardData(shopId),
//         fetchMonthlySales(shopId),
//         fetchCustomerComparison(shopId),
//       ]);
//       if (!cancelled) {
//         setLoadingDashboard(false);
//       }
//     };

//     loadData();

//     return () => {
//       cancelled = true;
//     };
//   }, [navigate]);

//   const allowedApps = useMemo(() => {
//     try {
//       const parsed = JSON.parse(localStorage.getItem("allowedApplications") || "[]");
//       return Array.isArray(parsed) ? parsed.map((a) => String(a).toLowerCase()) : [];
//     } catch {
//       return [];
//     }
//   }, []);

//   const hasReferral = allowedApps.includes("referral");
//   const hasCoupon = allowedApps.includes("coupon");

//   const fetchDashboardData = async (shopId) => {
//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/dashboard/dashboardChat/${shopId}`, {
//         credentials: "include",
//       });
//       if (!res.ok) throw new Error("Unauthorized");
//       const data = await res.json();
//       setTopVisitedUsers(data.topVisitedUsers || []);
//       setTopSpendingUsers(data.topSpendingUsers || []);
//     } catch (error) {
//       console.error("Error:", error);
//     }
//   };

//   const fetchMonthlySales = async (shopId) => {
//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/dashboard/monthlySales/${shopId}`, {
//         credentials: "include",
//       });
//       if (!res.ok) throw new Error("Unauthorized");
//       const data = await res.json();
//       const sortedData = rotateMonthsToEndWithCurrent(data);
//       const withGrowth = sortedData.map((d, i, arr) => ({
//         ...d,
//         growth: i === 0 ? 0 : d.sales - arr[i - 1].sales,
//       }));
//       setMonthlySalesData(withGrowth);
//     } catch (error) {
//       console.error("Error fetching monthly sales data:", error);
//     }
//   };

//   const fetchCustomerComparison = async (shopId) => {
//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/dashboard/customerCount/${shopId}`, {
//         credentials: "include",
//       });
//       if (!res.ok) throw new Error("Unauthorized");
//       const data = await res.json();
//       const formatted = Object.entries(data).map(([key, value], i, arr) => {
//         const prev = i > 0 ? arr[i - 1][1] : value;
//         const growth = prev !== 0 ? ((value - prev) / prev) * 100 : 0;
//         return { name: key, customers: value, growth };
//       });
//       setCustomerComparisonData(formatted);
//     } catch (error) {
//       console.error("Error fetching customer comparison data:", error);
//     }
//   };

//   const rotateMonthsToEndWithCurrent = (rawData) => {
//     const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
//     const currentMonth = new Date().toLocaleString("default", { month: "short" });
//     const currentIndex = monthOrder.indexOf(currentMonth);
//     const rotated = [...monthOrder.slice(currentIndex + 1), ...monthOrder.slice(0, currentIndex + 1)];
//     return rotated.map((month) => ({ month, sales: rawData[month] || 0 }));
//   };

//   const mostVisitorsColumns = [
//     { title: t("shopdashboard.table.firstName"), dataIndex: "firstName", key: "firstName" },
//     { title: t("shopdashboard.table.lastName"), dataIndex: "lastName", key: "lastName" },
//     { title: t("shopdashboard.table.email"), dataIndex: "email", key: "email" },
//     { title: t("shopdashboard.table.phone"), dataIndex: "phone", key: "phone" },
//     { title: t("shopdashboard.table.visits"), dataIndex: "visitCount", key: "visits" },
//   ];

//   const topRevenueColumns = [
//     { title: t("shopdashboard.table.firstName"), dataIndex: "firstName", key: "firstName" },
//     { title: t("shopdashboard.table.lastName"), dataIndex: "lastName", key: "lastName" },
//     { title: t("shopdashboard.table.email"), dataIndex: "email", key: "email" },
//     { title: t("shopdashboard.table.phone"), dataIndex: "phone", key: "phone" },
//     {
//       title: t("shopdashboard.table.revenue"),
//       dataIndex: "totalSpent",
//       key: "revenue",
//       render: (amount) => `${currencySymbol}${amount}`,
//     },
//   ];

//   const menuItems = [
//     { tab: "user_stats", path: "/shopkeeper/dashboard", icon: faChartBar, label: t("shopdashboard.sidebar.dashboard") },
//     { tab: "interactions", path: "/shopkeeper/dashboard/interactions", icon: faUsers, label: t("shopdashboard.sidebar.interactions") },
//     { tab: "daily_transaction_report", path: "/shopkeeper/dashboard/transactions", icon: faFileInvoiceDollar, label: t("shopdashboard.sidebar.transactions") },
//     { tab: "shopkeeper", path: "/shopkeeper/dashboard/profile", icon: faUser, label: t("shopdashboard.sidebar.profile") },
//     { tab: "shopkeeper_setting", path: "/shopkeeper/dashboard/settings", icon: faCog, label: t("shopdashboard.sidebar.settings") },
//     { tab: "employee_management", path: "/shopkeeper/dashboard/employees", icon: faUserTie, label: t("shopdashboard.sidebar.employees") },
//     { tab: "subscription", path: "/shopkeeper/dashboard/subscription", icon: faCreditCard, label: t("shopdashboard.sidebar.subscription") },
//     { tab: "join_qr", path: "/shopkeeper/dashboard/join-qr", icon: faQrcode, label: t("shopdashboard.sidebar.joinQR") },
//     { tab: "contact_support", path: "/shopkeeper/dashboard/contact", icon: faEnvelope, label: t("shopdashboard.sidebar.contactUs") },
//   ];

//   const sidebarItems = [
//     ...menuItems.map(({ tab, path, icon, label }) => ({ id: tab, path, icon, label })),
//     ...(hasReferral
//       ? [
//           {
//             id: "switch_referral",
//             icon: faGift,
//             disabled: switchingApp === "referral",
//             label:
//               switchingApp === "referral"
//                 ? t("shopdashboard.sidebar.switchingApp", { defaultValue: "Switching..." })
//                 : t("shopdashboard.sidebar.switchReferral", { defaultValue: "Switch to Referral" }),
//           },
//         ]
//       : []),
//     ...(hasCoupon
//       ? [
//           {
//             id: "switch_coupon",
//             icon: faTicketAlt,
//             disabled: switchingApp === "coupon",
//             label:
//               switchingApp === "coupon"
//                 ? t("shopdashboard.sidebar.switchingApp", { defaultValue: "Switching..." })
//                 : t("shopdashboard.sidebar.switchCoupon", { defaultValue: "Switch to Coupon" }),
//           },
//         ]
//       : []),
//   ];

//   const handleSidebarNavigate = (item) => {
//     if (item.id === "switch_referral") {
//       goToOtherApp("referral");
//       return;
//     }
//     if (item.id === "switch_coupon") {
//       goToOtherApp("coupon");
//       return;
//     }
//     navigate(item.path);
//   };

//   const activeMenuItem =
//     menuItems.find((item) => item.path === location.pathname) ||
//     (location.pathname.includes("/daily-transactions/") ? menuItems[2] : null) ||
//     (location.pathname.includes("/user-profile/") ? menuItems[1] : null) ||
//     menuItems[0];
//   const activeTab = activeMenuItem.tab;
//   const activePageTitle = activeMenuItem.label || t("shopdashboard.sidebar.dashboard");

//   const goToOtherApp = async (appName) => {
//     setSwitchError("");
//     setSwitchingApp(appName);
//     try {
//       const res = await fetchWithAuth(`${API_BASE_URL}/api/auth/generate-transfer-token`, {
//         method: "POST",
//         credentials: "include",
//         headers: { "Content-Type": "application/json" },
//       });

//       if (!res.ok) {
//         const err = await res.json();
//         throw new Error(err.error || "Failed to generate transfer token");
//       }

//       const data = await res.json();
//       const transferToken = data.transferToken;

//       const baseUrl = import.meta.env.VITE_REFERRAL_FRONTEND_URL;
//       const targetUrl = `${baseUrl}/sso-login?token=${transferToken}&app=${appName}`;
//       window.location.href = targetUrl;
//     } catch (err) {
//       console.error(err);
//       setSwitchError(err.message || "Unable to switch application");
//       setSwitchingApp(null);
//     }
//   };

//   return (
//     <div data-role={ROLE_KEYS.SHOPKEEPER} className="min-h-screen bg-brand-bg text-slate-900">
//       <DashboardSidebar
//         role={ROLE_KEYS.SHOPKEEPER}
//         items={sidebarItems}
//         activeItem={activeTab}
//         onNavigate={handleSidebarNavigate}
//         onMobileClose={() => setSidebarOpen(false)}
//         topOffset="0"
//         desktopWidth="16rem"
//         className="hidden lg:flex"
//       />

//       <DashboardMobileDrawer
//         open={sidebarOpen}
//         onClose={() => setSidebarOpen(false)}
//         role={ROLE_KEYS.SHOPKEEPER}
//         topOffset="0"
//         zIndex={50}
//       >
//         <DashboardNavigationList
//           items={sidebarItems}
//           activeItem={activeTab}
//           role={ROLE_KEYS.SHOPKEEPER}
//           onNavigate={(item) => {
//             handleSidebarNavigate(item);
//             setSidebarOpen(false);
//           }}
//           variant="drawer"
//           ariaLabel="Shopkeeper navigation"
//         />
//       </DashboardMobileDrawer>

//       <DashboardPageContainer
//         sidebarWidthClassName="lg:ml-64"
//         paddingClassName="p-0"
//         className="text-slate-900"
//       >
//         <DashboardHeader
//           title={activePageTitle}
//           subtitle={t("shopdashboard.subtitle", {
//             defaultValue: "Business operations, customer activity, and loyalty performance",
//           })}
//           role={ROLE_KEYS.SHOPKEEPER}
//           onMenuClick={() => setSidebarOpen(true)}
//         />

//         <main className="w-full min-w-0 flex-1 p-4 sm:p-6">
//           {switchError && (
//             <div
//               role="alert"
//               className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 shadow-card"
//             >
//               <div className="flex min-w-0 items-center gap-2.5">
//                 <AlertCircle size={18} className="shrink-0 text-red-600" aria-hidden="true" />
//                 <span className="truncate font-medium">{switchError}</span>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setSwitchError("")}
//                 className="shrink-0 rounded-lg p-1 text-red-600 transition hover:bg-red-100 hover:text-red-800"
//                 aria-label={t("common.close", { defaultValue: "Dismiss alert" })}
//               >
//                 <X size={16} aria-hidden="true" />
//               </button>
//             </div>
//           )}

//           <Outlet
//             context={{
//               t,
//               currentYear,
//               monthlySalesData,
//               currencySymbol,
//               customerComparisonData,
//               mostVisitorsColumns,
//               topVisitedUsers,
//               topRevenueColumns,
//               topSpendingUsers,
//               loadingDashboard,
//             }}
//           />
//         </main>
//         <DashboardFooter />
//       </DashboardPageContainer>
//     </div>
//   );
// };

// export default Shopdashboard;








import React, { useState, useEffect, useMemo } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  faChartBar,
  faUser,
  faCog,
  faUsers,
  faEnvelope,
  faCreditCard,
  faUserTie,
  faFileInvoiceDollar,
  faGift,
  faTicketAlt,
  faQrcode,
} from "@fortawesome/free-solid-svg-icons";
import { AlertCircle, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import DashboardFooter from "../Dashboard/DashboardFooter";
import { useSidebar } from "../../context/SidebarContext";
import { API_BASE_URL } from "../../apiConfig";
import { getCurrencySymbol } from "../../utils/currency";
import { fetchWithAuth } from "../../auth/fetchWithAuth";
import { ROLE_KEYS } from "../../theme/designTokens";

import {
  DashboardSidebar,
  DashboardHeader,
  DashboardMobileDrawer,
  DashboardNavigationList,
  DashboardPageContainer,
} from "../Dashboard";

const Shopdashboard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarOpen, setSidebarOpen } = useSidebar();

  const [topVisitedUsers, setTopVisitedUsers] = useState([]);
  const [topSpendingUsers, setTopSpendingUsers] = useState([]);
  const [monthlySalesData, setMonthlySalesData] = useState([]);
  const [customerComparisonData, setCustomerComparisonData] = useState([]);
  const [loadingDashboard, setLoadingDashboard] = useState(true);
  const [switchingApp, setSwitchingApp] = useState(null);
  const [switchError, setSwitchError] = useState("");

  const country = localStorage.getItem("country");
  const currencySymbol = getCurrencySymbol(country);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const shopId = localStorage.getItem("id");
    let cancelled = false;

    const loadData = async () => {
      setLoadingDashboard(true);
      await Promise.all([
        fetchDashboardData(shopId),
        fetchMonthlySales(shopId),
        fetchCustomerComparison(shopId),
      ]);
      if (!cancelled) {
        setLoadingDashboard(false);
      }
    };

    loadData();

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const allowedApps = useMemo(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem("allowedApplications") || "[]");
      return Array.isArray(parsed) ? parsed.map((a) => String(a).toLowerCase()) : [];
    } catch {
      return [];
    }
  }, []);

  const hasReferral = allowedApps.includes("referral");
  const hasCoupon = allowedApps.includes("coupon");

  const fetchDashboardData = async (shopId) => {
    try {
      const res = await fetchWithAuth(`${API_BASE_URL}/api/dashboard/dashboardChat/${shopId}`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Unauthorized");
      const data = await res.json();
      setTopVisitedUsers(data.topVisitedUsers || []);
      setTopSpendingUsers(data.topSpendingUsers || []);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const fetchMonthlySales = async (shopId) => {
    try {
      const res = await fetchWithAuth(`${API_BASE_URL}/api/dashboard/monthlySales/${shopId}`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Unauthorized");
      const data = await res.json();
      const sortedData = rotateMonthsToEndWithCurrent(data);
      const withGrowth = sortedData.map((d, i, arr) => ({
        ...d,
        growth: i === 0 ? 0 : d.sales - arr[i - 1].sales,
      }));
      setMonthlySalesData(withGrowth);
    } catch (error) {
      console.error("Error fetching monthly sales data:", error);
    }
  };

  const fetchCustomerComparison = async (shopId) => {
    try {
      const res = await fetchWithAuth(`${API_BASE_URL}/api/dashboard/customerCount/${shopId}`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Unauthorized");
      const data = await res.json();
      const formatted = Object.entries(data).map(([key, value], i, arr) => {
        const prev = i > 0 ? arr[i - 1][1] : value;
        const growth = prev !== 0 ? ((value - prev) / prev) * 100 : 0;
        return { name: key, customers: value, growth };
      });
      setCustomerComparisonData(formatted);
    } catch (error) {
      console.error("Error fetching customer comparison data:", error);
    }
  };

  const rotateMonthsToEndWithCurrent = (rawData) => {
    const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const currentMonth = new Date().toLocaleString("default", { month: "short" });
    const currentIndex = monthOrder.indexOf(currentMonth);
    const rotated = [...monthOrder.slice(currentIndex + 1), ...monthOrder.slice(0, currentIndex + 1)];
    return rotated.map((month) => ({ month, sales: rawData[month] || 0 }));
  };

  const mostVisitorsColumns = [
    { title: t("shopdashboard.table.firstName"), dataIndex: "firstName", key: "firstName" },
    { title: t("shopdashboard.table.lastName"), dataIndex: "lastName", key: "lastName" },
    { title: t("shopdashboard.table.email"), dataIndex: "email", key: "email" },
    { title: t("shopdashboard.table.phone"), dataIndex: "phone", key: "phone" },
    { title: t("shopdashboard.table.visits"), dataIndex: "visitCount", key: "visits" },
  ];

  const topRevenueColumns = [
    { title: t("shopdashboard.table.firstName"), dataIndex: "firstName", key: "firstName" },
    { title: t("shopdashboard.table.lastName"), dataIndex: "lastName", key: "lastName" },
    { title: t("shopdashboard.table.email"), dataIndex: "email", key: "email" },
    { title: t("shopdashboard.table.phone"), dataIndex: "phone", key: "phone" },
    {
      title: t("shopdashboard.table.revenue"),
      dataIndex: "totalSpent",
      key: "revenue",
      render: (amount) => `${currencySymbol}${amount}`,
    },
  ];

  const overviewCategory = t("shopdashboard.sidebar.categories.overview", {
    defaultValue: "Overview & Activity",
  });
  const storeCategory = t("shopdashboard.sidebar.categories.store", {
    defaultValue: "Store & Team",
  });
  const billingSupportCategory = t("shopdashboard.sidebar.categories.billingSupport", {
    defaultValue: "Billing & Support",
  });
  const connectedAppsCategory = t("shopdashboard.sidebar.categories.connectedApps", {
    defaultValue: "Connected Apps",
  });

  const menuItems = [
    {
      tab: "user_stats",
      path: "/shopkeeper/dashboard",
      icon: faChartBar,
      category: overviewCategory,
      label: t("shopdashboard.sidebar.dashboard"),
    },
    {
      tab: "interactions",
      path: "/shopkeeper/dashboard/interactions",
      icon: faUsers,
      category: overviewCategory,
      label: t("shopdashboard.sidebar.interactions"),
    },
    {
      tab: "daily_transaction_report",
      path: "/shopkeeper/dashboard/transactions",
      icon: faFileInvoiceDollar,
      category: overviewCategory,
      label: t("shopdashboard.sidebar.transactions"),
    },
    {
      tab: "shopkeeper",
      path: "/shopkeeper/dashboard/profile",
      icon: faUser,
      category: storeCategory,
      label: t("shopdashboard.sidebar.profile"),
    },
    {
      tab: "shopkeeper_setting",
      path: "/shopkeeper/dashboard/settings",
      icon: faCog,
      category: storeCategory,
      label: t("shopdashboard.sidebar.settings"),
    },
    {
      tab: "employee_management",
      path: "/shopkeeper/dashboard/employees",
      icon: faUserTie,
      category: storeCategory,
      label: t("shopdashboard.sidebar.employees"),
    },
    {
      tab: "join_qr",
      path: "/shopkeeper/dashboard/join-qr",
      icon: faQrcode,
      category: storeCategory,
      label: t("shopdashboard.sidebar.joinQR"),
    },
    {
      tab: "subscription",
      path: "/shopkeeper/dashboard/subscription",
      icon: faCreditCard,
      category: billingSupportCategory,
      label: t("shopdashboard.sidebar.subscription"),
    },
    {
      tab: "contact_support",
      path: "/shopkeeper/dashboard/contact",
      icon: faEnvelope,
      category: billingSupportCategory,
      label: t("shopdashboard.sidebar.contactUs"),
    },
  ];

  const sidebarItems = [
    ...menuItems.map(({ tab, path, icon, label, category }) => ({
      id: tab,
      path,
      icon,
      label,
      category,
    })),
    ...(hasReferral
      ? [
          {
            id: "switch_referral",
            icon: faGift,
            category: connectedAppsCategory,
            disabled: switchingApp === "referral",
            label:
              switchingApp === "referral"
                ? t("shopdashboard.sidebar.switchingApp", { defaultValue: "Switching..." })
                : t("shopdashboard.sidebar.switchReferral", { defaultValue: "Switch to Referral" }),
          },
        ]
      : []),
    ...(hasCoupon
      ? [
          {
            id: "switch_coupon",
            icon: faTicketAlt,
            category: connectedAppsCategory,
            disabled: switchingApp === "coupon",
            label:
              switchingApp === "coupon"
                ? t("shopdashboard.sidebar.switchingApp", { defaultValue: "Switching..." })
                : t("shopdashboard.sidebar.switchCoupon", { defaultValue: "Switch to Coupon" }),
          },
        ]
      : []),
  ];

  const handleSidebarNavigate = (item) => {
    if (item.id === "switch_referral") {
      goToOtherApp("referral");
      return;
    }
    if (item.id === "switch_coupon") {
      goToOtherApp("coupon");
      return;
    }
    navigate(item.path);
  };

  const activeMenuItem =
    menuItems.find((item) => item.path === location.pathname) ||
    (location.pathname.includes("/daily-transactions/") ? menuItems[2] : null) ||
    (location.pathname.includes("/user-profile/") ? menuItems[1] : null) ||
    menuItems[0];
  const activeTab = activeMenuItem.tab;
  const activePageTitle = activeMenuItem.label || t("shopdashboard.sidebar.dashboard");

  const goToOtherApp = async (appName) => {
    setSwitchError("");
    setSwitchingApp(appName);
    try {
      const res = await fetchWithAuth(`${API_BASE_URL}/api/auth/generate-transfer-token`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to generate transfer token");
      }

      const data = await res.json();
      const transferToken = data.transferToken;

      const baseUrl = import.meta.env.VITE_REFERRAL_FRONTEND_URL;
      const targetUrl = `${baseUrl}/sso-login?token=${transferToken}&app=${appName}`;
      window.location.href = targetUrl;
    } catch (err) {
      console.error(err);
      setSwitchError(err.message || "Unable to switch application");
      setSwitchingApp(null);
    }
  };

  return (
    <div data-role={ROLE_KEYS.SHOPKEEPER} className="min-h-screen bg-brand-bg text-slate-900">
      <DashboardSidebar
        role={ROLE_KEYS.SHOPKEEPER}
        items={sidebarItems}
        activeItem={activeTab}
        onNavigate={handleSidebarNavigate}
        onMobileClose={() => setSidebarOpen(false)}
        topOffset="0"
        desktopWidth="16rem"
        className="hidden lg:flex"
      />

      <DashboardMobileDrawer
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        role={ROLE_KEYS.SHOPKEEPER}
        topOffset="0"
        zIndex={50}
      >
        <DashboardNavigationList
          items={sidebarItems}
          activeItem={activeTab}
          role={ROLE_KEYS.SHOPKEEPER}
          onNavigate={(item) => {
            handleSidebarNavigate(item);
            setSidebarOpen(false);
          }}
          variant="drawer"
          ariaLabel="Shopkeeper navigation"
        />
      </DashboardMobileDrawer>

      <DashboardPageContainer
        sidebarWidthClassName="lg:ml-64"
        paddingClassName="p-0"
        className="text-slate-900"
      >
        <DashboardHeader
          title={activePageTitle}
          subtitle={t("shopdashboard.subtitle", {
            defaultValue: "Business operations, customer activity, and loyalty performance",
          })}
          role={ROLE_KEYS.SHOPKEEPER}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="w-full min-w-0 flex-1 p-4 sm:p-6">
          {switchError && (
            <div
              role="alert"
              className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 shadow-card"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <AlertCircle size={18} className="shrink-0 text-red-600" aria-hidden="true" />
                <span className="truncate font-medium">{switchError}</span>
              </div>
              <button
                type="button"
                onClick={() => setSwitchError("")}
                className="shrink-0 rounded-lg p-1 text-red-600 transition hover:bg-red-100 hover:text-red-800"
                aria-label={t("common.close", { defaultValue: "Dismiss alert" })}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          )}

          <Outlet
            context={{
              t,
              currentYear,
              monthlySalesData,
              currencySymbol,
              customerComparisonData,
              mostVisitorsColumns,
              topVisitedUsers,
              topRevenueColumns,
              topSpendingUsers,
              loadingDashboard,
            }}
          />
        </main>
        <DashboardFooter />
      </DashboardPageContainer>
    </div>
  );
};

export default Shopdashboard;