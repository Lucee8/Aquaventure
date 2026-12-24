import {TouchEvent, useEffect, useMemo, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {GalleryPhoto, SITE_CONFIG} from '../config/siteConfig';
import {CoastalImage} from './CoastalImage';
import {CAROUSEL_ITEM_CLASS, HorizontalCarousel} from './HorizontalCarousel';

const FILTER_OPTIONS = [
  'All',
  'Boating',
  'Nature',
  'Water Activities',
] as const;

type FilterOption = (typeof FILTER_OPTIONS)[number];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const visiblePhotos = useMemo<GalleryPhoto[]>(() => {
    if (activeFilter === 'All') return [...SITE_CONFIG.gallery];
    return SITE_CONFIG.gallery.filter((photo) => photo.category === activeFilter);
  }, [activeFilter]);

  const showPrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  };

  const showNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visiblePhotos.length
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        showNext();
      } else if (e.key === 'ArrowLeft') {
        showPrev();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, visiblePhotos.length]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || visiblePhotos.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) > 48) {
      if (delta < 0) showNext();
      else showPrev();
    }
  };

  const activePhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#F4F8FA] py-14 sm:py-16 lg:py-20 scroll-mt-16 border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <HorizontalCarousel
          ariaLabel="photo gallery"
          itemCount={visiblePhotos.length}
          resetKey={activeFilter}
          header={
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#0E7490] uppercase mb-2">
                Photo Gallery
              </p>
              <h2
                id="gallery-heading"
                className="font-display text-[#082032] font-semibold tracking-tight leading-[1.16] text-balance"
                style={{fontSize: 'clamp(1.65rem, 3vw, 2.4rem)'}}
              >
                Moments on the Water
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Every ride brings a new memory.
              </p>
            </div>
          }
          toolbarExtra={
            <div
              role="group"
              aria-label="Filter gallery photos"
              className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg max-w-full"
            >
              {FILTER_OPTIONS.map((option) => {
                const isSelected = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setActiveFilter(option);
                      setLightboxIndex(null);
                    }}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] ${
                      isSelected
                        ? 'bg-[#082032] text-white'
                        : 'text-slate-600 hover:text-[#082032] hover:bg-slate-100'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          }
        >
          {visiblePhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open full view of ${photo.title}`}
              className={`${CAROUSEL_ITEM_CLASS} group relative text-left overflow-hidden rounded-xl bg-[#0D2F49] aspect-[16/10] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490]`}
            >
              <CoastalImage
                src={photo.src}
                alt={photo.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#061826]/82 via-[#061826]/12 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-200"
              />
              <div className="relative z-10 mt-auto w-full p-4 sm:p-5 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium tracking-wide text-[#7DD3E8]">
                    {photo.category}
                  </p>
                  <p className="mt-0.5 font-display text-base sm:text-lg font-medium text-white leading-snug">
                    {photo.title}
                  </p>
                </div>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm text-white group-hover:bg-[#0E7490] transition-colors duration-200 shrink-0">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </HorizontalCarousel>
      </div>

      {/* Lightbox Dialog (touch-swipe & keyboard accessible, bounded to viewport) */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-[70] bg-[#061826]/96 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6 lg:p-8 overflow-y-auto"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Top bar */}
          <div
            className="mx-auto w-full max-w-6xl flex items-center justify-between gap-4 text-white shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-sm font-medium tabular-nums text-white/80">
              {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
              {String(visiblePhotos.length).padStart(2, '0')}
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close image preview"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full text-white/90 hover:text-white hover:bg-white/14 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Center image */}
          <div
            className="relative mx-auto w-full max-w-5xl flex-1 flex items-center justify-center my-4 min-h-0 sm:px-14"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {visiblePhotos.length > 1 && (
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={showPrev}
                className="hidden sm:inline-flex absolute left-0 z-10 items-center justify-center w-11 h-11 rounded-full bg-[#061826]/75 hover:bg-[#0E7490] text-white border border-white/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <figure className="max-h-full w-full flex flex-col items-center justify-center animate-lightbox">
              <CoastalImage
                key={activePhoto.id}
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[58svh] sm:max-h-[68svh] w-auto max-w-full object-contain rounded-lg"
              />
            </figure>

            {visiblePhotos.length > 1 && (
              <button
                type="button"
                aria-label="Next photograph"
                onClick={showNext}
                className="hidden sm:inline-flex absolute right-0 z-10 items-center justify-center w-11 h-11 rounded-full bg-[#061826]/75 hover:bg-[#0E7490] text-white border border-white/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Caption + mobile touch nav bar */}
          <div
            className="mx-auto w-full max-w-3xl text-center text-white shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-display text-lg sm:text-xl font-medium tracking-tight">
              {activePhoto.title}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-white/75 leading-relaxed">
              {activePhoto.caption}
            </p>

            {visiblePhotos.length > 1 && (
              <div className="mt-4 flex sm:hidden items-center justify-center gap-4">
                <button
                  type="button"
                  aria-label="Previous photograph"
                  onClick={showPrev}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-full bg-white/12 hover:bg-[#0E7490] text-white text-xs font-semibold border border-white/20 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  aria-label="Next photograph"
                  onClick={showNext}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-full bg-white/12 hover:bg-[#0E7490] text-white text-xs font-semibold border border-white/20 transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
