import {
  ArrowRight,
  BarChart3,
  Calculator,
  PackageSearch,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const STEP_ICON_MAP = {
  package: PackageSearch,
  calculator: Calculator,
  shield: ShieldCheck,
  chart: BarChart3,
};

export default function HowItWorks() {
  const { isDark, language, t, openLoginModal } = useApp();

  return (
    <section
      id="how-it-works"
      className={`relative w-full scroll-mt-20 overflow-hidden py-24 transition-colors duration-300 ${
        isDark
          ? 'bg-[#050814] border-t border-white/[0.06]'
          : 'bg-[#F8FAFC] border-t border-slate-200/70'
      }`}
    >
      {/* Subtle Background Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={`absolute -bottom-24 left-1/2 h-[26rem] w-[54rem] -translate-x-1/2 rounded-full blur-3xl ${
            isDark
              ? 'bg-[radial-gradient(circle,rgba(6,182,212,0.1)_0%,rgba(59,130,246,0.06)_45%,transparent_72%)]'
              : 'bg-[radial-gradient(circle,rgba(6,182,212,0.08)_0%,rgba(59,130,246,0.05)_45%,transparent_72%)]'
          }`}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide sm:text-sm ${
              isDark
                ? 'border-cyan-400/20 bg-white/[0.03] text-cyan-200'
                : 'border-blue-200/90 bg-white text-blue-800 shadow-xs'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#06B6D4]" />
            {t.howItWorks.badge}
          </span>

          <h2
            className={`mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] ${
              language === 'hi' ? 'leading-[1.28]' : 'leading-[1.15]'
            } ${isDark ? 'text-white' : 'text-slate-900'}`}
          >
            {t.howItWorks.heading}
          </h2>
        </div>

        {/* 4-Step Responsive Timeline */}
        <div className="relative mt-16">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.howItWorks.steps.map((step, index) => {
              const Icon = STEP_ICON_MAP[step.icon];
              const isLast = index === t.howItWorks.steps.length - 1;
              return (
                <article
                  key={step.number}
                  className={`group relative flex flex-col rounded-2xl border p-6 sm:p-7 transition-all duration-300 ${
                    isDark
                      ? 'border-white/10 bg-white/[0.03] backdrop-blur-sm hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/[0.05] hover:shadow-[0_18px_46px_-18px_rgba(6,182,212,0.32)]'
                      : 'border-slate-200/80 bg-white shadow-sm hover:-translate-y-1 hover:border-blue-400/60 hover:shadow-[0_18px_42px_-16px_rgba(59,130,246,0.18)]'
                  }`}
                >
                  {/* Desktop Connector Segment Between Steps */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none hidden lg:block absolute top-11 -right-6 h-px w-6 ${
                        isDark
                          ? 'bg-gradient-to-r from-cyan-400/50 to-blue-500/20'
                          : 'bg-gradient-to-r from-blue-400/60 to-blue-200'
                      }`}
                    />
                  )}
                  {/* Step Header: Numbered Badge + Icon */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-10 items-center justify-center rounded-full border px-3.5 text-xs font-bold tracking-widest transition-colors ${
                        isDark
                          ? 'border-blue-400/30 bg-[#0A132B] text-cyan-300 group-hover:border-cyan-400/50 group-hover:text-cyan-200'
                          : 'border-blue-200 bg-blue-50 text-blue-700 group-hover:border-blue-300 group-hover:bg-blue-100/70'
                      }`}
                    >
                      {step.number}
                    </span>

                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-all duration-300 ${
                        isDark
                          ? 'border-white/10 bg-white/[0.04] text-blue-300 group-hover:border-blue-400/35 group-hover:bg-blue-500/15 group-hover:text-cyan-200'
                          : 'border-slate-200/80 bg-slate-50 text-blue-600 group-hover:border-blue-200 group-hover:bg-blue-50'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Step Title & Description */}
                  <h3
                    className={`mt-6 text-lg font-semibold tracking-tight ${
                      language === 'hi' ? 'leading-[1.35]' : 'leading-snug'
                    } ${isDark ? 'text-white' : 'text-slate-900'}`}
                  >
                    {step.title}
                  </h3>

                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Centered Subtle CTA */}
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={openLoginModal}
            className={`group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-200 sm:text-base cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 ${
              isDark
                ? 'bg-white text-[#050814] shadow-[0_0_28px_rgba(59,130,246,0.22)] hover:bg-blue-50 hover:shadow-[0_0_38px_rgba(6,182,212,0.38)] hover:-translate-y-0.5'
                : 'bg-[#0F172A] text-white shadow-[0_10px_28px_rgba(15,23,42,0.18)] hover:bg-[#1E293B] hover:shadow-[0_12px_34px_rgba(59,130,246,0.28)] hover:-translate-y-0.5'
            }`}
          >
            <span>{t.howItWorks.cta}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
