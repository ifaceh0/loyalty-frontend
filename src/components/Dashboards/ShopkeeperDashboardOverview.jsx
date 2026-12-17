import { useMemo } from "react";
import { Table } from "antd";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  LabelList,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Wallet,
  Award,
  Activity,
  Calendar,
} from "lucide-react";
import UserPurchaseChart from "../bar chart/UserPurchaseChart";

const ShopkeeperDashboardOverview = ({
  t,
  currentYear,
  monthlySalesData = [],
  currencySymbol = "",
  customerComparisonData = [],
  mostVisitorsColumns = [],
  topVisitedUsers = [],
  topRevenueColumns = [],
  topSpendingUsers = [],
  loadingDashboard = false,
}) => {
  const merchantName =
    typeof window !== "undefined" ? localStorage.getItem("name") || "" : "";

  const kpis = useMemo(() => {
    const totalAnnualSales = monthlySalesData.reduce(
      (sum, item) => sum + (Number(item?.sales) || 0),
      0,
    );

    const latestMonth = monthlySalesData[monthlySalesData.length - 1];
    const previousMonth = monthlySalesData[monthlySalesData.length - 2];
    const latestMonthSales = Number(latestMonth?.sales) || 0;
    const prevMonthSales = Number(previousMonth?.sales) || 0;
    const hasMonthDelta =
      monthlySalesData.length >= 2 && (latestMonthSales > 0 || prevMonthSales > 0);
    const salesDeltaPct =
      prevMonthSales > 0
        ? ((latestMonthSales - prevMonthSales) / prevMonthSales) * 100
        : null;

    const latestCustomerBucket =
      customerComparisonData[customerComparisonData.length - 1];
    const totalTrackedCustomers = customerComparisonData.reduce(
      (sum, item) => sum + (Number(item?.customers) || 0),
      0,
    );

    const topSpender = topSpendingUsers[0] || null;
    const topVisitor = topVisitedUsers[0] || null;

    return {
      totalAnnualSales,
      latestMonthLabel: latestMonth?.month || "",
      latestMonthSales,
      hasMonthDelta,
      salesDeltaPct,
      latestCustomerBucket,
      totalTrackedCustomers,
      topSpender,
      topVisitor,
    };
  }, [monthlySalesData, customerComparisonData, topSpendingUsers, topVisitedUsers]);

  const formatAmount = (value) =>
    `${currencySymbol}${Number(value || 0).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <div className="space-y-6 px-2">
      {/* Workspace Overview Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
            {t("shopdashboard.overview.eyebrow", {
              defaultValue: "Business overview",
            })}
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            {merchantName
              ? t("shopdashboard.header.welcomeUser", {
                  name: merchantName,
                  defaultValue: `Good day, ${merchantName}`,
                })
              : t("shopdashboard.header.title", {
                  defaultValue: "Business overview",
                })}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {t("shopdashboard.header.subtitle", {
              defaultValue:
                "Monitor monthly sales, customer growth, and top loyalty members.",
            })}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-medium text-slate-600 shadow-card sm:self-auto">
          <Calendar className="h-3.5 w-3.5 text-indigo-700" aria-hidden="true" />
          <span>
            {t("shopdashboard.overview.reportingPeriod", {
              year: currentYear,
              defaultValue: `Reporting Year · ${currentYear}`,
            })}
          </span>
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {t("shopdashboard.overview.kpiHeading", {
                defaultValue: "Performance summary",
              })}
            </h3>
            <p className="text-xs text-slate-500">
              {t("shopdashboard.overview.kpiSubheading", {
                defaultValue: "Live totals across your loyalty store",
              })}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50/70 px-2.5 py-1 text-xs font-medium text-indigo-800">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
            {t("shopdashboard.overview.liveSync", { defaultValue: "Live metrics" })}
          </span>
        </div>

        {loadingDashboard ? (
          <div
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
            aria-busy="true"
            aria-label="Loading performance summary"
          >
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="rounded-md border border-slate-200/90 bg-white p-5 shadow-card"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="h-3.5 w-24 animate-pulse rounded bg-slate-200/80" />
                  <div className="h-8 w-8 animate-pulse rounded-lg bg-indigo-50" />
                </div>
                <div className="mt-3 h-8 w-32 animate-pulse rounded-md bg-slate-200" />
                <div className="mt-2.5 h-3 w-36 animate-pulse rounded bg-slate-100" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {/* Card 1: 12-Month Sales */}
            <div className="rounded-md border border-slate-200/90 bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover">
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-medium text-slate-500">
                  {t("shopdashboard.monthlySales.title", {
                    defaultValue: "Monthly Sales",
                  })}
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-indigo-50 text-indigo-700">
                  <Wallet className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-xl font-bold tracking-tight text-slate-900">
                {formatAmount(kpis.totalAnnualSales)}
              </p>
              <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                {kpis.hasMonthDelta && kpis.salesDeltaPct !== null ? (
                  <>
                    <span
                      className={`inline-flex items-center gap-0.5 font-semibold ${
                        kpis.salesDeltaPct >= 0 ? "text-emerald-700" : "text-amber-700"
                      }`}
                    >
                      {kpis.salesDeltaPct >= 0 ? (
                        <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <TrendingDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {Math.abs(kpis.salesDeltaPct).toFixed(1)}%
                    </span>
                    <span>
                      {t("shopdashboard.overview.vsPrevMonth", {
                        defaultValue: "vs previous month",
                      })}
                    </span>
                  </>
                ) : (
                  <span>
                    {t("shopdashboard.overview.last12Months", {
                      defaultValue: "Rolling 12-month total",
                    })}
                  </span>
                )}
              </div>
            </div>

            {/* Card 2: Latest Month Revenue */}
            <div className="rounded-md border border-slate-200/90 bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover">
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-medium text-slate-500">
                  {kpis.latestMonthLabel
                    ? t("shopdashboard.overview.latestMonthLabel", {
                        month: kpis.latestMonthLabel,
                        defaultValue: `${kpis.latestMonthLabel} Revenue`,
                      })
                    : t("shopdashboard.overview.currentMonthRevenue", {
                        defaultValue: "Current Month Revenue",
                      })}
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-slate-100 text-slate-700">
                  <Activity className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-xl font-bold tracking-tight text-slate-900">
                {formatAmount(kpis.latestMonthSales)}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                {t("shopdashboard.overview.latestPeriodNote", {
                  defaultValue: "Most recent completed period",
                })}
              </p>
            </div>

            {/* Card 3: Customer Growth Segments */}
            <div className="rounded-md border border-slate-200/90 bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover">
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-medium text-slate-500">
                  {t("shopdashboard.customerComparison.title", {
                    defaultValue: "Customer Growth",
                  })}
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-sky-50 text-sky-700">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-xl font-bold tracking-tight text-slate-900">
                {kpis.totalTrackedCustomers.toLocaleString()}
              </p>
              <p className="mt-2 truncate text-xs text-slate-500">
                {kpis.latestCustomerBucket
                  ? `${kpis.latestCustomerBucket.name}: ${kpis.latestCustomerBucket.customers}`
                  : t("shopdashboard.overview.trackedCustomersNote", {
                      defaultValue: "Across tracked comparison periods",
                    })}
              </p>
            </div>

            {/* Card 4: Top Loyalty Member */}
            <div className="rounded-md border border-slate-200/90 bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover">
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-medium text-slate-500">
                  {t("shopdashboard.cards.topRevenue", {
                    defaultValue: "Top Loyalty Member",
                  })}
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-amber-50 text-amber-700">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 truncate text-xl font-bold tracking-tight text-slate-900">
                {kpis.topSpender
                  ? `${kpis.topSpender.firstName || ""} ${kpis.topSpender.lastName || ""}`.trim() ||
                    kpis.topSpender.email
                  : topVisitedUsers.length > 0
                    ? `${topVisitedUsers.length}`
                    : "—"}
              </p>
              <p className="mt-2 truncate text-xs text-slate-500">
                {kpis.topSpender
                  ? `${formatAmount(kpis.topSpender.totalSpent)} ${t(
                      "shopdashboard.overview.totalSpentLabel",
                      { defaultValue: "total spend" },
                    )}`
                  : kpis.topVisitor
                    ? `${kpis.topVisitor.visitCount} ${t(
                        "shopdashboard.table.visits",
                        { defaultValue: "visits" },
                      )}`
                    : t("shopdashboard.overview.noMemberActivity", {
                        defaultValue: "No member activity recorded yet",
                      })}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Primary Engagement Chart */}
      <section className="rounded-lg border border-slate-200/90 bg-white p-5 shadow-card sm:p-6">
        <UserPurchaseChart />
      </section>

      {/* Financial & Customer Charts Grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Sales Trend Area Chart */}
        <section className="rounded-lg border border-slate-200/90 bg-white p-5 shadow-card sm:p-6 xl:col-span-7">
          <div className="mb-5 flex flex-col justify-between gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                {t("shopdashboard.monthlySales.title")} ({currentYear})
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                {t("shopdashboard.monthlySales.subtitle")}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-800 sm:self-auto">
              <span className="h-2 w-2 rounded-full bg-indigo-600" />
              {t("shopdashboard.monthlySales.sales")} ({currencySymbol})
            </span>
          </div>

          {loadingDashboard ? (
            <div className="flex h-[270px] w-full flex-col justify-end gap-3 rounded-lg bg-slate-50/70 p-4">
              <div className="h-40 w-full animate-pulse rounded-lg bg-indigo-100/50" />
              <div className="grid grid-cols-6 gap-2">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div key={idx} className="h-3 animate-pulse rounded bg-slate-200/80" />
                ))}
              </div>
            </div>
          ) : (
            <div className="h-[270px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={monthlySalesData}
                  margin={{ top: 10, right: 12, left: 0, bottom: 4 }}
                >
                  <defs>
                    <linearGradient id="shopkeeperSalesFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4338CA" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#4338CA" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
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
                    tickFormatter={(val) => `${currencySymbol}${val}`}
                    tick={{ fill: "#64748B", fontSize: 12 }}
                    width={64}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      borderRadius: "10px",
                      border: "1px solid #E2E8F0",
                      boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.1)",
                      padding: "10px 12px",
                    }}
                    formatter={(value) => [
                      `${currencySymbol}${value}`,
                      t("shopdashboard.monthlySales.sales"),
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    stroke="#4338CA"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#shopkeeperSalesFill)"
                    dot={{ r: 3, fill: "#4338CA", strokeWidth: 0 }}
                    activeDot={{
                      r: 5,
                      fill: "#4F46E5",
                      stroke: "#FFFFFF",
                      strokeWidth: 2,
                    }}
                    name={`${t("shopdashboard.monthlySales.sales")} (${currencySymbol})`}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        {/* Customer Comparison Bar Chart */}
        <section className="rounded-lg border border-slate-200/90 bg-white p-5 shadow-card sm:p-6 xl:col-span-5">
          <div className="mb-5 flex flex-col justify-between gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                {t("shopdashboard.customerComparison.title")} ({currentYear})
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                {t("shopdashboard.customerComparison.subtitle")}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 sm:self-auto">
              <span className="h-2 w-2 rounded-full bg-indigo-500" />
              {t("shopdashboard.customerComparison.customers")}
            </span>
          </div>

          {loadingDashboard ? (
            <div className="flex h-[270px] w-full items-end justify-around gap-4 rounded-lg bg-slate-50/70 p-6">
              <div className="h-28 w-10 animate-pulse rounded-t-md bg-indigo-100" />
              <div className="h-44 w-10 animate-pulse rounded-t-md bg-indigo-200/80" />
              <div className="h-36 w-10 animate-pulse rounded-t-md bg-indigo-100" />
              <div className="h-52 w-10 animate-pulse rounded-t-md bg-indigo-200/80" />
            </div>
          ) : (
            <div className="h-[270px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={customerComparisonData}
                  margin={{ top: 24, right: 12, left: -12, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis
                    dataKey="name"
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
                    width={44}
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
                  <Bar
                    dataKey="customers"
                    name={t("shopdashboard.customerComparison.customers")}
                    fill="#4F46E5"
                    barSize={28}
                    radius={[6, 6, 0, 0]}
                  >
                    <LabelList
                      dataKey="growth"
                      position="top"
                      offset={8}
                      formatter={(val) =>
                        `${val >= 0 ? "↑" : "↓"} ${Math.abs(val).toFixed(1)}%`
                      }
                      fill="#64748B"
                      fontSize={11}
                      fontWeight={600}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>
      </div>

      {/* Leaderboard Tables */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className="flex flex-col rounded-lg border border-slate-200/90 bg-white p-5 shadow-card sm:p-6">
          <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3.5">
            <div>
              <h4 className="text-base font-semibold text-slate-900">
                {t("shopdashboard.cards.mostVisitors")}
              </h4>
              <p className="mt-0.5 text-xs text-slate-500">
                {t("shopdashboard.overview.mostVisitorsSubtitle", {
                  defaultValue: "Customers ranked by repeat store visits",
                })}
              </p>
            </div>
            <span className="rounded bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-800">
              {topVisitedUsers.length}
            </span>
          </div>

          {loadingDashboard ? (
            <div className="space-y-3 py-2">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="h-9 w-full animate-pulse rounded-md bg-slate-100" />
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table
                columns={mostVisitorsColumns}
                dataSource={topVisitedUsers}
                pagination={{ pageSize: 5, hideOnSinglePage: true }}
                rowKey="userId"
                size="small"
                scroll={{ x: "max-content" }}
              />
            </div>
          )}
        </section>

        <section className="flex flex-col rounded-lg border border-slate-200/90 bg-white p-5 shadow-card sm:p-6">
          <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3.5">
            <div>
              <h4 className="text-base font-semibold text-slate-900">
                {t("shopdashboard.cards.topRevenue")}
              </h4>
              <p className="mt-0.5 text-xs text-slate-500">
                {t("shopdashboard.overview.topRevenueSubtitle", {
                  defaultValue: "Highest-contributing customers by total spend",
                })}
              </p>
            </div>
            <span className="rounded bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-800">
              {topSpendingUsers.length}
            </span>
          </div>

          {loadingDashboard ? (
            <div className="space-y-3 py-2">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="h-9 w-full animate-pulse rounded-md bg-slate-100" />
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table
                columns={topRevenueColumns}
                dataSource={topSpendingUsers}
                pagination={{ pageSize: 5, hideOnSinglePage: true }}
                rowKey="userId"
                size="small"
                scroll={{ x: "max-content" }}
              />
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ShopkeeperDashboardOverview;