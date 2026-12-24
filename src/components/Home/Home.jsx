import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import CountUp from 'react-countup';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  ChevronLeft,
  ChevronRight,
  Users,
  Store,
  Gift,
  CheckCircle,
  Sparkles,
  ArrowRight,
  Coffee,
  ShoppingBag,
  Utensils,
  Car,
  Heart,
  Gamepad2,
  Smartphone,
  Bell,
  TrendingUp,
  MapPin,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import LoyaltyShowcase from './LoyaltyShowcase';
import { API_BASE_URL } from '../../apiConfig';

import carousel1 from '../../assets/carousel1.jpg';
import carousel2 from '../../assets/carousel2.jpg';
import carousel3 from '../../assets/carousel3.jpg';
import carousel4 from '../../assets/carousel4.jpg';
import carousel5 from '../../assets/carousel5.jpg';

const heroImages = [carousel1, carousel2, carousel3, carousel4, carousel5];

const sectionReveal = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const cardStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const cardItem = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalShops: 0,
    totalUsa: 0,
    totalInd: 0,
  });
  const [loading, setLoading] = useState(true);
  const [statsError, setStatsError] = useState(false);

  const fetchSummary = useCallback(async () => {
    setLoading(true);
    setStatsError(false);
    try {
      const res = await fetch(`${API_BASE_URL}/api/loyalty_homePage/summary`);
      if (!res.ok) {
        throw new Error(`Summary request failed with status ${res.status}`);
      }
      const data = await res.json();
      setStats({
        totalUsers: data.totalUsers || 0,
        totalShops: data.totalShops || 0,
        totalUsa: data.totalUsaTransactionAmount || 0,
        totalInd: data.totalIndiaTransactionAmount || 0,
      });
    } catch (e) {
      console.error(e);
      setStatsError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setCurrentIndex((prev) => (prev === 0 ? heroImages.length - 1 : prev - 1));

  const nextSlide = () =>
    setCurrentIndex((prev) => (prev + 1) % heroImages.length);

  const howItWorksSteps = [
    {
      number: '01',
      icon: CheckCircle,
      title: t('home.howItWorks.steps.0.title'),
      desc: t('home.howItWorks.steps.0.desc'),
      iconWrap: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/15',
    },
    {
      number: '02',
      icon: Store,
      title: t('home.howItWorks.steps.1.title'),
      desc: t('home.howItWorks.steps.1.desc'),
      iconWrap: 'bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-600/15',
    },
    {
      number: '03',
      icon: Gift,
      title: t('home.howItWorks.steps.2.title'),
      desc: t('home.howItWorks.steps.2.desc'),
      iconWrap: 'bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-600/15',
    },
  ];

  const mobileFeatures = [
    {
      icon: Smartphone,
      title: t('home.mobile.features.0.title'),
      desc: t('home.mobile.features.0.desc'),
      iconWrap: 'bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-600/15',
    },
    {
      icon: Bell,
      title: t('home.mobile.features.1.title'),
      desc: t('home.mobile.features.1.desc'),
      iconWrap: 'bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-600/15',
    },
    {
      icon: MapPin,
      title: t('home.mobile.features.2.title'),
      desc: t('home.mobile.features.2.desc'),
      iconWrap: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/15',
    },
    {
      icon: TrendingUp,
      title: t('home.mobile.features.3.title'),
      desc: t('home.mobile.features.3.desc'),
      iconWrap: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/15',
    },
  ];

  const storeCategories = [
    {
      icon: Coffee,
      name: t('home.categories.items.0.name'),
      count: t('home.categories.items.0.count'),
      iconWrap: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/15',
    },
    {
      icon: Utensils,
      name: t('home.categories.items.1.name'),
      count: t('home.categories.items.1.count'),
      iconWrap: 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/15',
    },
    {
      icon: ShoppingBag,
      name: t('home.categories.items.2.name'),
      count: t('home.categories.items.2.count'),
      iconWrap: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/15',
    },
    {
      icon: Car,
      name: t('home.categories.items.3.name'),
      count: t('home.categories.items.3.count'),
      iconWrap: 'bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-600/15',
    },
    {
      icon: Heart,
      name: t('home.categories.items.4.name'),
      count: t('home.categories.items.4.count'),
      iconWrap: 'bg-pink-50 text-pink-700 ring-1 ring-inset ring-pink-600/15',
    },
    {
      icon: Gamepad2,
      name: t('home.categories.items.5.name'),
      count: t('home.categories.items.5.count'),
      iconWrap: 'bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-600/15',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50/80 text-slate-900 antialiased selection:bg-indigo-100 selection:text-indigo-900">
      {/* HERO SECTION */}
      <section className="pt-8 pb-10 sm:pt-12 sm:pb-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 bg-white rounded-lg border border-slate-200/90 shadow-card p-7 sm:p-10 lg:p-12 flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-indigo-50/90 text-indigo-700 border border-indigo-200/75 text-xs font-semibold tracking-wide mb-6">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
                <span>{t('home.hero.badge')}</span>
              </span>

              <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-5">
                {t('home.hero.titleLine1')}{' '}
                <span className="block text-indigo-600 mt-1">
                  {t('home.hero.titleHighlight')}
                </span>
              </h1>

              <p className="text-slate-600 text-sm max-w-lg leading-relaxed mb-8">
                {t('home.hero.description')}
              </p>
            </div>

            <div className="space-y-5 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/signup-user')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer group"
                >
                  <span>{t('home.hero.cta')}</span>
                  <ArrowRight
                    className="w-3 h-3 text-indigo-100 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300 text-xs font-semibold transition-colors"
                >
                  {t('home.howItWorks.title')}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  <span>Instant QR &amp; Rewards</span>
                </span>
                <span className="text-slate-300" aria-hidden="true">•</span>
                <span>Multi-region merchant network</span>
              </div>
            </div>
          </motion.div>

          {/* HERO VISUAL CAROUSEL */}
          <div className="lg:col-span-5 min-h-[340px] sm:min-h-[420px] lg:min-h-[460px] rounded-lg overflow-hidden border border-slate-200/90 bg-slate-900 shadow-card relative group">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                src={heroImages[currentIndex]}
                alt={`${t('home.hero.titleLine1')} ${currentIndex + 1}`}
                initial={{ opacity: 0.35, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.35 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent pointer-events-none" />

            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/95 hover:bg-white text-slate-800 border border-slate-200/70 shadow-sm flex items-center justify-center transition-all opacity-90 hover:opacity-100 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/95 hover:bg-white text-slate-800 border border-slate-200/70 shadow-sm flex items-center justify-center transition-all opacity-90 hover:opacity-100 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                {heroImages.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrentIndex(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      currentIndex === i
                        ? 'w-7 bg-white'
                        : 'w-2 bg-white/45 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>

              <span className="px-2.5 py-0.5 rounded-md bg-slate-950/70 backdrop-blur-xs border border-white/10 text-white text-xs font-medium tabular-nums">
                {currentIndex + 1} / {heroImages.length}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SUMMARY METRICS STRIP */}
      <section className="pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {statsError && (
            <div
              role="alert"
              className="mb-4 flex items-center justify-between gap-3 rounded-md border border-amber-200/90 bg-amber-50/90 px-4 py-3 text-xs text-amber-950 shadow-2xs"
            >
              <span className="font-medium">
                Unable to refresh live platform metrics right now.
              </span>
              <button
                type="button"
                onClick={fetchSummary}
                className="inline-flex items-center gap-1.5 rounded-full bg-white border border-amber-300/80 px-3 py-1 text-xs font-semibold text-amber-950 hover:bg-amber-100/60 transition-colors cursor-pointer shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Retry</span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {/* Total Users */}
            <div className="bg-white rounded-md border border-slate-200/90 p-6 shadow-card hover:border-slate-300 transition-colors">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {t('home.stats.items.0.label')}
                </span>
                <div className="w-9 h-9 rounded bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-600/15 flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>
              <div className="text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                {loading ? (
                  <span className="inline-block h-8 w-24 rounded-md bg-slate-100 animate-pulse" />
                ) : (
                  <CountUp end={stats.totalUsers} separator="," duration={1.1} />
                )}
              </div>
              <p className="mt-2 text-xs text-slate-500">Enrolled loyalty members</p>
            </div>

            {/* Total Shops */}
            <div className="bg-white rounded-md border border-slate-200/90 p-6 shadow-card hover:border-slate-300 transition-colors">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {t('home.stats.items.1.label')}
                </span>
                <div className="w-9 h-9 rounded bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/15 flex items-center justify-center shrink-0">
                  <Store className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>
              <div className="text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                {loading ? (
                  <span className="inline-block h-8 w-24 rounded-md bg-slate-100 animate-pulse" />
                ) : (
                  <CountUp end={stats.totalShops} separator="," duration={1.1} />
                )}
              </div>
              <p className="mt-2 text-xs text-slate-500">Participating partner locations</p>
            </div>

            {/* Regional Transaction Volume */}
            <div className="sm:col-span-2 bg-slate-900 text-white rounded-md border border-slate-800 p-6 shadow-card flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                  {t('home.stats.items.2.label')}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-slate-200">
                  <Globe className="w-3.5 h-3.5 text-indigo-300 shrink-0" aria-hidden="true" />
                  <span>Global Volume</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-1">
                <div>
                  <span className="block text-xs font-medium text-slate-400 mb-1">
                    USA
                  </span>
                  <div className="text-xl font-bold tracking-tight text-white tabular-nums">
                    {loading ? (
                      <span className="inline-block h-7 w-28 rounded-md bg-slate-800 animate-pulse" />
                    ) : (
                      `$${new Intl.NumberFormat().format(stats.totalUsa)}`
                    )}
                  </div>
                </div>

                <div className="border-l border-slate-800 pl-6">
                  <span className="block text-xs font-medium text-slate-400 mb-1">
                    IND
                  </span>
                  <div className="text-xl font-bold tracking-tight text-white tabular-nums">
                    {loading ? (
                      <span className="inline-block h-7 w-28 rounded-md bg-slate-800 animate-pulse" />
                    ) : (
                      `₹${new Intl.NumberFormat().format(stats.totalInd)}`
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <motion.section
        id="how-it-works"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionReveal}
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 sm:mb-10">
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              {t('home.howItWorks.title')}
            </h2>
            <div className="mt-2.5 h-1 w-12 rounded-full bg-indigo-600" />
          </div>

          <motion.div
            variants={cardStagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {howItWorksSteps.map((step) => {
              const IconComponent = step.icon;
              return (
                <motion.div
                  key={step.number}
                  variants={cardItem}
                  className="rounded-md bg-slate-50/70 border border-slate-200/85 p-6 flex flex-col justify-between hover:bg-white hover:border-slate-300 hover:shadow-card-hover transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`w-10 h-10 rounded flex items-center justify-center ${step.iconWrap}`}
                      >
                        <IconComponent className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
                      </div>
                      <span className="rounded bg-white border border-slate-200/80 px-2 py-0.5 font-mono text-xs font-semibold text-slate-500 tabular-nums">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="text-sm font-semibold text-slate-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* MOBILE APP FEATURES */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionReveal}
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 sm:mb-10">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-2">
              {t('home.mobile.title')}
            </h2>
            <p className="text-xs text-slate-600 max-w-3xl leading-relaxed">
              {t('home.mobile.subtitle')}
            </p>
          </div>

          <motion.div
            variants={cardStagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {mobileFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  variants={cardItem}
                  className="rounded-md bg-white border border-slate-200/90 p-6 shadow-card hover:border-slate-300 hover:shadow-card-hover transition-all"
                >
                  <div
                    className={`w-10 h-10 rounded flex items-center justify-center mb-5 ${feature.iconWrap}`}
                  >
                    <IconComponent className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* PARTNER STORE CATEGORIES */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionReveal}
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 sm:mb-10">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-2">
              {t('home.categories.title')}
            </h2>
            <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
              {t('home.categories.subtitle')}
            </p>
          </div>

          <motion.div
            variants={cardStagger}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {storeCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <motion.div
                  key={index}
                  variants={cardItem}
                  className="rounded-md bg-slate-50/70 border border-slate-200/85 p-5 flex flex-col items-center text-center hover:bg-white hover:border-slate-300 hover:shadow-card-hover transition-all"
                >
                  <div
                    className={`w-11 h-11 rounded flex items-center justify-center mb-3.5 ${category.iconWrap}`}
                  >
                    <IconComponent className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                    {category.name}
                  </h3>
                  <span className="mt-2.5 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white text-slate-600 border border-slate-200/85 tabular-nums">
                    {category.count}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* LOYALTY SHOWCASE */}
      <section className="border-t border-slate-200/80 bg-slate-50/80">
        <LoyaltyShowcase />
      </section>

      {/* FINAL CTA */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionReveal}
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          <div className="rounded-2xl bg-slate-50/90 border border-slate-200/90 shadow-card px-6 py-10 sm:px-12 sm:py-14 text-center">
            <div className="max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-indigo-200/75 text-indigo-700 text-xs font-semibold tracking-wide mb-5 shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
                <span>{t('home.finalCTA.topTitle')}</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mb-4">
                {t('home.finalCTA.title')}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-8">
                {t('home.finalCTA.subtitle')}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/signup-user')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer group"
                >
                  <span>{t('home.finalCTA.userCTA')}</span>
                  <ArrowRight
                    className="w-3 h-3 text-indigo-100 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                <a
                  href="https://subscription.ifaceh.com/subscription"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-white hover:bg-slate-100/80 text-slate-700 border border-slate-200 hover:border-slate-300 text-xs font-semibold transition-colors group"
                >
                  <span>{t('home.finalCTA.businessCTA')}</span>
                  <Store
                    className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-700 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}