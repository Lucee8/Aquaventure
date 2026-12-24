import {useState} from 'react';
import {
  Anchor,
  ArrowUpRight,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Route,
} from 'lucide-react';
import {buildWhatsAppUrl, SITE_CONFIG} from '../config/siteConfig';
import {CoastalImage} from './CoastalImage';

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
      className="bg-[#F4F7FA] py-20 sm:py-24 lg:py-28 scroll-mt-16 border-y border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 sm:pb-12 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#0E7490] uppercase mb-3">
              Safari Packages
            </p>
            <h2
              id="safaris-heading"
              className="font-display text-[#082032] font-semibold tracking-tight leading-[1.16] text-balance"
              style={{fontSize: 'clamp(1.75rem, 3.3vw, 2.75rem)'}}
            >
              Five official boat safari routes along the Konkan coast.
            </h2>
          </div>

          <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
            Compare durations, sightseeing points, and full route stops below. Every
            safari includes an unlimited hold at Tsunami Island.
          </p>
        </div>

        {/* Responsive 5-card grid: 1 col mobile, 2 cols tablet/desktop (2x2 + full-width flagship) */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 items-start gap-6 sm:gap-7 lg:gap-8">
          {SITE_CONFIG.experiences.map((safari) => {
            const isFlagship = Boolean(safari.isFlagship);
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
                className={`group flex flex-col min-w-0 bg-white border border-slate-200/85 rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(8,32,50,0.04)] transition-all duration-300 hover:shadow-[0_14px_34px_rgba(8,32,50,0.09)] hover:border-[#0E7490]/35 ${
                  isFlagship
                    ? 'md:col-span-2 lg:col-span-12 lg:grid lg:grid-cols-12'
                    : 'lg:col-span-6'
                }`}
              >
                {/* Coastal photograph */}
                <div
                  className={`relative overflow-hidden bg-[#0D2F49] ${
                    isFlagship
                      ? 'aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[360px] lg:col-span-5'
                      : 'aspect-[16/10]'
                  }`}
                >
                  <CoastalImage
                    src={safari.image}
                    alt={safari.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  {/* Subtle bottom scrim for quiet legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061826]/65 via-transparent to-[#061826]/15"
                  />
                  {/* Subtle corner package number */}
                  <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 flex items-center gap-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#061826]/75 backdrop-blur-sm text-white text-xs font-semibold tabular-nums tracking-wide">
                      Safari {safari.index}
                    </span>
                    {isFlagship && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#0E7490]/90 backdrop-blur-sm text-white text-[11px] font-semibold tracking-wide">
                        Complete Route
                      </span>
                    )}
                  </div>
                </div>

                {/* Card content */}
                <div
                  className={`flex flex-col flex-1 min-w-0 p-5 sm:p-7 ${
                    isFlagship ? 'lg:col-span-7 lg:p-8 xl:p-9' : ''
                  }`}
                >
                  {/* Title */}
                  <h3 className="font-display text-[1.35rem] sm:text-[1.6rem] font-semibold text-[#082032] leading-snug tracking-tight">
                    {safari.title}
                  </h3>

                  {/* Key metadata row: duration + number of sightseeing points */}
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-slate-700">
                    <span className="inline-flex items-center gap-1.5 min-w-0">
                      <Clock
                        className="w-4 h-4 text-[#0E7490] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="tabular-nums">{safari.duration}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 shrink-0">
                      <MapPin
                        className="w-4 h-4 text-[#0E7490] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="tabular-nums">
                        {stopCount} Sightseeing Points
                      </span>
                    </span>
                  </div>

                  {/* Description */}
                  <p className="mt-3.5 text-[14.5px] sm:text-[15px] text-slate-600 leading-relaxed">
                    {safari.description}
                  </p>

                  {/* Highlighted special feature */}
                  <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-[#EFF8FA] border border-[#0E7490]/20 px-3.5 py-2.5 text-[#083B4A]">
                    <Anchor
                      className="w-4 h-4 text-[#0E7490] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-[13px] font-semibold leading-snug">
                      {safari.specialFeature}
                    </p>
                  </div>

                  {/* Expandable Explore Route section */}
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <button
                      id={routeButtonId}
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={routePanelId}
                      onClick={() => toggleRoute(safari.id)}
                      className="w-full min-h-[44px] flex items-center justify-between gap-3 rounded-lg border border-slate-200 hover:border-[#0E7490]/45 bg-[#F8FBFD] hover:bg-[#F0F9FB] px-3.5 py-2.5 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490]"
                    >
                      <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#082032]">
                        <Route
                          className="w-4 h-4 text-[#0E7490] shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          {isExpanded ? 'Hide Route' : 'Explore Route'}
                          <span className="ml-1.5 font-normal text-slate-500 tabular-nums">
                            ({stopCount} points)
                          </span>
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#0E7490] shrink-0 transition-transform duration-300 ease-out ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Smooth CSS grid-rows expand/collapse wrapper */}
                    <div
                      id={routePanelId}
                      role="region"
                      aria-labelledby={routeButtonId}
                      aria-hidden={!isExpanded}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isExpanded
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="mt-3 rounded-lg border border-slate-200/80 bg-[#FAFCFD] p-4 sm:p-5">
                          <p className="text-[11px] font-semibold tracking-[0.12em] text-[#0E7490] uppercase mb-3.5">
                            Sightseeing Route · In Order
                          </p>
                          <ol
                            className={`space-y-0 ${
                              isFlagship
                                ? 'sm:columns-2 xl:columns-3 sm:gap-x-6'
                                : stopCount >= 13
                                  ? 'sm:columns-2 sm:gap-x-6'
                                  : ''
                            }`}
                          >
                            {safari.routePoints.map((point, pointIdx) => {
                              const isLast = pointIdx === stopCount - 1;
                              return (
                                <li
                                  key={`${safari.id}-${pointIdx}`}
                                  className="relative flex items-start gap-3 pb-3 last:pb-0 break-inside-avoid"
                                >
                                  {/* Connecting vertical timeline line */}
                                  {!isLast && (
                                    <span
                                      aria-hidden="true"
                                      className="absolute left-[11px] top-6 bottom-0 w-px bg-[#0E7490]/25"
                                    />
                                  )}
                                  <span
                                    aria-hidden="true"
                                    className="relative z-10 inline-flex items-center justify-center w-[23px] h-[23px] rounded-full bg-white border border-[#0E7490]/45 text-[11px] font-semibold text-[#0B5D73] tabular-nums shrink-0 mt-px"
                                  >
                                    {pointIdx + 1}
                                  </span>
                                  <span className="text-[13.5px] text-slate-700 leading-snug pt-0.5">
                                    {point}
                                    {point === 'Tsunami Island' && (
                                      <span className="block text-[11.5px] font-medium text-[#0E7490] mt-0.5">
                                        Unlimited hold
                                      </span>
                                    )}
                                  </span>
                                </li>
                              );
                            })}
                          </ol>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pricing note (strictly Contact for Pricing) */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-slate-500">
                      Pricing
                    </span>
                    <span className="text-sm font-semibold text-[#082032]">
                      {safari.priceLabel}
                    </span>
                  </div>

                  {/* Action buttons */}
                  <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] sm:flex-1 px-4 sm:px-5 py-2.5 bg-[#0E7490] hover:bg-[#0B5D73] active:scale-[0.985] text-white text-sm font-semibold rounded-lg transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Enquire on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onEnquireSafari(safari.title)}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:flex-1 px-4 py-2.5 border border-[#082032]/20 hover:border-[#082032] hover:bg-[#082032]/[0.03] active:scale-[0.985] text-[#082032] text-sm font-semibold rounded-lg transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490]"
                    >
                      <span>Book This Safari</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
