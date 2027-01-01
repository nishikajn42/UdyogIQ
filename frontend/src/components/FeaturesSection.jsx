import {
  Activity,
  AlertTriangle,
  BadgeCheck,
  FileText,
  Scale,
  SlidersHorizontal,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const FEATURE_ICON_MAP = {
  scale: Scale,
  alert: AlertTriangle,
  sliders: SlidersHorizontal,
  fileText: FileText,
  activity: Activity,
  badgeCheck: BadgeCheck,
};

export default function FeaturesSection() {
  const { isDark, language, t } = useApp();

  return (
    <section
      id="features"
      className={`relative w-full scroll-mt-20 overflow-hidden py-24 transition-colors duration-300 ${
        isDark
          ? 'border-t border-white/[0.06] bg-[#050814]'
          : 'border-t border-slate-200/70 bg-[#F8FAFC]'
      }`}
    >
      {/* Subtle Ambient Accent Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={`absolute top-12 left-1/2 h-[28rem] w-[52rem] -translate-x-1/2 rounded-full blur-3xl ${
            isDark
              ? 'bg-[radial-gradient(circle,rgba(59,130,246,0.1)_0%,rgba(6,182,212,0.05)_45%,transparent_72%)]'
              : 'bg-[radial-gradient(circle,rgba(59,130,246,0.08)_0%,rgba(6,182,212,0.04)_45%,transparent_72%)]'
          }`}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide sm:text-sm ${
              isDark
                ? 'border-blue-400/20 bg-white/[0.03] text-blue-200'
                : 'border-blue-200/90 bg-white text-blue-800 shadow-xs'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#06B6D4]" />
            {t.features.badge}
          </span>

          <h2
            className={`mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] ${
              language === 'hi' ? 'leading-[1.28]' : 'leading-[1.15]'
            } ${isDark ? 'text-white' : 'text-slate-900'}`}
          >
            {t.features.heading}
          </h2>
        </div>

        {/* 3-Column Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((feature) => {
            const Icon = FEATURE_ICON_MAP[feature.icon];
            return (
              <article
                key={feature.id}
                className={`group relative overflow-hidden rounded-3xl border p-7 transition-all duration-300 ${
                  isDark
                    ? 'border-white/10 bg-white/[0.03] backdrop-blur-sm hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/[0.05] hover:shadow-[0_20px_50px_-18px_rgba(59,130,246,0.3)]'
                    : 'border-slate-200/80 bg-white shadow-sm hover:-translate-y-1 hover:border-blue-400/60 hover:shadow-[0_20px_44px_-16px_rgba(59,130,246,0.18)]'
                }`}
              >
                {/* Corner Glow on Hover */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${
                    isDark ? 'bg-cyan-500/20' : 'bg-blue-400/15'
                  }`}
                />

                <div
                  className={`relative flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-300 ${
                    isDark
                      ? 'border-blue-400/20 bg-gradient-to-br from-blue-500/15 to-cyan-500/10 text-cyan-300 group-hover:border-cyan-400/40 group-hover:from-blue-500/25 group-hover:to-cyan-500/20'
                      : 'border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50/70 text-blue-600 group-hover:border-blue-200'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3
                  className={`relative mt-6 text-lg font-semibold tracking-tight sm:text-xl ${
                    language === 'hi' ? 'leading-[1.35]' : 'leading-snug'
                  } ${isDark ? 'text-white' : 'text-slate-900'}`}
                >
                  {feature.title}
                </h3>

                <p
                  className={`relative mt-2.5 text-sm leading-relaxed sm:text-[0.95rem] ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
