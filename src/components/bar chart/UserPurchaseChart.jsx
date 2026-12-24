// import React, { useState, useEffect } from "react";
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
// import { useTranslation } from "react-i18next"; 
// import { API_BASE_URL } from '../../apiConfig';
// import { fetchWithAuth } from "../../auth/fetchWithAuth";

// const UserPurchaseChart = () => {
//   const { t } = useTranslation();
//   const [chartData, setChartData] = useState([]);

//   useEffect(() => {
//     const fetchChartData = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         const shopId = localStorage.getItem("id");

//         const response = await fetchWithAuth(
//           `${API_BASE_URL}/api/dashboard/monthly?shopId=${shopId}`, {
//             credentials: "include",
//           });

//         if (!response.ok) throw new Error("Failed to fetch data");

//         const data = await response.json();
//         const currentMonth = new Date().toLocaleString("default", { month: "long" });
//         const currentIndex = data.findIndex((item) => item.month === currentMonth);

//         const rotatedData = [
//           ...data.slice(currentIndex + 1),
//           ...data.slice(0, currentIndex + 1),
//         ];

//         setChartData(rotatedData);
//       } catch (error) {
//         console.error("Error fetching chart data:", error);
//       }
//     };

//     fetchChartData();
//   }, []);

//   return (
//     <section className="mb-6">
//       <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
//         <header className="flex justify-between items-end mb-6">
//           <div>
//             <h3 className="text-lg font-bold text-gray-800 tracking-tight">
//               {t("userPurchaseChart.title")}
//             </h3>
//             <p className="text-xs text-gray-400 uppercase tracking-wider">
//               {t("userPurchaseChart.subtitle")}
//             </p>
//           </div>
//         </header>

//         <div className="h-[280px] w-full">
//           <ResponsiveContainer>
//             <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
//               {/* <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" /> */}
//               <XAxis 
//                 dataKey="month" 
//                 axisLine={false} 
//                 tickLine={false} 
//                 tick={{ fill: "#9ca3af", fontSize: 12 }} 
//                 dy={10}
//               />
//               <YAxis 
//                 axisLine={false} 
//                 tickLine={false} 
//                 tick={{ fill: "#9ca3af", fontSize: 12 }} 
//               />
//               <Tooltip 
//                 cursor={{ fill: '#f8fafc' }}
//                 contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
//               />
//               <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px' }} />
//               <Bar 
//                 dataKey="registeredUsers" 
//                 name={t("userPurchaseChart.registeredUsers")} 
//                 fill="#2563eb"
//                 radius={[4, 4, 0, 0]} 
//                 barSize={24} 
//               />
//               <Bar 
//                 dataKey="visitedUsers" 
//                 name={t("userPurchaseChart.purchaseUsers")} 
//                 fill="#f97316"
//                 radius={[4, 4, 0, 0]} 
//                 barSize={24} 
//               />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default UserPurchaseChart;









import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useTranslation } from "react-i18next";
import { API_BASE_URL } from "../../apiConfig";
import { fetchWithAuth } from "../../auth/fetchWithAuth";

const UserPurchaseChart = () => {
  const { t } = useTranslation();
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const fetchChartData = async () => {
      setLoading(true);
      try {
        const shopId = localStorage.getItem("id");

        const response = await fetchWithAuth(
          `${API_BASE_URL}/api/dashboard/monthly?shopId=${shopId}`,
          {
            credentials: "include",
          },
        );

        if (!response.ok) throw new Error("Failed to fetch data");

        const data = await response.json();
        const rows = Array.isArray(data) ? data : [];
        const currentMonth = new Date().toLocaleString("default", { month: "long" });
        const currentIndex = rows.findIndex((item) => item.month === currentMonth);

        const rotatedData =
          currentIndex >= 0
            ? [...rows.slice(currentIndex + 1), ...rows.slice(0, currentIndex + 1)]
            : rows;

        if (!cancelled) {
          setChartData(rotatedData);
        }
      } catch (error) {
        console.error("Error fetching chart data:", error);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchChartData();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="w-full">
      <header className="mb-5 flex flex-col justify-between gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-end">
        <div>
          <h3 className="text-base font-semibold tracking-tight text-slate-900">
            {t("userPurchaseChart.title")}
          </h3>
          <p className="mt-0.5 text-xs font-medium tracking-wider text-slate-500">
            {t("userPurchaseChart.subtitle")}
          </p>
        </div>
      </header>

      {loading ? (
        <div
          className="flex h-[280px] w-full items-end justify-around gap-3 rounded-lg bg-slate-50/70 px-4 pt-8 pb-4 sm:gap-5"
          aria-busy="true"
          aria-label="Loading user purchase chart"
        >
          {[44, 68, 52, 80, 60, 74, 48, 86, 64, 72, 58, 90].map((heightPct, idx) => (
            <div key={idx} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
              <div
                style={{ height: `${heightPct}%` }}
                className="w-full max-w-[26px] animate-pulse rounded-t-md bg-indigo-100"
              />
              <div className="h-2.5 w-6 animate-pulse rounded bg-slate-200/80" />
            </div>
          ))}
        </div>
      ) : (
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 12, left: -16, bottom: 4 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis
                dataKey="month"
                axisLine={{ stroke: "#E2E8F0" }}
                tickLine={false}
                tick={{ fill: "#64748B", fontSize: 12 }}
                dy={8}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748B", fontSize: 12 }}
                allowDecimals={false}
              />
              <Tooltip
                cursor={{ fill: "#F8FAFC" }}
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "10px",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.1)",
                  padding: "10px 12px",
                }}
              />
              <Legend
                verticalAlign="top"
                align="right"
                iconType="circle"
                wrapperStyle={{ paddingBottom: "16px", fontSize: "12px" }}
              />
              <Bar
                dataKey="registeredUsers"
                name={t("userPurchaseChart.registeredUsers")}
                fill="#4338CA"
                radius={[6, 6, 0, 0]}
                barSize={22}
              />
              <Bar
                dataKey="visitedUsers"
                name={t("userPurchaseChart.purchaseUsers")}
                fill="#EA580C"
                radius={[6, 6, 0, 0]}
                barSize={22}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default UserPurchaseChart;