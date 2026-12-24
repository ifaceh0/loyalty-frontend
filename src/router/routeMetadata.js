export const routeMetadata = {
  home: { breadcrumb: "Home" },
  features: { breadcrumb: "Features" },
  resources: { breadcrumb: "Resources" },
  contact: { breadcrumb: "Contact" },
  onboardingGuide: { breadcrumb: "Onboarding Guide" },
  subscription: { breadcrumb: "Subscription" },
  privacy: { breadcrumb: "Privacy Policy" },
  terms: { breadcrumb: "Terms and Conditions" },
  faq: { breadcrumb: "FAQ" },

  signIn: { breadcrumb: "Sign In" },
  accountSelection: { breadcrumb: "Select Account" },
  ssoLogin: { breadcrumb: "SSO Login" },
  userSignup: { breadcrumb: "User Signup" },
  shopkeeperSignup: { breadcrumb: "Shopkeeper Signup" },
  employeeSignup: { breadcrumb: "Employee Signup" },
  forgotPassword: { breadcrumb: "Forgot Password" },
  resetPassword: { breadcrumb: "Reset Password" },

  shopkeeper: { breadcrumb: "Shopkeeper" },
  shopkeeperDashboard: { breadcrumb: "Dashboard" },
  customerLookup: { breadcrumb: "Customer Lookup" },
  qrScanner: { breadcrumb: "QR Scanner" },
  shopkeeperProfile: { breadcrumb: "Profile" },
  subscriptionDashboard: { breadcrumb: "Subscription" },
  inviteEmployee: { breadcrumb: "Employees" },
  dailyTransactionReport: { breadcrumb: "Daily Transaction Report" },
  dailyTransactions: {
    breadcrumb: ({ params } = {}) =>
      params?.date ? `Transactions for ${params.date}` : "Daily Transactions",
  },
  customerProfile: { breadcrumb: "Customer Details" },

  user: { breadcrumb: "User" },
  userDashboard: { breadcrumb: "Dashboard" },
  shopDetails: { breadcrumb: "Shop Details" },

  employee: { breadcrumb: "Employee" },
  employeeDashboard: { breadcrumb: "Dashboard" },
  inactiveShops: { breadcrumb: "Inactive Shops" },
};

export default routeMetadata;