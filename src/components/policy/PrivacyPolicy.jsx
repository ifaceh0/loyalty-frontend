import React, { useState } from 'react';
import { Shield, Lock, Eye, FileText, ChevronRight } from 'lucide-react';

const PrivacyPolicy = () => {
  const lastUpdated = 'March 20, 2026';
  const [activeSection, setActiveSection] = useState('collection');

  const sections = [
    {
      id: 'collection',
      title: 'Information We Collect',
      icon: Eye,
    },
    {
      id: 'usage',
      title: 'How We Use Data',
      icon: FileText,
    },
    {
      id: 'sharing',
      title: 'Data Sharing',
      icon: Shield,
    },
    {
      id: 'security',
      title: 'Security Measures',
      icon: Lock,
    },
  ];

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-600 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header Banner */}
      <header className="bg-white border-b border-slate-200/80 py-14 sm:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[36rem] h-48 rounded-full bg-indigo-50/80 blur-3xl"
        />

        <div className="relative max-w-4xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-200/70 text-xs font-semibold tracking-wide">
            <Shield className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Trust & Safety</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight">
            Privacy Policy
          </h1>

          <p className="text-slate-500 text-xs sm:text-sm font-medium">
            Last Updated on {lastUpdated}
          </p>
        </div>
      </header>

      {/* Main Layout */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
          {/* Sidebar Navigation */}
          <aside className="lg:w-64 flex-shrink-0 lg:sticky lg:top-8 h-fit space-y-6">
            <nav aria-label="Privacy policy sections" className="space-y-1">
              {sections.map((section) => {
                const IconComponent = section.icon;
                const isActive = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-all border cursor-pointer ${
                      isActive
                        ? 'bg-white text-indigo-600 border-indigo-200/80 shadow-xs'
                        : 'text-slate-600 border-transparent hover:bg-white hover:text-slate-900 hover:border-slate-200/70'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <IconComponent
                        className={`w-4 h-4 flex-shrink-0 ${
                          isActive ? 'text-indigo-600' : 'text-slate-400'
                        }`}
                        strokeWidth={2}
                      />
                      <span className="text-sm font-semibold truncate">
                        {section.title}
                      </span>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 flex-shrink-0 transition-transform ${
                        isActive
                          ? 'opacity-100 text-indigo-600 translate-x-0.5'
                          : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Support Card */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <h2 className="text-sm font-bold text-slate-900 mb-1.5">
                Have questions?
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed mb-3.5">
                Our team is here to help with any privacy concerns.
              </p>
              <a
                href="mailto:support@ifaceh.com"
                className="inline-flex items-center text-xs font-semibold text-indigo-600 hover:text-indigo-700 underline underline-offset-4"
              >
                Contact Support
              </a>
            </div>
          </aside>

          {/* Main Policy Content */}
          <main className="flex-1 max-w-3xl space-y-12">
            <section
              id="collection"
              className="scroll-mt-8 rounded-2xl bg-white border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-5"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 text-xs font-mono font-semibold">
                  01
                </span>
                <span>Information We Collect</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                To provide the <strong className="text-slate-900">LoyaltyHub</strong>{' '}
                experience, we collect information that identifies you or relates to
                your activity on our platform.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <li className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/70">
                  <span className="block font-semibold text-slate-900 text-sm mb-1">
                    Identity Data
                  </span>
                  <span className="text-xs text-slate-600 leading-relaxed">
                    Name, email, and phone number used for account verification.
                  </span>
                </li>
                <li className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/70">
                  <span className="block font-semibold text-slate-900 text-sm mb-1">
                    Transaction Data
                  </span>
                  <span className="text-xs text-slate-600 leading-relaxed">
                    Details about rewards earned, visit frequency, and total spending.
                  </span>
                </li>
              </ul>
            </section>

            <section
              id="usage"
              className="scroll-mt-8 rounded-2xl bg-white border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-4"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 text-xs font-mono font-semibold">
                  02
                </span>
                <span>How We Use Data</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We use your data strictly to facilitate the loyalty ecosystem between
                you and your favorite merchants. This includes:
              </p>

              <ul className="space-y-2.5 list-disc pl-5 text-sm text-slate-600 leading-relaxed">
                <li>Automating reward point calculations.</li>
                <li>Improving dashboard performance based on usage patterns.</li>
                <li>Securely processing subscription payments via Stripe.</li>
                <li>
                  Detecting and preventing fraudulent activity or duplicate accounts.
                </li>
              </ul>
            </section>

            <section
              id="sharing"
              className="scroll-mt-8 rounded-2xl bg-white border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-4"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 text-xs font-mono font-semibold">
                  03
                </span>
                <span>Data Sharing</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We do not sell, rent, or trade your personal information. Your data is
                only shared with:
              </p>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80">
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong className="text-slate-900">
                    Participating Merchants:
                  </strong>{' '}
                  Only the stores you explicitly join as a member will have access
                  to your loyalty stats for that specific business. They cannot see
                  your activity at other unrelated shops.
                </p>
              </div>
            </section>

            <section
              id="security"
              className="scroll-mt-8 rounded-2xl bg-white border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-4"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 text-xs font-mono font-semibold">
                  04
                </span>
                <span>Security Measures</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We prioritize data integrity through modern engineering practices. All
                data is transmitted over{' '}
                <strong className="text-slate-900">HTTPS/TLS</strong> and sensitive
                credentials like API keys are managed using secure environment
                variables.
              </p>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;