import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen w-full bg-brand-bg text-brand-text font-sans antialiased selection:bg-brand-soft selection:text-brand-primary">
      <main className="min-h-screen w-full flex flex-col">
        <Outlet />
      </main>
    </div>
  );
}