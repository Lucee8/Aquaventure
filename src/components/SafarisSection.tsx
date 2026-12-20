import {ArrowUpRight, MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl, SITE_CONFIG} from '../config/siteConfig';
import {CoastalImage} from './CoastalImage';

interface SafarisSectionProps {
  onEnquireSafari: (safariTitle: string) => void;
}

export function SafarisSection({onEnquireSafari}: SafarisSectionProps) {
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
              Curated Konkan boat safaris for calm mornings, islands, and sunsets.
            </h2>
          </div>

          <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
            Every package is tailored to your travel date and group size. Reach out via
            WhatsApp or the enquiry form for current pricing and departure schedules.
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10">
          {SITE_CONFIG.experiences.map((safari, idx) => {
            const isLead = idx === 0;
            const waUrl = buildWhatsAppUrl(
              `Hello ${SITE_CONFIG.brand.fullName}, I would like to enquire about the "${safari.title}" package (${safari.route}). Please share pricing and available slots.`
            );

            return (
              <article
                key={safari.id}
                className={`group flex flex-col min-w-0 bg-white border border-slate-200/85 rounded-sm overflow-hidden transition-shadow duration-200 hover:shadow-[0_12px_32px_rgba(8,32,50,0.08)] ${
                  isLead ? 'lg:col-span-7' : idx === 1 ? 'lg:col-span-5' : 'lg:col-span-6'
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#0D2F49] ${
                    isLead ? 'aspect-[4/3] sm:aspect-[16/10]' : 'aspect-[4/3]'
                  }`}
                >
                  <CoastalImage
                    src={safari.image}
                    alt={safari.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-col flex-1 min-w-0 p-5 sm:p-8">
                  {/* Unboxed quiet metadata line */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
                    <span className="tabular-nums text-[#0E7490] font-semibold">
                      {safari.index}.
                    </span>
                    <span>{safari.route}</span>
                    <span aria-hidden="true">·</span>
                    <span>Duration: {safari.duration}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-[#082032] leading-snug tracking-tight">
                    {safari.title}
                  </h3>

                  <p className="mt-3 text-[15px] text-slate-600 leading-relaxed flex-1">
                    {safari.description}
                  </p>

                  {/* Hairline-separated quiet highlights */}
                  <ul className="mt-5 pt-5 border-t border-slate-100 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-medium text-slate-700">
                    {safari.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="w-1 h-1 rounded-full bg-[#0E7490] shrink-0"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Pricing line (strictly Contact for Pricing) */}
                  <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-medium tracking-wide text-slate-500">
                        Pricing · {safari.groupNote}
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-[#082032]">
                        {safari.priceLabel}
                      </p>
                    </div>
                  </div>

                  {/* Functional enquiry actions */}
                  <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#0E7490] hover:bg-[#0B5D73] active:scale-[0.985] text-white text-sm font-semibold rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Enquire on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onEnquireSafari(safari.title)}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 border border-slate-300 hover:border-[#082032] active:scale-[0.985] text-[#082032] text-sm font-semibold rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490]"
                    >
                      <span>Booking Form</span>
                      <ArrowUpRight className="w-4 h-4" />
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
