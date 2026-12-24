import {Anchor, Compass, ShieldCheck, Users} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import {CoastalImage} from './CoastalImage';

const HIGHLIGHT_ICONS = {
  'safety-first': ShieldCheck,
  'local-experience': Anchor,
  'family-friendly': Users,
  'scenic-routes': Compass,
} as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#FAFDFE] border-t border-slate-200/80 py-12 sm:py-14 lg:py-16 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-7 sm:gap-8 lg:gap-10">
          {/* Compact coastal boat photograph */}
          <div className="lg:col-span-4 min-w-0">
            <div className="aspect-[16/10] lg:aspect-auto lg:h-[224px] overflow-hidden rounded-xl bg-[#E9EFF5] shadow-[0_8px_24px_rgba(8,32,50,0.08)] border border-slate-200/70">
              <CoastalImage
                src={SITE_CONFIG.media.about.src}
                alt={SITE_CONFIG.media.about.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Compact horizontal content & highlights */}
          <div className="lg:col-span-8 min-w-0">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-[#0E7490] uppercase mb-2">
              {SITE_CONFIG.about.eyebrow}
            </p>

            <h2
              id="about-heading"
              className="font-display text-[#082032] font-semibold tracking-tight leading-[1.18] text-balance"
              style={{fontSize: 'clamp(1.5rem, 2.6vw, 2.15rem)'}}
            >
              {SITE_CONFIG.about.heading}
            </h2>

            <p className="mt-2.5 text-[14.5px] sm:text-[15px] text-slate-600 leading-relaxed max-w-[62ch]">
              {SITE_CONFIG.about.summary}
            </p>

            {/* Four compact highlights with icons */}
            <ul className="mt-5 pt-5 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {SITE_CONFIG.about.highlights.map((item) => {
                const Icon =
                  HIGHLIGHT_ICONS[item.id as keyof typeof HIGHLIGHT_ICONS] ?? Compass;
                return (
                  <li key={item.id} className="flex items-start gap-3 min-w-0">
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#EBF6F9] text-[#0E7490] shrink-0 mt-0.5"
                    >
                      <Icon className="w-[18px] h-[18px]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#082032] leading-snug">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs sm:text-[13px] text-slate-600 leading-snug">
                        {item.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
