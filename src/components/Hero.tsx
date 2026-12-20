import {ArrowDownRight, Compass} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import {CoastalImage} from './CoastalImage';

interface HeroProps {
  onExploreClick: () => void;
  onBookClick: () => void;
}

export function Hero({onExploreClick, onBookClick}: HeroProps) {
  return (
    <section
      id="top"
      aria-label="Aquaventure Boat Safaris hero"
      className="relative w-full min-h-[92svh] sm:min-h-[88svh] lg:min-h-[92svh] flex flex-col justify-end overflow-hidden bg-[#061826]"
    >
      {/* Full-bleed background photograph */}
      <CoastalImage
        src={SITE_CONFIG.media.hero.src}
        alt={SITE_CONFIG.media.hero.alt}
        loading="eager"
        decoding="sync"
        className="absolute inset-0 w-full h-full object-cover object-[70%_48%] sm:object-[62%_50%] lg:object-center scale-[1.01]"
      />

      {/* Measured contrast scrim for crisp WCAG AA legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#051829]/88 via-[#051829]/42 to-[#051829]/18"
      />

      {/* Primary Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10 pt-24 sm:pt-28 pb-9 sm:pb-14 lg:pb-16">
        <div className="max-w-3xl">
          <p className="animate-hero-in text-xs min-[375px]:text-sm sm:text-base font-medium tracking-[0.14em] sm:tracking-[0.16em] text-[#E6C38E] mb-3.5 sm:mb-4 drop-shadow-sm">
            {SITE_CONFIG.brand.fullName}
          </p>

          <h1
            className="animate-hero-delay-1 font-display text-white font-semibold tracking-tight leading-[1.1] sm:leading-[1.08] text-balance drop-shadow-sm"
            style={{fontSize: 'clamp(1.95rem, 5vw, 4.25rem)'}}
          >
            {SITE_CONFIG.brand.tagline}
          </h1>

          <p className="animate-hero-delay-2 mt-4 sm:mt-5 text-[15px] sm:text-lg lg:text-[1.1875rem] text-slate-100/95 leading-relaxed max-w-[56ch]">
            {SITE_CONFIG.brand.heroSubtitle}
          </p>

          <div className="animate-hero-delay-2 mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 bg-[#0E7490] hover:bg-[#0B5D73] active:scale-[0.985] text-white text-sm font-semibold rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#051829] focus-visible:ring-white"
            >
              <span>Explore Safaris</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 border border-white/75 hover:border-white hover:bg-white/14 active:scale-[0.985] text-white text-sm font-semibold rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#051829] focus-visible:ring-white"
            >
              <span>Book Your Experience</span>
            </button>
          </div>
        </div>

        {/* Quiet unboxed coastal orientation strip */}
        <div className="mt-10 sm:mt-12 lg:mt-16 pt-5 sm:pt-6 border-t border-white/25 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 sm:gap-4 text-xs sm:text-sm text-white/90">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 leading-relaxed">
            <span>Scenic Routes</span>
            <span aria-hidden="true" className="text-white/45">·</span>
            <span>Family-Friendly Boating</span>
            <span aria-hidden="true" className="text-white/45">·</span>
            <span>Safety-First Experiences</span>
            <span aria-hidden="true" className="text-white/45">·</span>
            <span>Direct Enquiries</span>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            <Compass className="w-4 h-4 text-[#E6C38E]" />
            <span>Scroll to explore</span>
          </a>
        </div>
      </div>
    </section>
  );
}
