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
      className="relative w-full min-h-[82svh] sm:min-h-[80svh] lg:min-h-[86svh] flex flex-col justify-end overflow-hidden bg-[#061826]"
    >
      {/* Full-bleed Konkan coastal photograph */}
      <CoastalImage
        src={SITE_CONFIG.media.hero.src}
        alt={SITE_CONFIG.media.hero.alt}
        loading="eager"
        decoding="sync"
        className="absolute inset-0 w-full h-full object-cover object-[70%_48%] sm:object-[62%_50%] lg:object-center scale-[1.01]"
      />

      {/* Strong measured ocean-navy scrim for crisp legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#051829]/88 via-[#051829]/45 to-[#051829]/22"
      />

      {/* Primary Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-10 pt-24 pb-8 sm:pb-12 lg:pb-14">
        <div className="max-w-2xl">
          <p className="animate-hero-in text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#7DD3E8] mb-3 drop-shadow-sm">
            {SITE_CONFIG.brand.fullName}
          </p>

          <h1
            className="animate-hero-delay-1 font-display text-white font-semibold tracking-tight leading-[1.09] text-balance drop-shadow-sm"
            style={{fontSize: 'clamp(2rem, 4.8vw, 4rem)'}}
          >
            {SITE_CONFIG.brand.tagline}
          </h1>

          <p className="animate-hero-delay-2 mt-4 text-[15px] sm:text-lg text-slate-100/95 leading-relaxed max-w-[52ch]">
            {SITE_CONFIG.brand.heroSubtitle}
          </p>

          <div className="animate-hero-delay-2 mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 bg-[#0E7490] hover:bg-[#0B5D73] active:scale-[0.985] text-white text-sm font-semibold rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#051829] focus-visible:ring-white"
            >
              <span>Explore Safaris</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 border border-white/75 hover:border-white hover:bg-white/14 active:scale-[0.985] text-white text-sm font-semibold rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#051829] focus-visible:ring-white"
            >
              <span>Book Your Ride</span>
            </button>
          </div>
        </div>

        {/* Minimal single-line orientation bar */}
        <div className="mt-8 sm:mt-10 pt-4 border-t border-white/20 flex items-center justify-between gap-4 text-xs sm:text-sm text-white/88">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>Devbag, Konkan</span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span>Scenic Routes</span>
            <span aria-hidden="true" className="text-white/40 hidden sm:inline">·</span>
            <span className="hidden sm:inline">Safety-First Boating</span>
          </div>

          <a
            href="#safaris"
            className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 py-0.5"
          >
            <Compass className="w-4 h-4 text-[#7DD3E8]" aria-hidden="true" />
            <span>Explore</span>
          </a>
        </div>
      </div>
    </section>
  );
}
