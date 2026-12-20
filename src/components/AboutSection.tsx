import {SITE_CONFIG} from '../config/siteConfig';
import {CoastalImage} from './CoastalImage';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white py-20 sm:py-24 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Editorial coastal photograph */}
          <div className="lg:col-span-6 relative min-w-0">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden rounded-sm bg-[#E9EFF5]">
              <CoastalImage
                src={SITE_CONFIG.media.about.src}
                alt={SITE_CONFIG.media.about.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Editorial narrative */}
          <div className="lg:col-span-6 flex flex-col justify-center min-w-0">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#0E7490] uppercase mb-3">
              About Aquaventure
            </p>

            <h2
              id="about-heading"
              className="font-display text-[#082032] font-semibold tracking-tight leading-[1.18] text-balance"
              style={{fontSize: 'clamp(1.7rem, 3.2vw, 2.6rem)'}}
            >
              {SITE_CONFIG.about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base text-slate-600 leading-[1.7] max-w-[60ch]">
              {SITE_CONFIG.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Clean hairline key facts — zero pills, zero nested boxes */}
            <dl className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-slate-200 pt-8">
              {SITE_CONFIG.about.pillars.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-medium tracking-wide text-slate-500">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-[#082032] leading-snug">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
