import {ExternalLink, PenLine} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import {GoogleLogo, GoogleWordmark} from './GoogleLogo';
import {GoogleMapsEmbed} from './GoogleMapsEmbed';

export function ReviewsSection() {
  const {
    eyebrow,
    heading,
    subtitle,
    readReviewsUrl,
    writeReviewUrl,
    mapsEmbedUrl,
    locationLabel,
  } = SITE_CONFIG.googleReviews;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-white py-14 sm:py-16 lg:py-20 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        {/* Compact authentic Google Reviews card */}
        <div className="bg-[#F6FAFC] border border-slate-200/90 rounded-xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
            {/* Heading + Google branding */}
            <div className="max-w-xl min-w-0">
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-slate-200/80 shrink-0">
                  <GoogleLogo className="w-5 h-5" />
                </span>
                <p className="text-sm font-semibold text-[#082032] leading-tight">
                  <GoogleWordmark className="text-sm" />{' '}
                  <span className="text-slate-600 font-medium">· {eyebrow}</span>
                </p>
              </div>

              <h2
                id="reviews-heading"
                className="font-display text-[#082032] font-semibold tracking-tight leading-[1.16] text-balance"
                style={{fontSize: 'clamp(1.65rem, 3vw, 2.35rem)'}}
              >
                {heading}
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {subtitle} Read genuine feedback written directly by guests on Google, or
                share your own trip experience.
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Reviews are hosted directly by Google and are not automatically synced to
                this page.
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href={readReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-[#0E7490] hover:bg-[#0B5D73] active:scale-[0.985] text-white text-sm font-semibold transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490]"
              >
                <span>Read All Google Reviews</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={writeReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-white hover:bg-[#EBF6F9] active:scale-[0.985] text-[#082032] border border-[#0E7490]/35 hover:border-[#0E7490] text-sm font-semibold transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490]"
              >
                <PenLine className="w-4 h-4 text-[#0E7490] shrink-0" aria-hidden="true" />
                <span>Write a Review</span>
              </a>
            </div>
          </div>
        </div>

        {/* Compact responsive Google Maps embed */}
        <GoogleMapsEmbed
          embedUrl={mapsEmbedUrl}
          listingUrl={readReviewsUrl}
          locationLabel={locationLabel}
        />
      </div>
    </section>
  );
}
