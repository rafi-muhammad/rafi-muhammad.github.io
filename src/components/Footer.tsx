import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="py-8 px-6 lg:px-12 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-400">
      <div className="max-w-7xl 2xl:max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© 2025 {PROFILE.name}.</p>
        <div className="flex items-center gap-4">
          <a href="#hero" className="hover:text-blue-500 transition-colors">
            Kembali ke Atas
          </a>
          <span aria-hidden="true">•</span>
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-500 transition-colors"
          >
            WhatsApp
          </a>
          <span aria-hidden="true">•</span>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
