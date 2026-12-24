import { createElement, lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";

import Layout from "../Layout.jsx";
import PublicLayout from "../layouts/PublicLayout.jsx";
import AuthLayout from "../layouts/AuthLayout.jsx";
import PublicRoute from "../auth/PublicRoute.jsx";

import { routeMetadata } from "./routeMetadata.js";
import {
  EmployeeRouteGroup,
  ShopkeeperRouteGroup,
  UserRouteGroup,
} from "./RoleRouteGroups.jsx";

// Route components are loaded only when their route is visited. This keeps
// dashboards, charts, reports, and form pages out of the initial app bundle.
const Home = lazy(() => import("../components/Home/Home.jsx"));
const Features = lazy(() => import("../components/Features/Features.jsx"));
const Resources = lazy(() => import("../components/Resources/Resources.jsx"));
const Contact = lazy(() => import("../components/Contact/Contact.jsx"));
const ShopkeeperGuide = lazy(() => import("../components/Home/ShopkeeperGuide.jsx"));
const Subscription = lazy(() =>
  import("global-subscription").then((module) => ({ default: module.Subscription })),
);
const PrivacyPolicy = lazy(() => import("../components/policy/PrivacyPolicy.jsx"));
const TermsOfService = lazy(() => import("../components/policy/TermsOfService.jsx"));
const FAQPage = lazy(() => import("../components/policy/FAQPage.jsx"));
const NotFound = lazy(() => import("../components/NotFound/NotFound.jsx"));

const Signin = lazy(() => import("../components/Signin/Signin.jsx"));
const AccountSelection = lazy(() => import("../components/Signin/AccountSelection.jsx"));
const SsoLogin = lazy(() => import("../components/Signin/SsoLogin.jsx"));
const UserSignup = lazy(() => import("../components/Signup/User.jsx"));
const ShopkeeperSignup = lazy(() => import("../components/Signup/Shopkeeper.jsx"));
const EmployeeSignupPage = lazy(() => import("../components/Signup/EmployeeSignupPage.jsx"));
const ForgotPassword = lazy(() => import("../components/Forget_pass/ForgotPassword.jsx"));
const ResetPassword = lazy(() => import("../components/Reset_pass/ResetPassword.jsx"));

const CustomerLookup = lazy(() => import("../components/Customer/CustomerLookup.jsx"));
const QrScanner = lazy(() => import("../components/Customer/QrScanner.jsx"));
const ShopkeeperProfile = lazy(() =>
  import("../components/Shopkeeper_profile/Shopkeeper_profile.jsx"),
);
const SubscriptionDashboard = lazy(() =>
  import("../components/Subscription/SubscriptionDashboard.jsx"),
);
const InviteEmployeePage = lazy(() =>
  import("../components/Employee/InviteEmployeePage.jsx"),
);
const DailyTransactionReport = lazy(() =>
  import("../components/Customer/DailyTransaction.jsx"),
);
const InactiveShopsPage = lazy(() =>
  import("../components/Employee/InactiveShopsPage.jsx"),
);
const AdminSupportInbox = lazy(() =>
  import("../components/Contact/AdminSupportInbox.jsx"),
);
const ShopDetails = lazy(() => import("../components/ShopList/ShopDetails.jsx"));
const UserProfilePage = lazy(() =>
  import("../components/Customer/UserProfilePage.jsx"),
);
const DailyTransactionsPage = lazy(() =>
  import("../components/Customer/DailyTransactionsPage.jsx"),
);
const Shopdashboard = lazy(() =>
  import("../components/Dashboards/Shopdashboard.jsx"),
);
const Userdashboard = lazy(() =>
  import("../components/Dashboards/Userdashboard.jsx"),
);
const EmployeeDashboard = lazy(() =>
  import("../components/Dashboards/EmployeeDashboard.jsx"),
);
const ShopkeeperDashboardOverviewRoute = lazy(() =>
  import("../components/Dashboards/ShopkeeperDashboardOverviewRoute.jsx"),
);
const UserExploreShops = lazy(() => import("../components/ShopList/ExploreShops.jsx"));
const UserProfile = lazy(() => import("../components/User-Profile/User_profile.jsx"));
const UserShopList = lazy(() => import("../components/ShopList/UserShopList.jsx"));
const UserTransactions = lazy(() => import("../components/bar chart/UserTransactions.jsx"));
const ContactUs = lazy(() => import("../components/Contact/Contact.jsx"));
const ShopkeeperSettings = lazy(() =>
  import("../components/Shopkeeper-setting/Shopkeeper_setting.jsx"),
);
const JoinQrPage = lazy(() => import("../components/Customer/JoinQrPage.jsx"));

const routeLoading = (
  <div
    className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-pulse"
    role="status"
    aria-live="polite"
    aria-busy="true"
  >
    <span className="sr-only">Loading view</span>

    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="space-y-2">
        <div className="h-6 w-48 rounded-md bg-brand-subtle" />
        <div className="h-4 w-72 max-w-full rounded-md bg-brand-subtle" />
      </div>
      <div className="h-9 w-32 rounded-lg bg-brand-subtle" />
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="h-28 rounded-xl bg-brand-surface border border-brand-border p-5 space-y-3">
        <div className="h-3.5 w-24 rounded bg-brand-subtle" />
        <div className="h-7 w-32 rounded bg-brand-subtle" />
      </div>
      <div className="h-28 rounded-xl bg-brand-surface border border-brand-border p-5 space-y-3">
        <div className="h-3.5 w-28 rounded bg-brand-subtle" />
        <div className="h-7 w-36 rounded bg-brand-subtle" />
      </div>
      <div className="h-28 rounded-xl bg-brand-surface border border-brand-border p-5 space-y-3 hidden lg:block">
        <div className="h-3.5 w-24 rounded bg-brand-subtle" />
        <div className="h-7 w-28 rounded bg-brand-subtle" />
      </div>
    </div>

    <div className="rounded-xl bg-brand-surface border border-brand-border p-5 space-y-4">
      <div className="h-5 w-40 rounded bg-brand-subtle" />
      <div className="space-y-3">
        <div className="h-10 w-full rounded-lg bg-brand-subtle" />
        <div className="h-10 w-full rounded-lg bg-brand-subtle" />
        <div className="h-10 w-full rounded-lg bg-brand-subtle" />
      </div>
    </div>
  </div>
);

function renderPage(PageComponent) {
  return (
    <Suspense fallback={routeLoading}>
      {createElement(PageComponent)}
    </Suspense>
  );
}

const router = createBrowserRouter([
  // Public website pages share only the public Header and Footer.
  {
    id: "public-layout",
    element: <PublicLayout />,
    children: [
      { id: "home", index: true, element: renderPage(Home), handle: routeMetadata.home },
      { id: "features", path: "/features", element: renderPage(Features), handle: routeMetadata.features },
      { id: "resources", path: "/resources", element: renderPage(Resources), handle: routeMetadata.resources },
      { id: "contact", path: "/contact", element: renderPage(Contact), handle: routeMetadata.contact },
      {
        id: "onboarding-guide",
        path: "/onboarding-guide",
        element: renderPage(ShopkeeperGuide),
        handle: routeMetadata.onboardingGuide,
      },
      {
        id: "subscription",
        path: "/subscription",
        element: renderPage(Subscription),
        handle: routeMetadata.subscription,
      },
      { id: "privacy", path: "/privacy", element: renderPage(PrivacyPolicy), handle: routeMetadata.privacy },
      { id: "terms", path: "/terms", element: renderPage(TermsOfService), handle: routeMetadata.terms },
      { id: "faq", path: "/faq", element: renderPage(FAQPage), handle: routeMetadata.faq },
      { id: "not-found", path: "*", element: renderPage(NotFound) },
    ],
  },

  // Authentication pages retain their existing forms and PublicRoute guard.
  {
    id: "auth-layout",
    element: <AuthLayout />,
    children: [
      {
        id: "sign-in",
        path: "/signin",
        element: (
          <PublicRoute>
            {renderPage(Signin)}
          </PublicRoute>
        ),
        handle: routeMetadata.signIn,
      },
      {
        id: "account-selection",
        path: "/select-account",
        element: renderPage(AccountSelection),
        handle: {
          breadcrumb: "Select Account",
        },
      },
      { id: "sso-login", path: "/sso-login", element: renderPage(SsoLogin), handle: routeMetadata.ssoLogin },
      { id: "user-signup", path: "/signup-user", element: renderPage(UserSignup), handle: routeMetadata.userSignup },
      {
        id: "shopkeeper-signup",
        path: "/signup-shopkeeper",
        element: renderPage(ShopkeeperSignup),
        handle: routeMetadata.shopkeeperSignup,
      },
      {
        id: "employee-signup",
        path: "/employee/signup",
        element: renderPage(EmployeeSignupPage),
        handle: routeMetadata.employeeSignup,
      },
      {
        id: "forgot-password",
        path: "/forgot-password",
        element: renderPage(ForgotPassword),
        handle: routeMetadata.forgotPassword,
      },
      {
        id: "reset-password",
        path: "/reset-password",
        element: renderPage(ResetPassword),
        handle: routeMetadata.resetPassword,
      },
    ],
  },

  // Existing application shell and role guards are unchanged.
  {
    id: "application-layout",
    element: <Layout />,
    children: [
      {
        id: "shopkeeper-route-group",
        path: "shopkeeper",
        element: <ShopkeeperRouteGroup />,
        handle: routeMetadata.shopkeeper,
        children: [
          {
            id: "shopkeeper-customer-lookup",
            path: "customer-lookup",
            element: renderPage(CustomerLookup),
            handle: routeMetadata.customerLookup,
          },
          {
            id: "shopkeeper-qr-scanner",
            path: "qr-scanner",
            element: renderPage(QrScanner),
            handle: routeMetadata.qrScanner,
          },
          {
            id: "shopkeeper-dashboard",
            path: "dashboard",
            element: renderPage(Shopdashboard),
            handle: routeMetadata.shopkeeperDashboard,
            children: [
              { id: "shopkeeper-dashboard-overview", index: true, element: renderPage(ShopkeeperDashboardOverviewRoute), handle: routeMetadata.shopkeeperDashboard },
              { id: "shopkeeper-dashboard-interactions", path: "interactions", element: renderPage(CustomerLookup), handle: routeMetadata.customerLookup },
              { id: "shopkeeper-dashboard-transactions", path: "transactions", element: renderPage(DailyTransactionReport), handle: routeMetadata.dailyTransactionReport },
              { id: "shopkeeper-dashboard-profile", path: "profile", element: renderPage(ShopkeeperProfile), handle: routeMetadata.shopkeeperProfile },
              { id: "shopkeeper-dashboard-settings", path: "settings", element: renderPage(ShopkeeperSettings), handle: routeMetadata.shopkeeperProfile },
              { id: "shopkeeper-dashboard-employees", path: "employees", element: renderPage(InviteEmployeePage), handle: routeMetadata.inviteEmployee },
              { id: "shopkeeper-dashboard-subscription", path: "subscription", element: renderPage(SubscriptionDashboard), handle: routeMetadata.subscriptionDashboard },
              { id: "shopkeeper-dashboard-join-qr", path: "join-qr", element: renderPage(JoinQrPage), handle: routeMetadata.qrScanner },
              { id: "shopkeeper-dashboard-contact", path: "contact", element: renderPage(ContactUs), handle: routeMetadata.contact },
              { id: "shopkeeper-daily-transactions", path: "transactions/:date", element: renderPage(DailyTransactionsPage), handle: routeMetadata.dailyTransactions },
              { id: "shopkeeper-customer-profile", path: "transactions/:date/:userId", element: renderPage(UserProfilePage), handle: routeMetadata.customerProfile },
            ],
          },
          {
            id: "shopkeeper-profile",
            path: "profile",
            element: renderPage(ShopkeeperProfile),
            handle: routeMetadata.shopkeeperProfile,
          },
          {
            id: "shopkeeper-subscription-dashboard",
            path: "subscription-dashboard",
            element: renderPage(SubscriptionDashboard),
            handle: routeMetadata.subscriptionDashboard,
          },
          {
            id: "shopkeeper-invite-employee",
            path: "invite-employee",
            element: renderPage(InviteEmployeePage),
            handle: routeMetadata.inviteEmployee,
          },
          {
            id: "shopkeeper-daily-transaction-report",
            path: "daily-transaction-report",
            element: renderPage(DailyTransactionReport),
            handle: routeMetadata.dailyTransactionReport,
          },
        ],
      },
      {
        id: "user-route-group",
        path: "user",
        element: <UserRouteGroup />,
        handle: routeMetadata.user,
        children: [
          {
            id: "user-dashboard",
            path: "dashboard",
            element: renderPage(Userdashboard),
            handle: routeMetadata.userDashboard,
            // children: [
            //   { id: "user-dashboard-overview", index: true, element: renderPage(UserExploreShops), handle: routeMetadata.userDashboard },
            //   { id: "user-dashboard-profile", path: "profile", element: renderPage(UserProfile), handle: routeMetadata.userDashboard },
            //   { id: "user-dashboard-transactions", path: "transactions", element: renderPage(UserTransactions), handle: routeMetadata.userDashboard },
            //   { id: "user-dashboard-registered-shops", path: "registered-shops", element: renderPage(UserShopList), handle: routeMetadata.userDashboard },
            //   { id: "user-dashboard-contact", path: "contact", element: renderPage(ContactUs), handle: routeMetadata.contact },
            // ],
            children: [
              // Dashboard → Registered Shops
              {
                id: "user-dashboard-overview",
                index: true,
                element: renderPage(UserShopList),
                handle: routeMetadata.userDashboard,
              },

              // Profile
              {
                id: "user-dashboard-profile",
                path: "profile",
                element: renderPage(UserProfile),
                handle: routeMetadata.userDashboard,
              },

              // Transactions
              {
                id: "user-dashboard-transactions",
                path: "transactions",
                element: renderPage(UserTransactions),
                handle: routeMetadata.userDashboard,
              },

              // Explore Shops
              {
                id: "user-dashboard-explore-shops",
                path: "explore-shops",
                element: renderPage(UserExploreShops),
                handle: routeMetadata.userDashboard,
              },

              // Keep the existing registered-shops URL working
              {
                id: "user-dashboard-registered-shops",
                path: "registered-shops",
                element: renderPage(UserShopList),
                handle: routeMetadata.userDashboard,
              },

              // Contact
              {
                id: "user-dashboard-contact",
                path: "contact",
                element: renderPage(ContactUs),
                handle: routeMetadata.contact,
              },
            ],
          },
          {
            id: "user-shop-details",
            path: "dashboard/:shopId",
            element: renderPage(ShopDetails),
            handle: routeMetadata.shopDetails,
          },
        ],
      },
      {
        id: "employee-route-group",
        path: "employee",
        element: <EmployeeRouteGroup />,
        handle: routeMetadata.employee,
        children: [
          {
            id: "employee-inactive-shops",
            path: "inactive-shops",
            element: renderPage(InactiveShopsPage),
            handle: routeMetadata.inactiveShops,
          },
          {
            id: "employee-dashboard",
            path: "dashboard",
            element: renderPage(EmployeeDashboard),
            handle: routeMetadata.employeeDashboard,
            children: [
              { id: "employee-dashboard-overview", index: true, element: renderPage(CustomerLookup), handle: routeMetadata.employeeDashboard },
              { id: "employee-dashboard-inactive-shops", path: "inactive-shops", element: renderPage(InactiveShopsPage), handle: routeMetadata.inactiveShops },
              { id: "employee-dashboard-contact", path: "contact", element: renderPage(ContactUs), handle: routeMetadata.contact },
            ],
          },
        ],
      },
      { id: "support-inbox", path: "support-inbox", element: renderPage(AdminSupportInbox) },
    ],
  },
]);

export default router;