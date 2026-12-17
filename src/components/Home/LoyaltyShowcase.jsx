import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  Coffee,
  UserPlus,
  Cake,
  Crown,
  ShoppingBag,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

const LOYALTY_DEMOS = [
  {
    id: 1,
    key: 'welcome',
    Icon: Zap,
    badgeClass: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/15',
    hoverBorder: 'hover:border-amber-300/90',
  },
  {
    id: 2,
    key: 'daily',
    Icon: Coffee,
    badgeClass: 'bg-orange-50 text-orange-700 ring-1 ring-inset ring-orange-600/15',
    hoverBorder: 'hover:border-orange-300/90',
  },
  {
    id: 3,
    key: 'refer',
    Icon: UserPlus,
    badgeClass: 'bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-600/15',
    hoverBorder: 'hover:border-indigo-300/90',
  },
  {
    id: 4,
    key: 'birthday',
    Icon: Cake,
    badgeClass: 'bg-pink-50 text-pink-700 ring-1 ring-inset ring-pink-600/15',
    hoverBorder: 'hover:border-pink-300/90',
  },
  {
    id: 5,
    key: 'vip',
    Icon: Crown,
    badgeClass: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/15',
    hoverBorder: 'hover:border-amber-300/90',
  },
  {
    id: 6,
    key: 'flash',
    Icon: ShoppingBag,
    badgeClass: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/15',
    hoverBorder: 'hover:border-emerald-300/90',
  },
];

export default function LoyaltyShowcase() {
  const { t } = useTranslation();
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!selectedTemplate) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedTemplate(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedTemplate]);

  const handleScrollStrip = (direction) => {
    const container = scrollRef.current;
    if (!container) return;
    const offset = direction === 'prev' ? -360 : 360;
    container.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const ActiveIcon = selectedTemplate?.Icon;

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-transparent text-slate-900 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header & Strip Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              {t('home.rewardLibrary.title')}
            </h2>
            <p className="text-slate-600 mt-2 text-xs max-w-2xl leading-relaxed">
              {t('home.rewardLibrary.subtitle')}
            </p>
          </div>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
              <span>{t('home.rewardLibrary.scrollHint')}</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleScrollStrip('prev')}
                aria-label="Scroll templates left"
                className="inline-flex items-center justify-center w-8 h-8 rounded border border-slate-200/90 bg-white text-slate-700 shadow-2xs hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollStrip('next')}
                aria-label="Scroll templates right"
                className="inline-flex items-center justify-center w-8 h-8 rounded border border-slate-200/90 bg-white text-slate-700 shadow-2xs hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scroll Cards */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-5 pb-4 no-scrollbar snap-x snap-mandatory"
        >
          {LOYALTY_DEMOS.map((item) => {
            const IconComponent = item.Icon;

            return (
              <motion.article
                key={item.id}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className={`min-w-[295px] sm:min-w-[330px] lg:min-w-[350px] snap-start bg-white border border-slate-200/90 ${item.hoverBorder} p-6 rounded-md shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between shrink-0`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${item.badgeClass}`}
                    >
                      <IconComponent className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
                    </div>

                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-50/90 text-indigo-700 border border-indigo-200/75 text-[11px] font-semibold tracking-wide tabular-nums">
                      {t(`home.loyalty.${item.key}.points`)}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-slate-900 tracking-tight mb-2">
                    {t(`home.loyalty.${item.key}.title`)}
                  </h3>

                  <p className="text-slate-600 text-xs leading-relaxed mb-6">
                    {t(`home.loyalty.${item.key}.desc`)}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setSelectedTemplate(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors cursor-pointer group"
                  >
                    <span>{t('home.rewardLibrary.preview')}</span>
                    <ArrowRight
                      className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Preview Drawer */}
      <AnimatePresence>
        {selectedTemplate && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="showcase-drawer-title"
            className="fixed inset-0 z-[60] flex justify-end"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedTemplate(null)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />

            {/* Drawer Panel */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-[70] h-full w-full max-w-md bg-white border-l border-slate-200/90 shadow-2xl p-6 sm:p-7 overflow-y-auto flex flex-col justify-between"
            >
              <div>
                {/* Drawer Top Bar */}
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-100">
                  <div className="flex items-center gap-3.5 min-w-0">
                    {ActiveIcon && (
                      <div
                        className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${selectedTemplate.badgeClass}`}
                      >
                        <ActiveIcon className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3
                        id="showcase-drawer-title"
                        className="text-md font-bold tracking-tight text-slate-900 truncate"
                      >
                        {t(`home.loyalty.${selectedTemplate.key}.title`)}
                      </h3>
                      <p className="text-xs font-medium text-slate-500 mt-0.5">
                        {t('home.modal.howItWorks')}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedTemplate(null)}
                    aria-label="Close preview drawer"
                    className="inline-flex items-center justify-center w-8 h-8 rounded border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Customer Scan View Preview */}
                <div className="mt-6 rounded-lg bg-slate-50/90 border border-slate-200/85 p-4 mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      {t('home.modal.customerView')}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-700">
                      <Sparkles className="w-3 h-3 text-indigo-600" aria-hidden="true" />
                      <span>Live Preview</span>
                    </span>
                  </div>

                  <div className="rounded-md bg-white p-4 border border-slate-200/80 shadow-card">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center ring-1 ring-inset ring-black/10 shrink-0">
                        LH
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900 truncate">
                          LoyaltyHub Demo Shop
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {t('modal.scanSuccess')}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-md bg-indigo-50/80 border border-indigo-200/75 p-4 text-center">
                      <p className="text-xl font-bold tracking-tight text-indigo-700 tabular-nums">
                        {t(`home.loyalty.${selectedTemplate.key}.points`)}
                      </p>
                      <p className="text-[11px] font-semibold text-indigo-600 tracking-wider mt-1">
                        {t('home.modal.pointsAdded')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Feature Highlights */}
                <div className="rounded-lg bg-slate-50/70 border border-slate-200/75 p-4 mb-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2.5 text-xs text-slate-700">
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">
                        {t('home.modal.features.sms')}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs text-slate-700">
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">
                        {t('home.modal.features.analytics')}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs text-slate-700">
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">
                        {t('home.modal.features.fraud')}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedTemplate(null)}
                  className="w-full inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Hide Scrollbar */}
      <style>
        {`
          .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>
    </section>
  );
}