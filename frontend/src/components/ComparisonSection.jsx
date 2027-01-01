import { Boxes, CheckCircle2, Factory, Hammer, Minus, Wrench } from 'lucide-react';
import { useApp } from '../context/AppContext';

const AUDIENCE_ICON_MAP = {
  factory: Factory,
  hammer: Hammer,
  wrench: Wrench,
  boxes: Boxes,
};

export default function ComparisonSection() {
  const { isDark, language, t } = useApp();

  return (
    <section
      id="who-its-for"
      className={`relative w-full scroll-mt-20 overflow-hidden py-24 transition-colors duration-300 ${
        isDark
          ? 'border-t border-white/[0.06] bg-[#050814]'
          : 'border-t border-slate-200/70 bg-[#F8FAFC]'
      }`}
    >
      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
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
            {t.comparison.badge}
          </span>

          <h2
            className={`mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] ${
              language === 'hi' ? 'leading-[1.28]' : 'leading-[1.15]'
            } ${isDark ? 'text-white' : 'text-slate-900'}`}
          >
            {t.comparison.heading}
          </h2>
        </div>

        {/* Desktop / Tablet 3-Column Comparison Table */}
        <div
          className={`mt-14 hidden md:block overflow-hidden rounded-3xl border transition-colors ${
            isDark
              ? 'border-white/10 bg-white/[0.03] backdrop-blur-sm'
              : 'border-slate-200/80 bg-white shadow-sm'
          }`}
        >
          <table className="w-full border-collapse text-left">
            <thead>
              <tr
                className={`border-b text-xs font-semibold uppercase tracking-wider ${
                  isDark ? 'border-white/10 text-slate-400' : 'border-slate-200/80 text-slate-500'
                }`}
              >
                <th className="w-[34%] px-7 py-5">{t.comparison.columns.task}</th>
                <th className="w-[31%] px-6 py-5">{t.comparison.columns.oldWay}</th>
                <th
                  className={`w-[35%] px-7 py-5 ${
                    isDark
                      ? 'bg-gradient-to-r from-blue-500/[0.12] to-cyan-500/[0.08] text-cyan-300'
                      : 'bg-blue-50/90 text-blue-700'
                  }`}
                >
                  {t.comparison.columns.udyogiq}
                </th>
              </tr>
            </thead>
            <tbody
              className={`divide-y ${isDark ? 'divide-white/[0.07]' : 'divide-slate-200/70'}`}
            >
              {t.comparison.rows.map((row) => (
                <tr key={row.task} className="transition-colors">
                  <td
                    className={`px-7 py-5 text-sm font-semibold sm:text-[0.95rem] ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {row.task}
                  </td>
                  <td
                    className={`px-6 py-5 text-sm ${
                      isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Minus className="h-4 w-4 shrink-0 opacity-50" />
                      <span>{row.oldWay}</span>
                    </span>
                  </td>
                  <td
                    className={`px-7 py-5 text-sm font-medium ${
                      isDark
                        ? 'bg-gradient-to-r from-blue-500/[0.08] to-cyan-500/[0.05] text-blue-50'
                        : 'bg-blue-50/60 text-slate-900'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${
                          isDark ? 'text-cyan-400' : 'text-blue-600'
                        }`}
                      />
                      <span>{row.udyogiq}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Comparison Cards (Zero Horizontal Scroll) */}
        <div className="mt-12 flex flex-col gap-4 md:hidden">
          {t.comparison.rows.map((row) => (
            <article
              key={row.task}
              className={`overflow-hidden rounded-2xl border transition-colors ${
                isDark
                  ? 'border-white/10 bg-white/[0.03]'
                  : 'border-slate-200/80 bg-white shadow-sm'
              }`}
            >
              <div className="p-5 pb-4">
                <h3
                  className={`text-base font-semibold ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {row.task}
                </h3>
                <p
                  className={`mt-2.5 flex items-start gap-2 text-sm ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 opacity-50" />
                  <span>
                    <span className="sr-only">{t.comparison.columns.oldWay}: </span>
                    {row.oldWay}
                  </span>
                </p>
              </div>
              <div
                className={`border-t px-5 py-3.5 text-sm font-medium ${
                  isDark
                    ? 'border-blue-500/20 bg-gradient-to-r from-blue-500/[0.12] to-cyan-500/[0.06] text-blue-50'
                    : 'border-blue-100 bg-blue-50/75 text-slate-900'
                }`}
              >
                <span className="flex items-start gap-2.5">
                  <CheckCircle2
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isDark ? 'text-cyan-400' : 'text-blue-600'
                    }`}
                  />
                  <span>
                    <span className="sr-only">{t.comparison.columns.udyogiq}: </span>
                    {row.udyogiq}
                  </span>
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Who It's For: 4-Pill / Icon Strip */}
        <div className="mt-14 text-center">
          <p
            className={`text-xs font-semibold uppercase tracking-widest ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {t.comparison.whoItsForTitle}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {t.comparison.audiences.map((audience) => {
              const Icon = AUDIENCE_ICON_MAP[audience.icon];
              return (
                <div
                  key={audience.label}
                  className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                    isDark
                      ? 'border-white/10 bg-white/[0.03] text-slate-200 hover:border-blue-500/40 hover:bg-white/[0.06]'
                      : 'border-slate-200/90 bg-white text-slate-800 shadow-xs hover:border-blue-400/60'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isDark ? 'text-cyan-300' : 'text-blue-600'
                    }`}
                  />
                  <span>{audience.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
