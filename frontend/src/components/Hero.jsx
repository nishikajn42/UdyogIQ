import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Hero({ onSeeHowItWorks }) {
  const { isDark, language, t, openLoginModal } = useApp();
  const [videoUnavailable, setVideoUnavailable] = useState(false);

  const handleSecondaryClick = () => {
    const target = document.querySelector('#how-it-works');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (onSeeHowItWorks) {
      onSeeHowItWorks();
    }
  };

  return (
    <section
      id="top"
      className={`relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-16 transition-colors duration-300 sm:px-6 sm:pt-28 sm:pb-20 lg:justify-end lg:px-8 lg:pt-0 lg:pb-14 ${
        isDark ? 'bg-black' : 'bg-[#F8FAFC]'
      }`}
    >
      {/* Subtle Ambient Glow (Mobile/Tablet Light Mode Soft Depth Only) */}
      {!isDark && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden lg:hidden">
          <div className="absolute -top-24 left-1/2 h-[32rem] w-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.12)_0%,rgba(6,182,212,0.06)_45%,transparent_72%)] blur-3xl" />
        </div>
      )}

      {/* Video Layer:
          - Mobile/Tablet (< lg): Clean stacked container with object-contain (zero cropping)
          - Desktop (lg+): Full-bleed edge-to-edge background with object-cover */}
      {!videoUnavailable && (
        <div className="flex w-full max-w-5xl justify-center lg:absolute lg:inset-0 lg:z-0 lg:block lg:max-w-none">
          <div
            className={`aspect-video max-h-[58vh] w-auto max-w-full transition-all duration-300 lg:aspect-auto lg:h-full lg:max-h-none lg:w-full lg:rounded-none lg:border-0 lg:shadow-none ${
              isDark
                ? 'bg-black'
                : 'overflow-hidden rounded-2xl border border-slate-200/90 bg-black shadow-[0_24px_60px_-15px_rgba(15,23,42,0.22)] lg:overflow-visible lg:bg-transparent'
            }`}
          >
            <video
              src="/assets/hero-bg.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onError={() => setVideoUnavailable(true)}
              className="pointer-events-none block h-full w-full object-contain object-center lg:object-cover lg:object-center"
            />
          </div>
        </div>
      )}

      {/* Desktop Soft Bottom Fade Gradient (keeps top/center video clear while text floats crisply) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none hidden lg:absolute lg:inset-x-0 lg:bottom-0 lg:z-[1] lg:block lg:h-[62%] transition-colors duration-300 ${
          isDark
            ? 'bg-gradient-to-t from-[#050814] via-[#050814]/65 to-transparent'
            : 'bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/80 to-transparent'
        }`}
      />

      {/* Subtle Desktop Radial Vignette (Dark Mode Only) */}
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:absolute lg:inset-0 lg:z-[1] lg:block bg-[radial-gradient(ellipse_at_bottom,rgba(5,8,20,0.45)_0%,transparent_65%)]"
        />
      )}

      {/* Foreground Content:
          - Mobile/Tablet (< lg): Cleanly below the video
          - Desktop (lg+): Centered near the bottom third floating over the fade */}
      <div className="relative z-10 mt-8 flex w-full max-w-3xl flex-col items-center text-center sm:mt-10 lg:mt-0 lg:max-w-4xl">
        {/* Subtle Pill Badge */}
        <div
          style={{ animationDelay: '60ms' }}
          className={`animate-fade-up inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide transition-colors sm:text-sm lg:backdrop-blur-md ${
            isDark
              ? 'border-white/15 bg-white/[0.04] text-blue-100 lg:bg-[#050814]/55'
              : 'border-blue-200/90 bg-white text-blue-900 shadow-[0_4px_18px_rgba(59,130,246,0.08)] lg:bg-white/85'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] shadow-[0_0_10px_#06B6D4]" />
          <span>{t.hero.badge}</span>
        </div>

        {/* Main Headline */}
        <h1
          style={{ animationDelay: '120ms' }}
          className={`animate-fade-up mt-5 text-3xl font-bold tracking-tight sm:text-5xl lg:mt-4 lg:text-5xl xl:text-6xl ${
            language === 'hi' ? 'leading-[1.24]' : 'leading-[1.12]'
          } ${isDark ? 'text-white' : 'text-slate-900'}`}
        >
          <span className="block">{t.hero.headlineLine1}</span>
          <span
            className={`mt-1 inline-block bg-clip-text pb-1.5 text-transparent ${
              isDark
                ? 'bg-gradient-to-r from-[#60A5FA] via-[#38BDF8] to-[#22D3EE]'
                : 'bg-gradient-to-r from-[#2563EB] via-[#0284C7] to-[#0891B2]'
            }`}
          >
            {t.hero.headlineLine2}
          </span>
        </h1>

        {/* Short Sub-headline */}
        <p
          style={{ animationDelay: '180ms' }}
          className={`animate-fade-up mt-4 max-w-2xl text-base leading-relaxed sm:mt-5 sm:text-lg lg:mt-3.5 ${
            isDark ? 'text-slate-300' : 'text-slate-700'
          }`}
        >
          {t.hero.subheadline}
        </p>

        {/* Action Buttons */}
        <div
          style={{ animationDelay: '240ms' }}
          className="animate-fade-up mt-7 flex w-full flex-col items-center justify-center gap-3.5 sm:mt-8 sm:w-auto sm:flex-row sm:gap-4 lg:mt-6"
        >
          <button
            type="button"
            onClick={openLoginModal}
            className={`group inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-200 sm:w-auto sm:text-base cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 ${
              isDark
                ? 'bg-white text-[#050814] shadow-[0_0_32px_rgba(59,130,246,0.22)] hover:bg-blue-50 hover:shadow-[0_0_40px_rgba(6,182,212,0.35)] hover:-translate-y-0.5'
                : 'bg-[#0F172A] text-white shadow-[0_10px_28px_rgba(15,23,42,0.2)] hover:bg-[#1E293B] hover:shadow-[0_12px_34px_rgba(59,130,246,0.28)] hover:-translate-y-0.5'
            }`}
          >
            <span>{t.hero.primaryCta}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>

          <button
            type="button"
            onClick={handleSecondaryClick}
            className={`group inline-flex w-full items-center justify-center gap-2 rounded-full border px-7 py-3.5 text-sm font-semibold transition-all duration-200 sm:w-auto sm:text-base cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 lg:backdrop-blur-md ${
              isDark
                ? 'border-white/20 bg-white/[0.06] text-white hover:border-white/35 hover:bg-white/[0.12] hover:-translate-y-0.5'
                : 'border-slate-300 bg-white/90 text-slate-900 hover:border-slate-400 hover:bg-white hover:shadow-sm hover:-translate-y-0.5'
            }`}
          >
            <span>{t.hero.secondaryCta}</span>
            <ChevronDown className="h-4 w-4 opacity-80 transition-transform duration-200 group-hover:translate-y-0.5" />
          </button>
        </div>

        {/* Muted Tagline */}
        <p
          style={{ animationDelay: '300ms' }}
          className={`animate-fade-up mt-7 text-xs font-medium tracking-wide sm:text-sm lg:mt-5 ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          {t.hero.trustLine}
        </p>
      </div>
    </section>
  );
}
