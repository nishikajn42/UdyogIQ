import { useEffect, useState } from 'react';
import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

function BrandMark({ isDark }) {
  const [logoError, setLogoError] = useState(false);

  if (logoError) {
    return (
      <span
        aria-hidden="true"
        className="flex h-9 sm:h-10 w-9 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#06B6D4] text-sm font-extrabold tracking-tight text-white shadow-lg shadow-blue-500/25"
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
      className={`h-9 sm:h-10 w-auto shrink-0 object-contain transition-all duration-200 ${
        isDark ? 'mix-blend-screen' : 'rounded-lg'
      }`}
    />
  );
}

export default function Navbar({ onSectionMissing }) {
  const { isDark, toggleTheme, language, setLanguage, t, openLoginModal } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleAnchorClick = (event, href) => {
    event.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (onSectionMissing) {
      onSectionMissing();
    }
  };

  const handleLogoClick = (event) => {
    event.preventDefault();
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const headerSurface = scrolled || menuOpen
    ? isDark
      ? 'bg-[#050814]/80 backdrop-blur-md border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.28)]'
      : 'bg-white/85 backdrop-blur-md border-b border-slate-200/80 shadow-[0_8px_30px_rgba(15,23,42,0.06)]'
    : 'bg-transparent border-b border-transparent';

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${headerSurface}`}>
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Left: Brand Logo Only */}
        <a
          href="#top"
          onClick={handleLogoClick}
          aria-label={t.brand}
          className="flex shrink-0 items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
        >
          <BrandMark isDark={isDark} />
        </a>

        {/* Center: Navigation Links (Desktop) */}
        <ul className="hidden lg:flex items-center gap-1 rounded-full px-1.5 py-1">
          {t.nav.links.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                onClick={(event) => handleAnchorClick(event, link.href)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${
                  isDark
                    ? 'text-slate-300 hover:bg-white/[0.07] hover:text-white'
                    : 'text-slate-600 hover:bg-slate-900/[0.05] hover:text-slate-950'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Language Toggle, Theme Toggle, Primary CTA & Mobile Drawer Trigger */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Language Toggle Pill: EN | हिं */}
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className={`flex items-center rounded-full border p-0.5 text-xs font-semibold backdrop-blur-md transition-colors ${
              isDark
                ? 'border-white/15 bg-white/[0.06] text-slate-300'
                : 'border-slate-300/80 bg-white/80 text-slate-600'
            }`}
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`rounded-full px-2.5 py-1 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${
                language === 'en'
                  ? isDark
                    ? 'bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white shadow-sm'
                    : 'bg-slate-900 text-white shadow-sm'
                  : isDark
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              EN
            </button>
            <span
              aria-hidden="true"
              className={`px-0.5 text-[10px] opacity-40 select-none ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              |
            </span>
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              aria-pressed={language === 'hi'}
              className={`rounded-full px-2.5 py-1 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${
                language === 'hi'
                  ? isDark
                    ? 'bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white shadow-sm'
                    : 'bg-slate-900 text-white shadow-sm'
                  : isDark
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              हिं
            </button>
          </div>

          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? t.nav.switchToLight : t.nav.switchToDark}
            title={isDark ? t.nav.switchToLight : t.nav.switchToDark}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${
              isDark
                ? 'border-white/15 bg-white/[0.06] text-amber-300 hover:border-white/25 hover:bg-white/[0.12]'
                : 'border-slate-300/80 bg-white/80 text-slate-700 hover:border-slate-400 hover:bg-slate-100'
            }`}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Primary CTA (Tablet & Desktop) */}
          <button
            type="button"
            onClick={openLoginModal}
            className={`group hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 ${
              isDark
                ? 'bg-white text-[#050814] shadow-[0_0_24px_rgba(59,130,246,0.2)] hover:bg-blue-50 hover:shadow-[0_0_30px_rgba(6,182,212,0.35)]'
                : 'bg-[#0F172A] text-white shadow-[0_6px_20px_rgba(15,23,42,0.18)] hover:bg-[#1E293B] hover:shadow-[0_8px_24px_rgba(59,130,246,0.28)]'
            }`}
          >
            <span>{t.nav.cta}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.toggleMenu}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 lg:hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${
              isDark
                ? 'border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.12]'
                : 'border-slate-300/80 bg-white/80 text-slate-900 hover:bg-slate-100'
            }`}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div
          className={`mx-4 mb-4 rounded-2xl border p-3 backdrop-blur-xl transition-colors ${
            isDark
              ? 'border-white/10 bg-[#0A1024]/95 shadow-2xl shadow-black/50'
              : 'border-slate-200 bg-white/95 shadow-xl shadow-slate-900/10'
          }`}
        >
          <ul className="flex flex-col gap-1">
            {t.nav.links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={(event) => handleAnchorClick(event, link.href)}
                  className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isDark
                      ? 'text-slate-200 hover:bg-white/[0.07] hover:text-white'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div
            className={`mt-2 pt-3 border-t sm:hidden ${
              isDark ? 'border-white/10' : 'border-slate-200'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openLoginModal();
              }}
              className={`group flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                isDark
                  ? 'bg-white text-[#050814] hover:bg-blue-50'
                  : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
              }`}
            >
              <span>{t.nav.cta}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
