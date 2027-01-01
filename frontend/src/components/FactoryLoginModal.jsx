import { useEffect } from 'react';
import { Factory, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function FactoryLoginModal() {
  const { isDark, t, isLoginModalOpen, closeLoginModal } = useApp();

  useEffect(() => {
    if (!isLoginModalOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeLoginModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLoginModalOpen, closeLoginModal]);

  if (!isLoginModalOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="factory-login-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={t.modal.close}
        onClick={closeLoginModal}
        className={`absolute inset-0 backdrop-blur-sm transition-opacity cursor-default ${
          isDark ? 'bg-[#050814]/75' : 'bg-slate-900/40'
        }`}
      />

      {/* Modal Card */}
      <div
        className={`animate-modal-in relative z-10 w-full max-w-md rounded-3xl border p-6 sm:p-8 backdrop-blur-xl transition-colors ${
          isDark
            ? 'border-white/15 bg-[#0A1024]/95 text-white shadow-[0_24px_80px_rgba(0,0,0,0.65)]'
            : 'border-slate-200 bg-white/95 text-slate-900 shadow-[0_24px_70px_rgba(15,23,42,0.18)]'
        }`}
      >
        <button
          type="button"
          onClick={closeLoginModal}
          aria-label={t.modal.close}
          className={`absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer ${
            isDark
              ? 'text-slate-400 hover:bg-white/10 hover:text-white'
              : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3B82F6]/20 to-[#06B6D4]/20 ring-1 ring-blue-500/30">
          <Factory className={`h-6 w-6 ${isDark ? 'text-cyan-300' : 'text-blue-600'}`} />
        </div>

        <p
          className={`text-xs font-semibold uppercase tracking-widest ${
            isDark ? 'text-cyan-300' : 'text-blue-600'
          }`}
        >
          {t.modal.eyebrow}
        </p>

        <h2
          id="factory-login-modal-title"
          className="mt-2 text-xl font-bold tracking-tight sm:text-2xl"
        >
          {t.modal.title}
        </h2>

        <p
          className={`mt-3 text-sm leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {t.modal.description}
        </p>

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={closeLoginModal}
            className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer ${
              isDark
                ? 'bg-white text-[#050814] hover:bg-blue-50'
                : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
            }`}
          >
            {t.modal.close}
          </button>
        </div>
      </div>
    </div>
  );
}
