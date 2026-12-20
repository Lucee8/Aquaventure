import {ArrowRight, Clock, MessageCircle, Waves} from 'lucide-react';
import {buildWhatsAppUrl, SITE_CONFIG} from '../config/siteConfig';
import {CoastalImage} from './CoastalImage';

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
      className="bg-white py-20 sm:py-24 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 sm:pb-12 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#0E7490] uppercase mb-3">
              Coastal Destinations
            </p>
            <h2
              id="destinations-heading"
              className="font-display text-[#082032] font-semibold tracking-tight leading-[1.16] text-balance"
              style={{fontSize: 'clamp(1.75rem, 3.3vw, 2.75rem)'}}
            >
              Five scenic stops along the Konkan coast.
            </h2>
          </div>

          <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
            Explore Sangam, Nivti, Dolphin, Lighthouse, and Moreshwar Island. Exact route
            order and water activity availability depend on daily sea conditions and tides.
          </p>
        </div>

        {/* Balanced responsive destination cards grid: 3 on row 1, Lighthouse + wide Moreshwar Island on row 2 */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
          {SITE_CONFIG.destinations.map((stop) => {
            const isIslandHighlight = Boolean(stop.hasWaterActivities);
            const waUrl = buildWhatsAppUrl(
              `Hello ${SITE_CONFIG.brand.fullName}, I would like to enquire about visiting ${stop.name}${
                isIslandHighlight ? ' and available water activities' : ''
              }.`
            );

            if (isIslandHighlight) {
              return (
                <article
                  key={stop.id}
                  className="group md:col-span-2 lg:col-span-2 min-w-0 flex flex-col lg:flex-row bg-[#F4F7FA] border border-slate-200/90 rounded-sm overflow-hidden transition-shadow duration-200 hover:shadow-[0_12px_32px_rgba(8,32,50,0.08)]"
                >
                  <div className="relative lg:w-[48%] aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto overflow-hidden bg-[#0D2F49] shrink-0">
                    <CoastalImage
                      src={stop.image}
                      alt={stop.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-col flex-1 min-w-0 justify-between p-5 sm:p-8">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
                        <span className="tabular-nums text-[#0E7490] font-semibold">
                          {stop.index}.
                        </span>
                        <span>{stop.routeType}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#0E7490] font-semibold">
                          Water Activities Available
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl sm:text-[1.75rem] font-semibold text-[#082032] tracking-tight leading-snug">
                        {stop.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-slate-500">
                        {stop.subtitle}
                      </p>

                      <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
                        {stop.summary}
                      </p>

                      {stop.waterActivities && stop.waterActivities.length > 0 && (
                        <div className="mt-5 pt-5 border-t border-slate-200/90">
                          <p className="inline-flex items-start gap-1.5 text-xs font-semibold text-[#082032] mb-2.5 leading-snug">
                            <Waves className="w-3.5 h-3.5 text-[#0E7490] shrink-0 mt-0.5" />
                            <span>Featured Water Activities (Subject to Sea Conditions)</span>
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs font-medium text-slate-700">
                            {stop.waterActivities.map((activity) => (
                              <li key={activity} className="flex items-center gap-2">
                                <span
                                  aria-hidden="true"
                                  className="w-1 h-1 rounded-full bg-[#C2822A] shrink-0"
                                />
                                <span>{activity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="mt-7 pt-5 border-t border-slate-200/90 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                      <button
                        type="button"
                        onClick={() => onSelectDestinationBooking(stop.name)}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#082032] hover:bg-[#0E7490] active:scale-[0.985] text-white text-sm font-semibold rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]"
                      >
                        <span>Enquire for {stop.name}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center sm:justify-start gap-1.5 min-h-[44px] px-2 text-sm font-medium text-slate-700 hover:text-[#0E7490] transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={stop.id}
                className="group min-w-0 flex flex-col bg-white border border-slate-200/85 rounded-sm overflow-hidden transition-shadow duration-200 hover:shadow-[0_12px_32px_rgba(8,32,50,0.08)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D2F49]">
                  <CoastalImage
                    src={stop.image}
                    alt={stop.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-col flex-1 min-w-0 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                    <span className="tabular-nums text-[#0E7490] font-semibold">
                      {stop.index}.
                    </span>
                    <span>{stop.routeType}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#082032] tracking-tight leading-snug">
                    {stop.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                    {stop.subtitle}
                  </p>

                  <p className="mt-3.5 text-sm text-slate-600 leading-relaxed flex-1">
                    {stop.summary}
                  </p>

                  <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-[#0E7490] shrink-0" />
                    <span>Best window: {stop.bestTime}</span>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectDestinationBooking(stop.name)}
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#082032] hover:text-[#0E7490] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] rounded-sm"
                    >
                      <span>Plan Visit</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-1 text-xs font-medium text-slate-600 hover:text-[#0E7490] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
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
