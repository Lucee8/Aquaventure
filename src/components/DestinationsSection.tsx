import {ArrowUpRight} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import {CoastalImage} from './CoastalImage';
import {CAROUSEL_ITEM_CLASS, HorizontalCarousel} from './HorizontalCarousel';

interface DestinationsSectionProps {
  onSelectDestinationBooking: (destinationName: string) => void;
}

export function DestinationsSection({
  onSelectDestinationBooking,
}: DestinationsSectionProps) {
  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="bg-white py-14 sm:py-16 lg:py-20 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <HorizontalCarousel
          ariaLabel="coastal destinations"
          itemCount={SITE_CONFIG.destinations.length}
          header={
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#0E7490] uppercase mb-2">
                Coastal Destinations
              </p>
              <h2
                id="destinations-heading"
                className="font-display text-[#082032] font-semibold tracking-tight leading-[1.16] text-balance"
                style={{fontSize: 'clamp(1.65rem, 3vw, 2.4rem)'}}
              >
                Explore the Coast
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Five scenic stops along the Konkan coast.
              </p>
            </div>
          }
        >
          {SITE_CONFIG.destinations.map((stop) => (
            <button
              key={stop.id}
              type="button"
              onClick={() => onSelectDestinationBooking(stop.name)}
              aria-label={`Plan a visit to ${stop.name}`}
              className={`${CAROUSEL_ITEM_CLASS} group relative text-left overflow-hidden rounded-xl bg-[#0D2F49] aspect-[5/4] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490]`}
            >
              <CoastalImage
                src={stop.image}
                alt={stop.imageAlt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />

              {/* Measured coastal scrim for crisp white overlay typography */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#051829]/90 via-[#051829]/30 to-[#051829]/10 transition-opacity duration-200 group-hover:opacity-95"
              />

              <div className="relative z-10 mt-auto w-full p-5 sm:p-6 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#7DD3E8] tabular-nums">
                    {stop.index} · {stop.routeType}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-white tracking-tight leading-snug">
                    {stop.name}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-slate-100/92 leading-snug line-clamp-2 max-w-[34ch]">
                    {stop.summary}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/16 backdrop-blur-sm text-white group-hover:bg-[#0E7490] transition-colors duration-200 shrink-0"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </HorizontalCarousel>
      </div>
    </section>
  );
}
