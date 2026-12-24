import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Compass, LifeBuoy } from 'lucide-react';

/** Fallback for URLs that do not match any configured application route. */
export default function NotFound() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <section className="min-h-[65vh] bg-slate-50/60 text-slate-900 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-xl rounded-lg bg-white border border-slate-200/80 shadow-xs p-7 sm:p-10 text-center"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/70 text-xs font-semibold tracking-wide mb-5">
          <Compass className="w-3.5 h-3.5 text-blue-600" />
          <span>{t('notFound.badge', { defaultValue: 'Error 404' })}</span>
        </div>

        <h1 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
          {t('notFound.title', { defaultValue: 'Page not found' })}
        </h1>

        <p className="mt-3 text-sm text-slate-600 leading-relaxed">
          {t('notFound.descriptionPrefix', {
            defaultValue: 'The page at',
          })}{' '}
          <code className="inline-block px-2.5 py-0.5 mx-0.5 rounded-lg bg-slate-100 border border-slate-200/80 font-mono text-xs sm:text-sm font-medium text-slate-800 break-all">
            {location.pathname}
          </code>{' '}
          {t('notFound.descriptionSuffix', {
            defaultValue: 'could not be found.',
          })}
        </p>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs font-semibold shadow-xs transition-colors"
          >
            <Home className="w-3 h-3" />
            <span>{t('notFound.homeButton', { defaultValue: 'Return to Home' })}</span>
          </Link>

          <button
            type="button"
            onClick={handleGoBack}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3 h-3 text-slate-500" />
            <span>{t('notFound.backButton', { defaultValue: 'Go Back' })}</span>
          </button>
        </div>

        <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
          <Link
            to="/onboarding-guide"
            className="hover:text-blue-600 transition-colors"
          >
            {t('header.faq', { defaultValue: 'Onboarding Guide' })}
          </Link>
          <span aria-hidden="true" className="text-slate-300">
            •
          </span>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1 hover:text-blue-600 transition-colors"
          >
            <LifeBuoy className="w-3.5 h-3.5 text-slate-400" />
            <span>{t('header.contact', { defaultValue: 'Contact Support' })}</span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}