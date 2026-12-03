import { type CSSProperties, type MouseEvent, type RefObject, useEffect, useRef, useState } from 'react';
import { ArrowDown, Mail } from 'lucide-react';
import { PROFILE, PROFILE_PHOTO_URL } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './Icons';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  photoCardRef: RefObject<HTMLDivElement | null>;
  isPhotoHidden: boolean;
  isGlowFaded: boolean;
  onOpenPhotoModal: () => void;
}

const STARS = [
  { cls: 'w-[2px] h-[2px] top-[10%] left-[12%]', duration: '3.6s', delay: '-0.5s' },
  { cls: 'w-[1.5px] h-[1.5px] top-[18%] left-[26%]', duration: '4.8s', delay: '-2.1s' },
  { cls: 'w-[2px] h-[2px] top-[12%] left-[48%]', duration: '4.2s', delay: '-1.4s' },
  { cls: 'w-[1.5px] h-[1.5px] top-[8%] left-[64%]', duration: '5.1s', delay: '-3.2s' },
  { cls: 'w-[2px] h-[2px] top-[22%] left-[78%]', duration: '3.9s', delay: '-0.8s' },
  { cls: 'w-[1.5px] h-[1.5px] top-[34%] left-[18%]', duration: '4.5s', delay: '-2.7s' },
  { cls: 'w-[2px] h-[2px] top-[30%] left-[56%]', duration: '5.4s', delay: '-1.9s' },
  { cls: 'w-[1.5px] h-[1.5px] top-[42%] left-[86%]', duration: '4.0s', delay: '-3.5s' },
  { cls: 'w-[2px] h-[2px] top-[58%] left-[9%]', duration: '4.7s', delay: '-1.1s' },
  { cls: 'w-[1.5px] h-[1.5px] top-[64%] left-[38%]', duration: '3.8s', delay: '-2.4s' },
  { cls: 'w-[2px] h-[2px] top-[76%] left-[72%]', duration: '5.0s', delay: '-0.9s' },
  { cls: 'w-[1.5px] h-[1.5px] top-[82%] left-[24%]', duration: '4.3s', delay: '-3.0s' },
  { cls: 'w-[2px] h-[2px] top-[15%] left-[90%]', duration: '4.9s', delay: '-1.6s' },
  { cls: 'w-[1.5px] h-[1.5px] top-[48%] left-[44%]', duration: '3.7s', delay: '-2.2s' },
];

const METEORS = [
  { cls: 'w-28 top-[8%] left-[18%]', duration: '5.2s', delay: '-1.2s' },
  { cls: 'w-36 top-[16%] left-[24%]', duration: '6.4s', delay: '-3.4s' },
  { cls: 'w-24 top-[6%] left-[52%]', duration: '4.8s', delay: '-2.1s' },
  { cls: 'w-32 top-[28%] left-[60%]', duration: '5.8s', delay: '-4.1s' },
  { cls: 'w-28 top-[38%] left-[8%]', duration: '6.8s', delay: '-0.7s' },
  { cls: 'w-40 top-[20%] left-[74%]', duration: '5.5s', delay: '-2.9s' },
  { cls: 'w-24 top-[54%] left-[42%]', duration: '6.2s', delay: '-4.8s' },
];

export function HeroSection({
  photoCardRef,
  isPhotoHidden,
  isGlowFaded,
  onOpenPhotoModal,
}: HeroSectionProps) {
  const fullText = 'Fullstack Web Developer';
  const splitIndex = 10; // "Fullstack "
  const [charCount, setCharCount] = useState(fullText.length);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const heroSectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  // Typewriter animation for "Fullstack Web Developer"
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setPrefersReducedMotion(true);
      setCharCount(fullText.length);
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout>;
    let index = fullText.length;
    let isDeleting = true;

    const tick = () => {
      if (isDeleting) {
        index -= 1;
        setCharCount(index);
        if (index <= 0) {
          isDeleting = false;
          timeoutId = setTimeout(tick, 350);
          return;
        }
        timeoutId = setTimeout(tick, 40);
      } else {
        index += 1;
        setCharCount(index);
        if (index >= fullText.length) {
          isDeleting = true;
          timeoutId = setTimeout(tick, 2000);
          return;
        }
        timeoutId = setTimeout(tick, 80);
      }
    };

    timeoutId = setTimeout(tick, 1800);
    return () => clearTimeout(timeoutId);
  }, []);

  const line1Text = charCount <= splitIndex ? fullText.slice(0, charCount) : fullText.slice(0, splitIndex);
  const line2Text = charCount <= splitIndex ? '' : fullText.slice(splitIndex, charCount);
  const showCursorOnLine1 = charCount <= splitIndex;

  const handleHeroMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!heroSectionRef.current || !spotlightRef.current) return;
    const rect = heroSectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotlightRef.current.style.opacity = '1';
    spotlightRef.current.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(59, 130, 246, 0.10), transparent 65%)`;
  };

  const handleHeroMouseLeave = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '0';
    }
  };

  const handlePhotoMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = photoCardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.classList.add('is-tilting');
    card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.03, 1.03, 1.03)`;

    if (glareRef.current) {
      const percentX = ((x / rect.width) * 100).toFixed(1);
      const percentY = ((y / rect.height) * 100).toFixed(1);
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(circle at ${percentX}% ${percentY}%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.12) 35%, transparent 70%)`;
    }

    if (glowRef.current) {
      const shiftX = ((x - centerX) / centerX) * 14;
      const shiftY = ((y - centerY) / centerY) * 14;
      glowRef.current.style.transform = `translate(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px)`;
    }
  };

  const handlePhotoMouseLeave = () => {
    const card = photoCardRef.current;
    if (card) {
      card.classList.remove('is-tilting');
      card.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
    if (glareRef.current) glareRef.current.style.opacity = '0';
    if (glowRef.current) glowRef.current.style.transform = 'translate(0px, 0px)';
  };

  return (
    <section
      id="hero"
      ref={heroSectionRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="min-h-screen relative flex items-center justify-center px-6 lg:px-12 py-16 overflow-hidden"
    >
      {/* Animated Dot Grid Backdrop */}
      <div className="absolute inset-0 hero-dot-grid animate-grid-drift pointer-events-none" />

      {/* Interactive Cursor Spotlight */}
      <div
        ref={spotlightRef}
        id="hero-spotlight"
        className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-500"
      />

      {/* Animated Ambient Background Glows */}
      <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] bg-blue-500/20 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none animate-orb-slow" />
      <div className="absolute -bottom-32 -right-32 w-[28rem] h-[28rem] bg-indigo-500/20 dark:bg-indigo-600/15 rounded-full blur-3xl pointer-events-none animate-orb-reverse" />
      <div
        className="absolute top-1/3 right-1/4 w-72 h-72 bg-cyan-400/15 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-orb-slow"
        style={{ animationDelay: '-5s' }}
      />

      {/* Meteor Shower & Subtle Starfield Backdrop */}
      <div
        id="hero-meteor-field"
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      >
        {STARS.map((star, idx) => (
          <span
            key={`star-${idx}`}
            className={`star-dot ${star.cls}`}
            style={
              {
                '--star-duration': star.duration,
                '--star-delay': star.delay,
              } as CSSProperties
            }
          />
        ))}
        {METEORS.map((meteor, idx) => (
          <span
            key={`meteor-${idx}`}
            className={`meteor ${meteor.cls}`}
            style={
              {
                '--meteor-duration': meteor.duration,
                '--meteor-delay': meteor.delay,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Floating Geometric & Code Particles */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <svg
          className="absolute top-[16%] left-[8%] w-7 h-7 text-blue-500/35 dark:text-blue-400/25 animate-particle"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
        <svg
          className="absolute top-[24%] right-[44%] w-6 h-6 text-indigo-500/30 dark:text-indigo-400/25 animate-particle"
          style={{ animationDelay: '-2s' }}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" />
          <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
        </svg>
        <span
          className="absolute bottom-[20%] left-[14%] w-3 h-3 rounded-full bg-blue-500/30 dark:bg-blue-400/25 animate-particle"
          style={{ animationDelay: '-3.5s' }}
        />
        <svg
          className="absolute top-[68%] right-[10%] w-6 h-6 text-cyan-500/35 dark:text-cyan-400/25 animate-particle"
          style={{ animationDelay: '-1.2s' }}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
        <span className="absolute top-[14%] right-[12%] w-16 h-16 rounded-full border border-blue-400/25 dark:border-blue-500/20 animate-pulse-ring" />
        <span
          className="absolute bottom-[14%] left-[42%] w-2.5 h-2.5 rounded-sm rotate-45 bg-indigo-500/30 dark:bg-indigo-400/25 animate-particle"
          style={{ animationDelay: '-4.2s' }}
        />
      </div>

      <div className="max-w-7xl 2xl:max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 2xl:gap-16 items-center z-10">
        {/* Left Column: Description & Contact */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left order-2 lg:order-1">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold w-fit">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>{PROFILE.statusBadge}</span>
          </div>

          <div className="space-y-3">
            <p className="text-base sm:text-lg font-medium text-slate-500 dark:text-slate-400">
              Hai, saya <strong className="text-slate-800 dark:text-slate-200 font-semibold">{PROFILE.name}</strong>
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15] min-h-[2.3em] [text-wrap:balance]">
              <span id="typed-line-1">{line1Text}</span>
              {showCursorOnLine1 && !prefersReducedMotion && (
                <span className="typing-cursor" aria-hidden="true" />
              )}
              <br className="hidden sm:inline" />
              {!showCursorOnLine1 && line1Text.endsWith(' ') && (
                <span className="sm:hidden"> </span>
              )}
              <span
                id="typed-line-2"
                className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 bg-clip-text text-transparent"
              >
                {line2Text}
              </span>
              {!showCursorOnLine1 && !prefersReducedMotion && (
                <span className="typing-cursor" aria-hidden="true" />
              )}
            </h1>
          </div>

          {/* Brief Portfolio Description */}
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            {PROFILE.bio}
          </p>

          {/* Primary Contacts: WhatsApp, LinkedIn, Email, GitHub */}
          <div className="pt-2 space-y-4">
            <span className="text-xs uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500 block">
              Hubungi saya:
            </span>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm shadow-md hover:shadow-emerald-500/25 transition-all group"
              >
                <WhatsAppIcon className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                <div className="text-left">
                  <span className="block text-[10px] text-emerald-100 uppercase tracking-wider leading-none">
                    WhatsApp
                  </span>
                  <span className="font-bold text-sm leading-tight tabular-nums">
                    {PROFILE.whatsappNumber}
                  </span>
                </div>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn Profile"
                aria-label="LinkedIn"
                className="w-12 h-12 rounded-2xl bg-slate-100 hover:bg-blue-600 dark:bg-slate-900 dark:hover:bg-blue-600 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:text-white dark:hover:text-white transition-all flex items-center justify-center shadow-sm group"
              >
                <LinkedInIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                title="Kirim Email"
                aria-label="Email"
                className="w-12 h-12 rounded-2xl bg-slate-100 hover:bg-rose-600 dark:bg-slate-900 dark:hover:bg-rose-600 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:text-white dark:hover:text-white transition-all flex items-center justify-center shadow-sm group"
              >
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub Repository"
                aria-label="GitHub"
                className="w-12 h-12 rounded-2xl bg-slate-100 hover:bg-slate-900 dark:bg-slate-900 dark:hover:bg-white border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:text-white dark:hover:text-slate-900 transition-all flex items-center justify-center shadow-sm group"
              >
                <GitHubIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Scroll Down Hint */}
          <a
            href="#skills"
            className="pt-6 inline-flex items-center gap-3 text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-xs w-fit"
          >
            <span className="animate-bounce flex items-center justify-center w-7 h-7 rounded-full border border-slate-300 dark:border-slate-700">
              <ArrowDown className="w-3.5 h-3.5" />
            </span>
            <span>Scroll ke bawah untuk melihat lebih lanjut</span>
          </a>
        </div>

        {/* Right Column: Interactive 3D Mouse-Tilt Rounded Photo Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
          <div
            id="hero-photo-wrapper"
            onMouseMove={handlePhotoMouseMove}
            onMouseLeave={handlePhotoMouseLeave}
            className="relative group photo-card-perspective"
          >
            {/* Decorative Background Frame Glow */}
            <div
              ref={glowRef}
              id="hero-photo-glow"
              className={`hero-photo-glow absolute -inset-4 bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 rounded-3xl opacity-30 dark:opacity-40 blur-xl group-hover:opacity-65 transition-all duration-500 animate-pulse-ring ${
                isGlowFaded ? 'is-glow-faded' : ''
              }`}
            />

            {/* Photo Card */}
            <div
              ref={photoCardRef}
              id="hero-photo-card"
              role="button"
              tabIndex={0}
              aria-label="Perbesar Foto Profil Interaktif"
              onClick={onOpenPhotoModal}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenPhotoModal();
                }
              }}
              style={{ opacity: isPhotoHidden ? 0 : 1 }}
              className={`hero-photo-card relative w-72 sm:w-80 md:w-96 2xl:w-[410px] aspect-[3/4] rounded-3xl overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl bg-slate-100 dark:bg-slate-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                isPhotoHidden ? 'pointer-events-none' : ''
              }`}
            >
              <SafeImage
                src={PROFILE_PHOTO_URL}
                alt={`Foto Profil ${PROFILE.name}`}
                className="w-full h-full object-cover object-top filter contrast-[1.03] group-hover:scale-105 transition-transform duration-700 ease-out pointer-events-none"
              />

              {/* Dynamic Specular Glare Overlay */}
              <div
                ref={glareRef}
                id="photo-card-glare"
                className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-300 mix-blend-overlay"
              />

              {/* Glass Badge over Photo */}
              <div className="photo-badge-3d absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl glass-nav bg-white/85 dark:bg-slate-900/85 border border-white/50 dark:border-slate-700/50 shadow-lg">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">{PROFILE.name}</h3>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">
                      {PROFILE.educationShort}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-blue-100 dark:bg-blue-900/70 text-blue-700 dark:text-blue-300 whitespace-nowrap shrink-0">
                    {PROFILE.shortRole}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
