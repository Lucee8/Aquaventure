import {ReactNode, useCallback, useEffect, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';

export const CAROUSEL_ITEM_CLASS =
  'w-[84%] sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-48px)/3)] shrink-0 snap-start flex flex-col min-w-0';

interface HorizontalCarouselProps {
  ariaLabel: string;
  children: ReactNode;
  itemCount: number;
  resetKey?: string | number;
  header?: ReactNode;
  toolbarExtra?: ReactNode;
  trackClassName?: string;
}

export function HorizontalCarousel({
  ariaLabel,
  children,
  itemCount,
  resetKey,
  header,
  toolbarExtra,
  trackClassName = '',
}: HorizontalCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(itemCount > 1);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(maxScrollLeft - el.scrollLeft > 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({left: 0, behavior: 'auto'});
    // Let layout settle before measuring overflow
    const raf = window.requestAnimationFrame(updateScrollState);
    return () => window.cancelAnimationFrame(raf);
  }, [resetKey, itemCount, updateScrollState]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateScrollState();

    const handleScroll = () => updateScrollState();
    const handleResize = () => updateScrollState();

    el.addEventListener('scroll', handleScroll, {passive: true});
    window.addEventListener('resize', handleResize);

    return () => {
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [updateScrollState]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstItem = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(window.getComputedStyle(el).columnGap || '20') || 20;
    const step = firstItem ? firstItem.offsetWidth + gap : el.clientWidth * 0.85;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    el.scrollBy({
      left: direction * step,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByStep(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByStep(1);
    }
  };

  const showControls = itemCount > 1;

  return (
    <div className="min-w-0">
      {/* Header + unified carousel navigation controls */}
      {(header || toolbarExtra || showControls) && (
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 sm:gap-6 mb-7 sm:mb-8">
          <div className="min-w-0 flex-1">{header}</div>

          <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 sm:gap-4 shrink-0">
            {toolbarExtra}

            {showControls && (
              <div
                className="inline-flex items-center gap-2 shrink-0"
                role="group"
                aria-label={`${ariaLabel} controls`}
              >
                <button
                  type="button"
                  onClick={() => scrollByStep(-1)}
                  disabled={!canScrollPrev}
                  aria-label={`Previous ${ariaLabel}`}
                  className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-slate-300/90 bg-white text-[#082032] transition-all duration-200 hover:border-[#0E7490] hover:text-[#0E7490] hover:bg-[#F0F9FB] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-slate-300/90 disabled:hover:text-[#082032] disabled:hover:bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] focus-visible:ring-offset-2"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByStep(1)}
                  disabled={!canScrollNext}
                  aria-label={`Next ${ariaLabel}`}
                  className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-slate-300/90 bg-white text-[#082032] transition-all duration-200 hover:border-[#0E7490] hover:text-[#0E7490] hover:bg-[#F0F9FB] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-slate-300/90 disabled:hover:text-[#082032] disabled:hover:bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] focus-visible:ring-offset-2"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Native scroll-snap touch-swipe track */}
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className={`flex gap-4 sm:gap-5 lg:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-3 -mb-3 pt-1 -mt-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]/50 focus-visible:ring-offset-4 rounded-xl ${trackClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
