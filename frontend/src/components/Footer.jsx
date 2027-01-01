import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

function FooterLogo({ isDark }) {
  const [logoError, setLogoError] = useState(false);

  if (logoError) {
    return (
      <span
        aria-hidden="true"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#3B82F6] to-[#06B6D4] text-xs font-extrabold tracking-tight text-white"
      >
        IQ
      </span>
    );
  }

  return (
    <img
      src="/assets/udyogiq-logo.png"
      alt="UdyogIQ"
      onError={() => setLogoError(true)}
      className={`h-8 w-auto object-contain ${isDark ? 'mix-blend-screen' : 'rounded-md'}`}
    />
  );
}

export default function Footer() {
  const { isDark, language, t, openLoginModal } = useApp();

  const handleAnchorClick = (event, href) => {
    event.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className={`w-full transition-colors duration-300 ${
        isDark ? 'bg-[#050814]' : 'bg-[#F8FAFC]'
      }`}
    >
      {/* Final Call-to-Action Banner */}
      <section className="mx-auto max-w-5xl px-5 pt-6 pb-20 sm:px-6 lg:px-8">
        <div
          className={`relative overflow-hidden rounded-3xl border px-6 py-14 text-center sm:px-12 sm:py-16 transition-colors ${
            isDark
              ? 'border-blue-500/25 bg-gradient-to-b from-blue-500/[0.1] via-[#0B1228]/90 to-[#070C1D] shadow-[0_0_80px_-20px_rgba(59,130,246,0.35)]'
              : 'border-blue-200/80 bg-gradient-to-b from-blue-50/90 via-white to-white shadow-[0_24px_60px_-20px_rgba(59,130,246,0.2)]'
          }`}
        >
          {/* Ambient Banner Glow */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -top-24 left-1/2 h-56 w-[32rem] -translate-x-1/2 rounded-full blur-3xl ${
              isDark
                ? 'bg-[radial-gradient(circle,rgba(6,182,212,0.28)_0%,rgba(59,130,246,0.18)_45%,transparent_72%)]'
                : 'bg-[radial-gradient(circle,rgba(59,130,246,0.18)_0%,rgba(6,182,212,0.1)_45%,transparent_72%)]'
            }`}
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <h2
              className={`text-2xl font-bold tracking-tight sm:text-4xl ${
                language === 'hi' ? 'leading-[1.3]' : 'leading-[1.18]'
              } ${isDark ? 'text-white' : 'text-slate-900'}`}
            >
              {t.footer.ctaHeading}
            </h2>

            <p
              className={`mt-4 text-base sm:text-lg ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {t.footer.ctaSubline}
            </p>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={openLoginModal}
                className={`group inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold transition-all duration-200 sm:text-base cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 ${
                  isDark
                    ? 'bg-white text-[#050814] shadow-[0_0_32px_rgba(59,130,246,0.28)] hover:bg-blue-50 hover:shadow-[0_0_44px_rgba(6,182,212,0.42)] hover:-translate-y-0.5'
                    : 'bg-[#0F172A] text-white shadow-[0_10px_28px_rgba(15,23,42,0.22)] hover:bg-[#1E293B] hover:shadow-[0_12px_34px_rgba(59,130,246,0.3)] hover:-translate-y-0.5'
                }`}
              >
                <span>{t.footer.ctaButton}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer
        className={`border-t transition-colors ${
          isDark ? 'border-white/[0.08] bg-[#050814]' : 'border-slate-200/80 bg-[#F8FAFC]'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            {/* Left: Logo + Tagline */}
            <div className="flex flex-col items-center gap-2.5 sm:items-start">
              <a
                href="#top"
                onClick={(event) => {
                  event.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-label={t.brand}
                className="inline-flex items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
              >
                <FooterLogo isDark={isDark} />
              </a>
              <p
                className={`text-xs font-medium tracking-wide sm:text-sm ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {t.footer.tagline}
              </p>
            </div>

            {/* Right: Anchor Links */}
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                {t.nav.links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(event) => handleAnchorClick(event, link.href)}
                      className={`text-sm font-medium transition-colors ${
                        isDark
                          ? 'text-slate-400 hover:text-white'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Bottom Disclaimer Line */}
          <div
            className={`mt-8 border-t pt-6 text-center text-xs leading-relaxed ${
              isDark
                ? 'border-white/[0.06] text-slate-500'
                : 'border-slate-200/70 text-slate-500'
            }`}
          >
            {t.footer.disclaimer}
          </div>
        </div>
      </footer>
    </div>
  );
}
