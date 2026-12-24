import {Anchor, Compass, ShieldCheck, Users} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';

const PILLAR_ICONS = [ShieldCheck, Anchor, Compass, Users] as const;

export function WhyChooseSection() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-choose-heading"
      className="bg-[#082032] text-white py-14 sm:py-16 lg:py-20 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="max-w-xl mb-8 sm:mb-10">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#7DD3E8] uppercase mb-2">
            Why Choose Us
          </p>
          <h2
            id="why-choose-heading"
            className="font-display text-white font-semibold tracking-tight leading-[1.16] text-balance"
            style={{fontSize: 'clamp(1.65rem, 3vw, 2.35rem)'}}
          >
            Calm, safe, and welcoming journeys on every tide.
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {SITE_CONFIG.whyChooseUs.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] ?? Compass;
            return (
              <div
                key={pillar.index}
                className="group rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 hover:border-[#7DD3E8]/35 p-4 sm:p-6 transition-all duration-200"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#0E7490]/25 text-[#7DD3E8] transition-colors duration-200 group-hover:bg-[#0E7490] group-hover:text-white"
                >
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="mt-4 font-display text-base sm:text-lg font-semibold text-white tracking-tight leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
