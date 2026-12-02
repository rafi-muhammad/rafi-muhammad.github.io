import { Moon, Sun } from 'lucide-react';
import { PROFILE, PROFILE_PHOTO_URL } from '../data/portfolioData';
import { WhatsAppIcon } from './Icons';
import { SafeImage } from './SafeImage';

interface NavbarProps {
  isScrolled: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({ isScrolled, isDark, onToggleTheme }: NavbarProps) {
  return (
    <>
      {/* FLOATING NAVBAR (Hidden initially, reveals automatically on scroll) */}
      <header
        id="floating-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transform transition-all duration-300 glass-nav bg-white/80 dark:bg-slate-900/80 border-b border-slate-200/70 dark:border-slate-800/80 shadow-sm ${
          isScrolled ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-7xl 2xl:max-w-[1400px] mx-auto px-6 lg:px-12 py-3.5 flex items-center justify-between gap-4">
          <a href="#hero" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-xl overflow-hidden ring-2 ring-blue-500/30 group-hover:scale-105 transition-transform shrink-0">
              <SafeImage
                src={PROFILE_PHOTO_URL}
                alt="Profile Avatar"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="leading-tight">
              <span className="font-bold text-slate-900 dark:text-white text-base tracking-tight block whitespace-nowrap">
                {PROFILE.fullNameWithTitle}
              </span>
              <span className="text-xs text-blue-600 dark:text-blue-400 font-medium whitespace-nowrap">
                {PROFILE.role}
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            <a
              href="#hero"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
            >
              Beranda
            </a>
            <a
              href="#skills"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
            >
              Keahlian
            </a>
            <a
              href="#experience"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
            >
              Pengalaman
            </a>
            <a
              href="#projects"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
            >
              Proyek
            </a>
            <a
              href="#contact"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
            >
              Kontak
            </a>
          </nav>

          {/* Action & 3D Day/Night Capsule Switch */}
          <div className="flex items-center gap-3 theme-capsule-perspective shrink-0">
            <button
              id="theme-toggle"
              type="button"
              role="switch"
              aria-checked={!isDark}
              aria-label="Ganti Tema Terang dan Gelap"
              onClick={onToggleTheme}
              className="theme-capsule-btn relative w-14 h-8 rounded-full p-1 bg-sky-100/90 dark:bg-slate-800/90 border border-sky-200 dark:border-slate-700 shadow-inner flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <span className="theme-orb w-6 h-6 rounded-full flex items-center justify-center text-white">
                {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              </span>
            </button>

            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all hover:shadow-emerald-500/20 whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Hubungi Langsung</span>
            </a>
          </div>
        </div>
      </header>

      {/* FLOATING 3D DAY/NIGHT CAPSULE SWITCH FOR FULLSCREEN HERO VIEW */}
      <div
        id="hero-theme-wrapper"
        className={`fixed top-6 right-6 z-40 theme-capsule-perspective transition-opacity duration-300 ${
          isScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <button
          id="hero-theme-toggle"
          type="button"
          role="switch"
          aria-checked={!isDark}
          aria-label="Ganti Tema Terang dan Gelap"
          onClick={onToggleTheme}
          className="theme-capsule-btn relative w-14 h-8 rounded-full p-1 bg-white/90 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-700/80 shadow-lg backdrop-blur-md flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <span className="theme-orb w-6 h-6 rounded-full flex items-center justify-center text-white">
            {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
          </span>
        </button>
      </div>
    </>
  );
}
