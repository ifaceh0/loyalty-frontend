import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Sparkles, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div
      className={`rounded-md border transition-all duration-200 overflow-hidden ${
        isOpen
          ? 'bg-white border-indigo-200/90 shadow-sm'
          : 'bg-white/90 border-slate-200/80 shadow-2xs hover:border-slate-300'
      }`}
    >
      <button
        type="button"
        onClick={onClick}
        aria-expanded={isOpen}
        className="w-full text-left p-3 flex items-start justify-between gap-3 cursor-pointer"
      >
        <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
          <span
            className={`flex-shrink-0 w-5 h-5 rounded flex items-center justify-center transition-colors ${
              isOpen
                ? 'bg-indigo-600 text-white'
                : 'bg-indigo-50 text-indigo-600 border border-indigo-100'
            }`}
          >
            <HelpCircle className="w-3 h-3" strokeWidth={2} />
          </span>
          <span
            className={`text-sm font-semibold leading-snug tracking-tight ${
              isOpen ? 'text-slate-900' : 'text-slate-800'
            }`}
          >
            {question}
          </span>
        </div>

        <span
          className={`mt-1 flex-shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-indigo-600' : 'text-slate-400'
          }`}
        >
          <ChevronDown className="w-4 h-4" strokeWidth={2} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 sm:px-5 pb-5 pt-1 pl-14 sm:pl-16 border-t border-slate-100">
              <p className="text-slate-600 leading-relaxed text-sm font-normal pt-3">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQPage = () => {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(0);
  const navigate = useNavigate();

  const rawItems = t('home.faq.items', { returnObjects: true });
  const faqItems = Array.isArray(rawItems) ? rawItems : [];

  return (
    <section className="min-h-screen bg-slate-50/60 py-14 sm:py-20 px-4 sm:px-6 lg:px-8 text-slate-900">
      <div className="max-w-3xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200/80 shadow-2xs text-[11px] font-semibold uppercase tracking-widest text-indigo-600 mb-4">
            <Sparkles className="w-3 h-3" strokeWidth={2} />
            <span>{t('home.faq.title')}</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {t('home.faq.common')}{' '}
            <span className="text-indigo-600 font-semibold">
              {t('home.faq.question')}
            </span>
          </h1>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3 sm:space-y-4">
          {faqItems.map((faq, idx) => (
            <FAQItem
              key={faq.q || idx}
              question={faq.q}
              answer={faq.a}
              isOpen={openIndex === idx}
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            />
          ))}
        </div>

        {/* Support Footer Card */}
        <div className="mt-12 sm:mt-16 rounded-lg bg-white border border-slate-200/80 shadow-xs p-6 sm:p-10 text-center">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">
            {t('home.faq.curious')}
          </h2>

          <p className="text-slate-600 text-xs mt-2.5 mb-6 max-w-md mx-auto leading-relaxed">
            {t('home.faq.help')}
          </p>

          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-slate-900 hover:bg-indigo-600 text-white text-xs font-semibold uppercase tracking-wider shadow-xs transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={2} />
            <span>{t('home.faq.support')}</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQPage;