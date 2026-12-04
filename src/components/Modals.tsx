import { type MouseEvent, type RefObject, type TouchEvent, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, ExternalLink, Lightbulb, X } from 'lucide-react';
import { PROFILE, PROFILE_PHOTO_URL, type ProjectItem } from '../data/portfolioData';
import type { LightboxPayload } from './ExperienceSection';
import { type GalleryPhotoItem, InteractivePhotoGallery } from './InteractivePhotoGallery';
import { SafeImage } from './SafeImage';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  isLightboxOpen?: boolean;
  onOpenLightbox?: (payload: LightboxPayload) => void;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  isLightboxOpen = false,
  onOpenLightbox,
  onClose,
}: ProjectDetailModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const bodySectionRef = useRef<HTMLDivElement>(null);
  const [showScrollHint, setShowScrollHint] = useState(false);

  const updateScrollHint = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const hasMoreBelow = el.scrollHeight - el.clientHeight > 32;
    const isNearTop = el.scrollTop < 48;
    setShowScrollHint(hasMoreBelow && isNearTop);
  }, []);

  useEffect(() => {
    if (!project) return;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    const rafId = requestAnimationFrame(updateScrollHint);
    const timerId = setTimeout(updateScrollHint, 180);
    window.addEventListener('resize', updateScrollHint);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      window.removeEventListener('resize', updateScrollHint);
    };
  }, [project, updateScrollHint]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isLightboxOpen) onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, isLightboxOpen, onClose]);

  const galleryPhotos: GalleryPhotoItem[] = useMemo(() => {
    if (!project) return [];
    if (project.images && project.images.length > 0) {
      return project.images.map((img, idx) => ({
        src: img.src,
        fallbackSrc: img.fallbackSrc,
        alt: img.alt ?? `Preview proyek ${project.title} ${idx + 1}`,
      }));
    }
    return [
      {
        src: project.image,
        fallbackSrc: project.imageFallback,
        alt: `Preview proyek ${project.title}`,
      },
    ];
  }, [project]);

  if (!project) return null;

  const handleZoomPhoto = (index: number) => {
    if (!onOpenLightbox) return;
    const target = galleryPhotos[index] ?? galleryPhotos[0];
    if (!target) return;
    onOpenLightbox({
      src: target.src,
      fallbackSrc: target.fallbackSrc,
      title: project.title,
      sub: project.subtitle,
      images: galleryPhotos.length > 1 ? galleryPhotos : undefined,
      initialIndex: index,
    });
  };

  const handleScrollToDetails = () => {
    const container = scrollContainerRef.current;
    const bodyEl = bodySectionRef.current;
    if (!container) return;
    if (bodyEl) {
      container.scrollTo({
        top: Math.max(0, bodyEl.offsetTop - 16),
        behavior: 'smooth',
      });
    } else {
      container.scrollBy({ top: 320, behavior: 'smooth' });
    }
  };

  return (
    <div
      id="project-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="project-modal-dialog"
        className="relative w-full max-w-4xl max-h-[92vh] rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Scrollable Area + Floating Circular Scroll Indicator */}
        <div className="relative flex-1 min-h-0 flex flex-col">
          <div
            ref={scrollContainerRef}
            onScroll={updateScrollHint}
            className="overflow-y-auto overflow-x-hidden flex-1 exp-scroll-panel"
          >
            {/* Dark Showcase Header + Interactive Photo Gallery */}
            <div className="relative w-full overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 px-5 sm:px-8 pt-5 sm:pt-6 pb-8 sm:pb-7 border-b border-slate-800/80">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="min-w-0">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/15 text-blue-200 text-[11px] font-bold tracking-wide">
                    {project.eyebrow}
                  </span>
                  <h3
                    id="modal-title"
                    className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-2.5"
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 mt-1">{project.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup modal"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <InteractivePhotoGallery photos={galleryPhotos} onZoomPhoto={handleZoomPhoto} />
            </div>

            {/* Body Content */}
            <div ref={bodySectionRef} className="p-6 sm:p-8 space-y-7">
            {/* 3-Column Metadata Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 block">
                  Peran
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">
                  {project.role}
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 block">
                  Platform &amp; Status
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">
                  {project.access}
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 block">
                  Periode
                </span>
                <span className="text-sm font-bold text-blue-600 dark:text-blue-400 mt-0.5 block">
                  {project.period}
                </span>
              </div>
            </div>

            {/* 2-Column Editorial Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              {/* Left Main Narrative (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2.5">
                    Tentang &amp; Arsitektur Proyek
                  </h4>
                  <div className="space-y-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.descParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800">
                    <div className="flex items-center gap-2 mb-1.5">
                      <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                      <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                        Tantangan Teknis
                      </h4>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>

                  <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200/70 dark:border-blue-900/50">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Lightbulb className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                        Solusi &amp; Implementasi
                      </h4>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Highlights Sidebar (5 cols) */}
              <div className="lg:col-span-5 space-y-5">
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
                  <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3.5">
                    Sorotan Fitur Utama
                  </h4>
                  <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                    {project.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-1 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
                  <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>

          {/* Floating Circular Scroll-Down Indicator */}
          <button
            type="button"
            onClick={handleScrollToDetails}
            aria-label="Gulir ke bawah untuk melihat detail proyek"
            title="Gulir ke bawah untuk detail"
            className={`absolute bottom-3.5 left-1/2 -translate-x-1/2 z-30 w-10 h-10 rounded-full bg-blue-600/95 hover:bg-blue-500 text-white border border-white/30 shadow-lg shadow-slate-950/40 backdrop-blur-md flex items-center justify-center transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              showScrollHint
                ? 'opacity-100 translate-y-0 cursor-pointer motion-safe:animate-bounce'
                : 'opacity-0 translate-y-3 pointer-events-none'
            }`}
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>

        {/* Sticky Modal Footer */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/95 shrink-0">
          <a
            href={project.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
          >
            <span>{project.ctaText}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

interface LightboxModalProps {
  item: LightboxPayload | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const imageList = useMemo(() => {
    if (!item) return [];
    if (item.images && item.images.length > 0) return item.images;
    return [{ src: item.src, fallbackSrc: item.fallbackSrc, alt: item.title }];
  }, [item]);

  useEffect(() => {
    setActiveIndex(item?.initialIndex ?? 0);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const total = imageList.length;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (total > 1 && e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % total);
      } else if (total > 1 && e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + total) % total);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, imageList.length, onClose]);

  if (!item) return null;

  const currentImage = imageList[activeIndex] ?? imageList[0];
  const hasMultiple = imageList.length > 1;

  return (
    <div
      id="cert-lightbox-modal"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="cert-lightbox-dialog"
        className="relative w-full max-w-5xl max-h-[92vh] rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <div className="min-w-0">
            <h3
              id="cert-lightbox-title"
              className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate"
            >
              {item.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 truncate">
              {currentImage?.alt && hasMultiple ? currentImage.alt : item.sub}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {hasMultiple && (
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums mr-1">
                {activeIndex + 1} / {imageList.length}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau foto"
              className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="relative p-4 sm:p-6 bg-slate-50 dark:bg-slate-950/70 flex items-center justify-center overflow-auto flex-1">
          {hasMultiple && (
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev - 1 + imageList.length) % imageList.length)}
              aria-label="Foto sebelumnya"
              className="absolute left-3 sm:left-5 z-10 w-10 h-10 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white border border-white/15 shadow-lg flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          <SafeImage
            src={currentImage.src}
            fallbackSrc={currentImage.fallbackSrc}
            alt={currentImage.alt ?? item.title}
            className="max-w-full max-h-[76vh] w-auto h-auto object-contain rounded-xl shadow-lg border border-slate-200/80 dark:border-slate-800"
          />
          {hasMultiple && (
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % imageList.length)}
              aria-label="Foto berikutnya"
              className="absolute right-3 sm:right-5 z-10 w-10 h-10 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white border border-white/15 shadow-lg flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

interface HeroPhotoModalProps {
  isOpen: boolean;
  sourceCardRef: RefObject<HTMLDivElement | null>;
  onStartedOpen: () => void;
  onFinishedClose: () => void;
  onRequestClose: () => void;
}

export function HeroPhotoModal({
  isOpen,
  sourceCardRef,
  onStartedOpen,
  onFinishedClose,
  onRequestClose,
}: HeroPhotoModalProps) {
  const [isRendered, setIsRendered] = useState(false);
  const [isBackdropDark, setIsBackdropDark] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);
  const wasOpenRef = useRef(false);
  const timersRef = useRef<{ backdrop?: ReturnType<typeof setTimeout>; close?: ReturnType<typeof setTimeout> }>({});

  useLayoutEffect(() => {
    const modal = modalRef.current;
    const wrapper = wrapperRef.current;
    const modalCard = cardRef.current;
    const triggerCard = sourceCardRef.current;
    if (!modal || !wrapper || !modalCard) return;

    if (isOpen) {
      wasOpenRef.current = true;
      if (timersRef.current.backdrop) clearTimeout(timersRef.current.backdrop);
      if (timersRef.current.close) clearTimeout(timersRef.current.close);
      isAnimatingRef.current = true;

      if (triggerCard) {
        triggerCard.classList.remove('is-tilting');
        triggerCard.style.transition = 'none';
        triggerCard.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      }
      const srcRect = triggerCard?.getBoundingClientRect();

      const sw = window.innerWidth - document.documentElement.clientWidth;
      if (sw > 0) document.body.style.paddingRight = `${sw}px`;
      document.body.style.overflow = 'hidden';

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      setIsBackdropDark(false);
      setIsRendered(true);

      wrapper.style.transition = 'none';
      wrapper.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
      modalCard.classList.remove('is-tilting');
      modalCard.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      if (glareRef.current) glareRef.current.style.opacity = '0';
      if (glowRef.current) glowRef.current.style.transform = 'translate(0px, 0px)';

      const dstRect = modalCard.getBoundingClientRect();

      if (srcRect && dstRect.width > 0) {
        const dx = srcRect.left + srcRect.width / 2 - (dstRect.left + dstRect.width / 2);
        const dy = srcRect.top + srcRect.height / 2 - (dstRect.top + dstRect.height / 2);
        const scale = srcRect.width / dstRect.width;
        wrapper.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0px) scale(${scale.toFixed(4)})`;
      }

      if (triggerCard) {
        triggerCard.style.opacity = '0';
        triggerCard.style.transition = '';
      }
      onStartedOpen();
      void wrapper.offsetWidth;

      const rafId = requestAnimationFrame(() => {
        wrapper.style.transition = 'transform 0.40s cubic-bezier(0.16, 1, 0.3, 1)';
        wrapper.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
      });

      timersRef.current.backdrop = setTimeout(() => {
        setIsBackdropDark(true);
        isAnimatingRef.current = false;
      }, 350);

      return () => cancelAnimationFrame(rafId);
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      if (timersRef.current.backdrop) clearTimeout(timersRef.current.backdrop);
      if (timersRef.current.close) clearTimeout(timersRef.current.close);
      isAnimatingRef.current = true;
      setIsBackdropDark(false);

      modalCard.classList.remove('is-tilting');
      modalCard.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      if (glareRef.current) glareRef.current.style.opacity = '0';
      if (glowRef.current) glowRef.current.style.transform = 'translate(0px, 0px)';

      let rafId: number | undefined;
      if (triggerCard) {
        const srcRect = triggerCard.getBoundingClientRect();
        wrapper.style.transition = 'none';
        wrapper.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
        const dstRect = modalCard.getBoundingClientRect();
        const dx = srcRect.left + srcRect.width / 2 - (dstRect.left + dstRect.width / 2);
        const dy = srcRect.top + srcRect.height / 2 - (dstRect.top + dstRect.height / 2);
        const scale = dstRect.width > 0 ? srcRect.width / dstRect.width : 1;

        void wrapper.offsetWidth;
        rafId = requestAnimationFrame(() => {
          wrapper.style.transition = 'transform 0.36s cubic-bezier(0.16, 1, 0.3, 1)';
          wrapper.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0px) scale(${scale.toFixed(4)})`;
        });
      }

      timersRef.current.close = setTimeout(() => {
        if (triggerCard) {
          triggerCard.style.opacity = '';
        }
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        wrapper.style.transition = 'none';
        wrapper.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
        setIsRendered(false);
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
        isAnimatingRef.current = false;
        onFinishedClose();
      }, 370);

      return () => {
        if (rafId !== undefined) cancelAnimationFrame(rafId);
      };
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isRendered) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onRequestClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isRendered, onRequestClose]);

  useEffect(() => {
    return () => {
      if (timersRef.current.backdrop) clearTimeout(timersRef.current.backdrop);
      if (timersRef.current.close) clearTimeout(timersRef.current.close);
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, []);

  const applyTilt = (clientX: number, clientY: number) => {
    if (isAnimatingRef.current || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -14;
    const rotateY = ((x - centerX) / centerX) * 14;

    cardRef.current.classList.add('is-tilting');
    cardRef.current.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.03, 1.03, 1.03)`;

    if (glareRef.current) {
      const percentX = ((x / rect.width) * 100).toFixed(1);
      const percentY = ((y / rect.height) * 100).toFixed(1);
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(circle at ${percentX}% ${percentY}%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.12) 35%, transparent 70%)`;
    }

    if (glowRef.current) {
      const shiftX = ((x - centerX) / centerX) * 18;
      const shiftY = ((y - centerY) / centerY) * 18;
      glowRef.current.style.transform = `translate(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px)`;
    }
  };

  const resetTilt = () => {
    if (cardRef.current) {
      cardRef.current.classList.remove('is-tilting');
      cardRef.current.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
    if (glareRef.current) glareRef.current.style.opacity = '0';
    if (glowRef.current) glowRef.current.style.transform = 'translate(0px, 0px)';
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => applyTilt(e.clientX, e.clientY);
  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches && e.touches[0]) {
      applyTilt(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  return (
    <div
      ref={modalRef}
      id="hero-photo-modal"
      role="dialog"
      aria-modal="true"
      aria-hidden={!isRendered}
      aria-label="Pratinjau Interaktif Foto Profil"
      onClick={(e) => {
        if (e.target === e.currentTarget) onRequestClose();
      }}
      className={`hero-photo-modal fixed inset-0 z-[70] ${
        isRendered ? 'flex' : 'hidden'
      } items-center justify-center p-4 sm:p-6 ${
        isBackdropDark ? 'is-backdrop-dark' : ''
      }`}
    >
      <button
        type="button"
        onClick={onRequestClose}
        aria-label="Tutup pratinjau foto"
        className="hero-photo-modal-fade fixed top-5 right-5 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors shadow-lg cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        ref={wrapperRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onMouseLeave={resetTilt}
        onTouchEnd={resetTilt}
        className="hero-photo-modal-wrapper relative group flex flex-col items-center"
      >
        {/* Ambient Glow */}
        <div
          ref={glowRef}
          className="hero-photo-modal-glow absolute -inset-3 bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 rounded-[2rem] blur-2xl pointer-events-none"
        />

        {/* 3D Tiltable Card */}
        <div
          ref={cardRef}
          className="hero-photo-card relative w-72 sm:w-96 md:w-[26rem] aspect-[3/4] rounded-3xl overflow-hidden border-4 border-white/90 dark:border-slate-800 shadow-2xl bg-slate-900 select-none cursor-grab active:cursor-grabbing"
        >
          <SafeImage
            src={PROFILE_PHOTO_URL}
            alt={`Foto Profil ${PROFILE.name}`}
            className="w-full h-full object-cover object-top pointer-events-none"
          />
          <div
            ref={glareRef}
            className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-300 mix-blend-overlay"
          />

          {/* Floating 3D Glass Badge */}
          <div className="photo-badge-3d absolute bottom-4 left-4 right-4 p-4 rounded-2xl glass-nav bg-white/90 dark:bg-slate-900/90 border border-white/60 dark:border-slate-700/60 shadow-xl">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">{PROFILE.name}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">{PROFILE.educationShort}</p>
              </div>
              <span className="px-3 py-1 text-xs font-semibold rounded-lg bg-blue-100 dark:bg-blue-900/70 text-blue-700 dark:text-blue-300 shrink-0 whitespace-nowrap">
                {PROFILE.shortRole}
              </span>
            </div>
          </div>
        </div>
      </div>

      <p className="hero-photo-modal-fade fixed bottom-6 left-0 right-0 text-center px-4 text-xs text-slate-200/85 font-medium tracking-wide pointer-events-none">
        Gerakkan kursor untuk memiringkan foto • Klik area luar untuk menutup
      </p>
    </div>
  );
}
