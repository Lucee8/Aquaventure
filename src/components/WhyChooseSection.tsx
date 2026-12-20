import {SITE_CONFIG} from '../config/siteConfig';

export function WhyChooseSection() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-choose-heading"
      className="bg-[#082032] text-white py-20 sm:py-24 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Editorial lead column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 min-w-0">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E6C38E] uppercase mb-3">
              Why Choose Us
            </p>
            <h2
              id="why-choose-heading"
              className="font-display text-white font-semibold tracking-tight leading-[1.15] text-balance"
              style={{fontSize: 'clamp(1.7rem, 3.1vw, 2.55rem)'}}
            >
              Calm, safe, and welcoming journeys on every tide.
            </h2>
            <p className="mt-5 text-[15px] text-slate-300 leading-relaxed max-w-[40ch]">
              Great boat safaris rely on preparation, attentive handling, and genuine
              hospitality. Replace or expand these core promises to match your fleet.
            </p>
          </div>

          {/* Clean hairline-divided pillars */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-white/15">
            {SITE_CONFIG.whyChooseUs.map((pillar, idx) => (
              <div
                key={pillar.index}
                className={`py-8 sm:pr-8 border-b border-white/15 ${
                  idx % 2 === 1 ? 'sm:pl-8 sm:border-l sm:border-l-white/15' : ''
                } ${idx === SITE_CONFIG.whyChooseUs.length - 1 ? 'sm:col-span-2 sm:pl-0 sm:border-l-0' : ''}`}
              >
                <span className="text-xs font-semibold tabular-nums tracking-[0.14em] text-[#E6C38E]">
                  {pillar.index}.
                </span>
                <h3 className="mt-2.5 font-display text-2xl font-medium text-white tracking-tight">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] text-slate-300 leading-relaxed max-w-[54ch]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
