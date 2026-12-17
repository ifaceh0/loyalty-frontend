import React from "react";
import { ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";

const DashboardFooter = ({
  brandName = "Loyalty Platform",
  className = "",
}) => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={`mt-auto w-full border-t border-slate-200/80 bg-white/80 backdrop-blur-xs ${className}`}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
        {/* Left: Brand & Copyright */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
          <span className="font-semibold text-slate-700">{brandName}</span>
          <span className="text-slate-300" aria-hidden="true">
            •
          </span>
          <span>
            © {currentYear}{" "}
            {t("footer.allRightsReserved", {
              defaultValue: "All rights reserved.",
            })}
          </span>
        </div>

        {/* Right: Security Note */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-end">
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
            <ShieldCheck
              className="h-3.5 w-3.5 text-emerald-600"
              aria-hidden="true"
            />
            <span>
              {t("footer.secureSession", { defaultValue: "Secure Session" })}
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default DashboardFooter;