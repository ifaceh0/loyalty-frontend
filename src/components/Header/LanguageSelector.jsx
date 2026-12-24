import { useEffect, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useTranslation } from "react-i18next";

const LANGUAGES = [
  { code: "en", name: "English", short: "EN" },
  { code: "es", name: "Spanish", short: "ES" },
];

export default function LanguageSelector() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const activeCode = i18n.resolvedLanguage || "en";
  const currentLang =
    LANGUAGES.find((lang) => lang.code === activeCode) || LANGUAGES[0];

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`group inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30 sm:px-3 ${
          open
            ? "border-slate-300 bg-slate-50/90 text-slate-900 ring-2 ring-slate-900/5"
            : "border-slate-200/90 bg-white text-slate-700 shadow-card hover:border-slate-300 hover:bg-slate-50/70 hover:text-slate-900"
        }`}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Select language"
      >
        <Globe
          size={14}
          className={`shrink-0 transition-colors ${
            open ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"
          }`}
          aria-hidden="true"
        />
        <span className="hidden sm:inline">{currentLang.name}</span>
        <span className="sm:hidden font-semibold tracking-wide">{currentLang.short}</span>
        <ChevronDown
          size={13}
          aria-hidden="true"
          className={`shrink-0 text-slate-400 transition-transform duration-150 group-hover:text-slate-600 ${
            open ? "rotate-180 text-slate-600" : ""
          }`}
        />
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close language selector"
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setOpen(false)}
          />
          <div
            role="listbox"
            aria-label="Available languages"
            className="absolute top-full right-0 z-50 mt-2 w-44 origin-top-right rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-dropdown ring-1 ring-black/[0.03]"
          >
            <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Language
            </div>
            <div className="mt-0.5 space-y-0.5">
              {LANGUAGES.map((lang) => {
                const isSelected = activeCode === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => changeLanguage(lang.code)}
                    role="option"
                    aria-selected={isSelected}
                    className={`flex w-full cursor-pointer items-center justify-between rounded px-2.5 py-2 text-left text-xs transition-colors focus-visible:bg-indigo-50 focus-visible:text-indigo-700 focus-visible:outline-none ${
                      isSelected
                        ? "bg-indigo-50/80 font-semibold text-indigo-700"
                        : "font-medium text-slate-700 hover:bg-slate-100/80 hover:text-slate-900"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`inline-flex w-6 justify-center rounded px-1 py-0.5 font-mono text-[10px] font-semibold ${
                          isSelected
                            ? "bg-indigo-100/90 text-indigo-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {lang.short}
                      </span>
                      <span>{lang.name}</span>
                    </span>
                    {isSelected && (
                      <Check size={14} className="shrink-0 text-indigo-600" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}