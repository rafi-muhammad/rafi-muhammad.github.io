import { type CSSProperties, type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { SafeImage } from './SafeImage';

export interface GalleryPhotoItem {
  src: string;
  fallbackSrc?: string;
  alt: string;
}

interface InteractivePhotoGalleryProps {
  photos: GalleryPhotoItem[];
  onZoomPhoto: (index: number) => void;
}

export function InteractivePhotoGallery({ photos, onZoomPhoto }: InteractivePhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pointerStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const didDragRef = useRef(false);

  useEffect(() => {
    setActiveIndex(0);
    setDragOffsetX(0);
    setIsDragging(false);
    pointerStartRef.current = null;
    didDragRef.current = false;
  }, [photos]);

  if (photos.length === 0) return null;

  // Condition 6: Single photo — render cleanly without preview or navigation controls
  if (photos.length === 1) {
    const single = photos[0];
    return (
      <div className="w-full">
        <button
          type="button"
          onClick={() => onZoomPhoto(0)}
          aria-label={`Perbesar ${single.alt}`}
          className="group/single relative block w-full max-w-2xl mx-auto aspect-[16/10] max-h-[420px] rounded-2xl overflow-hidden bg-slate-950/70 border border-white/15 shadow-2xl cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <SafeImage
            src={single.src}
            fallbackSrc={single.fallbackSrc}
            alt={single.alt}
            className="w-full h-full object-contain transition-transform duration-300 group-hover/single:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-slate-950/0 group-hover/single:bg-slate-950/25 transition-colors flex items-center justify-center pointer-events-none">
            <span className="w-10 h-10 rounded-full bg-white/90 text-slate-900 shadow-lg flex items-center justify-center opacity-0 group-hover/single:opacity-100 scale-90 group-hover/single:scale-100 transition-all duration-200">
              <ZoomIn className="w-5 h-5" />
            </span>
          </div>
        </button>
      </div>
    );
  }

  const total = photos.length;
  const previewIndex = (activeIndex + 1) % total;

  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY, pointerId: e.pointerId };
    didDragRef.current = false;
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;

    if (!didDragRef.current && Math.abs(dx) > 8 && Math.abs(dx) >= Math.abs(dy) * 0.7) {
      didDragRef.current = true;
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(pointerStartRef.current.pointerId);
      } catch {
        // ignore if capture is not supported
      }
    }

    if (didDragRef.current) {
      const clamped = Math.max(-110, Math.min(110, dx));
      setDragOffsetX(clamped);
    }
  };

  const finishDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const wasDragged = didDragRef.current;

    try {
      if (e.currentTarget.hasPointerCapture(pointerStartRef.current.pointerId)) {
        e.currentTarget.releasePointerCapture(pointerStartRef.current.pointerId);
      }
    } catch {
      // ignore
    }

    pointerStartRef.current = null;
    setIsDragging(false);
    setDragOffsetX(0);

    if (wasDragged) {
      if (dx < -40) {
        goNext();
      } else if (dx > 40) {
        goPrev();
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  return (
    <div
      className="w-full select-none"
      onKeyDown={handleKeyDown}
    >
      {/* Interactive Stage: Centered larger main photo + blurred smaller shifted preview on right */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Galeri foto proyek"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        className={`relative w-full overflow-visible touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Height spacer matched to centered main card aspect-[4/3] */}
        <div className="w-[76%] sm:w-[70%] mx-auto aspect-[4/3] pointer-events-none" aria-hidden="true" />

        {photos.map((photo, index) => {
          const role =
            index === activeIndex ? 'main' : index === previewIndex ? 'preview' : 'hidden';

          const cardStyle: CSSProperties & { '--drag-x'?: string } = {
            '--drag-x': `${dragOffsetX}px`,
          };

          return (
            <button
              key={`${photo.src}-${index}`}
              type="button"
              data-role={role}
              style={cardStyle}
              tabIndex={role === 'hidden' ? -1 : 0}
              aria-hidden={role === 'hidden'}
              aria-label={
                role === 'main'
                  ? `Perbesar ${photo.alt}`
                  : role === 'preview'
                    ? `Geser atau klik untuk melihat ${photo.alt}`
                    : undefined
              }
              onClick={() => {
                if (didDragRef.current) {
                  didDragRef.current = false;
                  return;
                }
                if (role === 'main') {
                  onZoomPhoto(index);
                } else if (role === 'preview') {
                  goNext();
                }
              }}
              className={`gallery-card group/card aspect-[4/3] rounded-2xl overflow-hidden bg-slate-950 border shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                role === 'main'
                  ? 'border-white/20 cursor-zoom-in shadow-slate-950/70'
                  : 'border-white/10 cursor-pointer shadow-slate-950/50'
              } ${isDragging ? 'is-dragging' : ''}`}
            >
              <SafeImage
                src={photo.src}
                fallbackSrc={photo.fallbackSrc}
                alt={photo.alt}
                className="w-full h-full object-cover pointer-events-none select-none"
              />

              {role === 'main' && (
                <div className="absolute inset-0 bg-slate-950/0 group-hover/card:bg-slate-950/20 transition-colors flex items-center justify-center pointer-events-none">
                  <span className="w-10 h-10 rounded-full bg-white/90 text-slate-900 shadow-lg flex items-center justify-center opacity-0 group-hover/card:opacity-100 scale-90 group-hover/card:scale-100 transition-all duration-200">
                    <ZoomIn className="w-5 h-5" />
                  </span>
                </div>
              )}

              {role === 'preview' && (
                <div className="absolute inset-0 bg-slate-950/15 pointer-events-none" />
              )}
            </button>
          );
        })}
      </div>

      {/* Compact Carousel Controls & Indicators aligned under centered main photo */}
      <div className="mt-4 w-[76%] sm:w-[70%] mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Foto sebelumnya"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Foto berikutnya"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <span className="ml-1.5 text-xs font-medium text-slate-300 tabular-nums">
            {activeIndex + 1} / {total}
          </span>
        </div>

        <div className="flex items-center gap-2" role="tablist" aria-label="Pilih foto">
          {photos.map((photo, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={`dot-${photo.src}-${index}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Tampilkan foto ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  isActive ? 'w-6 bg-amber-400' : 'w-2 bg-white/30 hover:bg-white/55'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
