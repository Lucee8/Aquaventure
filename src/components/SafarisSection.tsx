import {useState} from 'react';
import {
  Anchor,
  ChevronDown,
  Clock,
  MessageCircle,
  Route,
} from 'lucide-react';
import {buildWhatsAppUrl, SITE_CONFIG} from '../config/siteConfig';
import {CoastalImage} from './CoastalImage';
import {CAROUSEL_ITEM_CLASS, HorizontalCarousel} from './HorizontalCarousel';

interface SafarisSectionProps {
  onEnquireSafari: (safariTitle: string) => void;
}

export function SafarisSection({onEnquireSafari}: SafarisSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleRoute = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="safaris"
      aria-labelledby="safaris-heading"
      className="bg-[#F4F8FA] py-14 sm:py-16 lg:py-20 scroll-mt-16 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <HorizontalCarousel
          ariaLabel="safari packages"
          itemCount={SITE_CONFIG.experiences.length}
          header={
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#0E7490] uppercase mb-2">
                Safari Packages
              </p>
              <h2
                id="safaris-heading"
                className="font-display text-[#082032] font-semibold tracking-tight leading-[1.16] text-balance"
                style={{fontSize: 'clamp(1.65rem, 3vw, 2.4rem)'}}
              >
                Choose Your Coastal Safari
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Five Konkan boat routes. Unlimited hold at Tsunami Island on every trip.
              </p>
            </div>
          }
        >
          {SITE_CONFIG.experiences.map((safari) => {
            const isExpanded = Boolean(expandedIds[safari.id]);
            const stopCount = safari.routePoints.length;
            const routeButtonId = `route-toggle-${safari.id}`;
            const routePanelId = `route-panel-${safari.id}`;

            const waUrl = buildWhatsAppUrl(
              `Hello ${SITE_CONFIG.brand.fullName}, I would like to enquire about the "${safari.title}" package (${safari.duration}, ${stopCount} sightseeing points). Please share availability and pricing.`
            );

            return (
              <article
                key={safari.id}
                className={`${CAROUSEL_ITEM_CLASS} group bg-white border border-slate-200/85 rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(8,32,50,0.04)] transition-all duration-300 hover:shadow-[0_12px_28px_rgba(8,32,50,0.09)] hover:border-[#0E7490]/35`}
              >
                {/* Large photographic card header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D2F49] shrink-0">
                  <CoastalImage
                    src={safari.image}
                    alt={safari.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061826]/65 via-transparent to-[#061826]/10"
                  />
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 text-xs font-medium text-white">
                    <span className="tabular-nums tracking-wide">
                      {safari.index} · {stopCount} Stops
                    </span>
                    {safari.isFlagship && (
                      <span className="font-semibold text-[#7DD3E8]">
                        Complete Route
                      </span>
                    )}
                  </div>
                </div>

                {/* Compact card body */}
                <div className="flex flex-col flex-1 min-w-0 p-4 sm:p-5">
                  <h3 className="font-display text-xl font-semibold text-[#082032] leading-snug tracking-tight">
                    {safari.title}
                  </h3>

                  {/* Duration & Pricing row */}
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-medium text-slate-600">
                    <span className="inline-flex items-center gap-1.5 min-w-0">
                      <Clock
                        className="w-3.5 h-3.5 text-[#0E7490] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="tabular-nums">{safari.duration}</span>
                    </span>
                    <span className="font-semibold text-[#082032] whitespace-nowrap">
                      {safari.priceLabel}
                    </span>
                  </div>

                  {/* Special feature callout line */}
                  <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#0B5D73]">
                    <Anchor className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{safari.specialFeature}</span>
                  </p>

                  {/* Compact expandable route list (keeps all stops preserved without bloating height) */}
                  <div className="mt-3.5 pt-3 border-t border-slate-100">
                    <button
                      id={routeButtonId}
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={routePanelId}
                      onClick={() => toggleRoute(safari.id)}
                      className="w-full min-h-[38px] flex items-center justify-between gap-2 text-left text-xs font-semibold text-[#082032] hover:text-[#0E7490] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] rounded-sm"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Route className="w-3.5 h-3.5 text-[#0E7490]" aria-hidden="true" />
                        <span>
                          {isExpanded ? 'Hide Route Stops' : `View ${stopCount} Route Stops`}
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#0E7490] transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={routePanelId}
                      role="region"
                      aria-labelledby={routeButtonId}
                      aria-hidden={!isExpanded}
                      className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                        isExpanded
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <ol className="mt-2 max-h-44 overflow-y-auto rounded-lg bg-[#F6FAFC] border border-slate-200/70 px-3 py-2.5 space-y-1.5 text-xs text-slate-700">
                          {safari.routePoints.map((point, idx) => (
                            <li
                              key={`${safari.id}-${idx}`}
                              className="flex items-baseline gap-2"
                            >
                              <span className="tabular-nums font-semibold text-[#0E7490] shrink-0 w-4">
                                {idx + 1}.
                              </span>
                              <span className="leading-snug">{point}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>

                  {/* Card actions pinned cleanly to bottom */}
                  <div className="mt-auto pt-4 flex items-center gap-2.5">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 bg-[#0E7490] hover:bg-[#0B5D73] active:scale-[0.985] text-white text-xs sm:text-[13px] font-semibold rounded-lg transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490]"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Enquire on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onEnquireSafari(safari.title)}
                      className="inline-flex items-center justify-center min-h-[42px] px-3.5 py-2 border border-slate-300 hover:border-[#0E7490] hover:bg-[#F0F9FB] active:scale-[0.985] text-[#082032] text-xs sm:text-[13px] font-semibold rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490]"
                    >
                      Book
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </HorizontalCarousel>
      </div>
    </section>
  );
}
