import { EyeOff, MessageSquareWarning, PhoneCall, TrendingDown } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ICON_MAP = {
  phone: PhoneCall,
  eyeOff: EyeOff,
  trendingDown: TrendingDown,
  message: MessageSquareWarning,
};

export default function ProblemSection() {
  const { isDark, language, t } = useApp();

  return (
    <section
      id="problem"
      className={`relative w-full scroll-mt-20 overflow-hidden py-24 transition-colors duration-300 ${
        isDark
          ? 'bg-[#050814] border-t border-white/[0.06]'
          : 'bg-[#F8FAFC] border-t border-slate-200/70'
      }`}
    >
      {/* Subtle Ambient Accent Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={`absolute top-1/2 left-1/2 h-[28rem] w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl ${
            isDark
              ? 'bg-[radial-gradient(circle,rgba(59,130,246,0.08)_0%,rgba(6,182,212,0.04)_45%,transparent_72%)]'
              : 'bg-[radial-gradient(circle,rgba(59,130,246,0.07)_0%,transparent_70%)]'
          }`}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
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
            {t.problem.badge}
          </span>

          <h2
            className={`mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] ${
              language === 'hi' ? 'leading-[1.28]' : 'leading-[1.15]'
            } ${isDark ? 'text-white' : 'text-slate-900'}`}
          >
            {t.problem.heading}
          </h2>
        </div>

        {/* 2x2 Responsive Problem Card Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 sm:gap-6">
          {t.problem.items.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <article
                key={item.id}
                className={`group relative overflow-hidden rounded-3xl border p-7 sm:p-8 transition-all duration-300 ${
                  isDark
                    ? 'border-white/10 bg-white/[0.03] backdrop-blur-sm hover:border-blue-500/40 hover:bg-white/[0.05] hover:shadow-[0_18px_50px_-18px_rgba(59,130,246,0.3)]'
                    : 'border-slate-200/80 bg-white shadow-sm hover:border-blue-400/60 hover:shadow-[0_18px_42px_-16px_rgba(59,130,246,0.18)]'
                }`}
              >
                {/* Soft Top-Corner Hover Glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${
                    isDark ? 'bg-blue-500/20' : 'bg-blue-400/15'
                  }`}
                />

                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 ${
                      isDark
                        ? 'border-blue-400/20 bg-gradient-to-br from-blue-500/15 to-cyan-500/10 text-cyan-300 group-hover:border-blue-400/40 group-hover:from-blue-500/25 group-hover:to-cyan-500/15'
                        : 'border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50/70 text-blue-600 group-hover:border-blue-200'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div>
                    <h3
                      className={`text-lg font-semibold tracking-tight sm:text-xl ${
                        language === 'hi' ? 'leading-[1.35]' : 'leading-snug'
                      } ${isDark ? 'text-white' : 'text-slate-900'}`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed sm:text-[0.975rem] ${
                        isDark ? 'text-slate-400' : 'text-slate-600'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
