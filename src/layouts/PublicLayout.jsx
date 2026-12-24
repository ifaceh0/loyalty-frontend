// import { Outlet } from "react-router-dom";

// import Header from "../components/Header/Header.jsx";
// import Footer from "../Footer.jsx";

// export default function PublicLayout() {
//   return (
//     <div className="min-h-screen flex flex-col bg-brand-bg text-brand-text font-sans antialiased selection:bg-brand-soft selection:text-brand-primary">
//       <Header />
//       <main className="flex-1 min-w-0 flex flex-col">
//         <Outlet />
//       </main>
//       <Footer />
//     </div>
//   );
// }









import { Outlet } from "react-router-dom";

import Header from "../components/Header/Header.jsx";
import Footer from "../Footer.jsx";
import PublicRoute from "../auth/PublicRoute.jsx";

export default function PublicLayout() {
  return (
    <PublicRoute>
      <div className="min-h-screen flex flex-col bg-brand-bg text-brand-text font-sans antialiased selection:bg-brand-soft selection:text-brand-primary">
        <Header />

        <main className="flex-1 min-w-0 flex flex-col">
          <Outlet />
        </main>

        <Footer />
      </div>
    </PublicRoute>
  );
}