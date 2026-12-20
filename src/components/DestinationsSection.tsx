import {useState} from 'react';
import {ArrowRight, Clock, Compass} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import {CoastalImage} from './CoastalImage';

interface DestinationsSectionProps {
  onSelectDestinationBooking: (destinationName: string) => void;
}

export function DestinationsSection({
  onSelectDestinationBooking,
}: DestinationsSectionProps) {
  const [activeId, setActiveId] = useState<string>(SITE_CONFIG.destinations[0].id);

  const activeDestination =
    SITE_CONFIG.destinations.find((d) => d.id === activeId) ?? SITE_CONFIG.destinations[0];

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="bg-white py-20 sm:py-24 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#0E7490] uppercase mb-3">
            Coastal Destinations
          </p>
          <h2
            id="destinations-heading"
            className="font-display text-[#082032] font-semibold tracking-tight leading-[1.16] text-balance"
            style={{fontSize: 'clamp(1.9rem, 3.3vw, 2.75rem)'}}
          >
            From tranquil backwaters to sweeping ocean horizons.
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-slate-600 leading-relaxed">
            Select a stop along our sample coastal route to preview scenery and ideal
            lighting conditions. Destination names are placeholders you can customize for
            your exact shoreline.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Interactive route selector list */}
          <div
            role="tablist"
            aria-label="Coastal destination stops"
            className="lg:col-span-5 flex flex-col divide-y divide-slate-200 border-y border-slate-200"
          >
            {SITE_CONFIG.destinations.map((stop) => {
              const isActive = stop.id === activeDestination.id;
              return (
                <button
                  key={stop.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`destination-panel-${stop.id}`}
                  onClick={() => setActiveId(stop.id)}
                  className={`w-full text-left py-6 px-4 sm:px-5 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E7490] ${
                    isActive
                      ? 'bg-[#F4F7FA] text-[#082032]'
                      : 'bg-white text-slate-700 hover:bg-slate-50/80'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                        <span
                          className={`tabular-nums font-semibold ${
                            isActive ? 'text-[#0E7490]' : 'text-slate-400'
                          }`}
                        >
                          {stop.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{stop.routeType}</span>
                      </div>
                      <h3
                        className={`mt-1.5 font-display text-xl font-semibold tracking-tight ${
                          isActive ? 'text-[#082032]' : 'text-slate-800'
                        }`}
                      >
                        {stop.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">{stop.placeholderTag}</p>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 mt-1 shrink-0 transition-transform duration-200 ${
                        isActive
                          ? 'text-[#0E7490] translate-x-1'
                          : 'text-slate-300'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active destination preview panel */}
          <div
            id={`destination-panel-${activeDestination.id}`}
            role="tabpanel"
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#0D2F49]">
              <CoastalImage
                key={activeDestination.id}
                src={activeDestination.image}
                alt={activeDestination.imageAlt}
                className="w-full h-full object-cover animate-lightbox"
              />
            </div>

            <div className="pt-7 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="max-w-xl">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-500 mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#0E7490]" />
                    <span>Best time: {activeDestination.bestTime}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-[#0E7490]" />
                    <span>{activeDestination.routeType}</span>
                  </span>
                </div>

                <p className="text-[15px] text-slate-700 leading-relaxed">
                  {activeDestination.summary}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
                  {activeDestination.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="w-1 h-1 rounded-full bg-[#C2822A] shrink-0"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectDestinationBooking(activeDestination.name)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#082032] text-[#082032] hover:bg-[#082032] hover:text-white text-sm font-semibold rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]"
              >
                <span>Plan This Route</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
