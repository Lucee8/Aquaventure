import {Star} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-white py-20 sm:py-24 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 sm:pb-12 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#0E7490] uppercase mb-3">
              Testimonials
            </p>
            <h2
              id="reviews-heading"
              className="font-display text-[#082032] font-semibold tracking-tight leading-[1.16] text-balance"
              style={{fontSize: 'clamp(1.7rem, 3.2vw, 2.65rem)'}}
            >
              Guest feedback &amp; sample reviews.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-slate-500 max-w-sm leading-relaxed">
            All cards below are clearly marked sample placeholders—not verified guest
            testimonials. Replace them in <code className="text-[#082032] font-medium">siteConfig.ts</code> once live reviews are collected.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {SITE_CONFIG.sampleReviews.map((review) => (
            <blockquote
              key={review.id}
              className="min-w-0 last:md:col-span-2 last:lg:col-span-1 flex flex-col justify-between bg-[#F4F7FA] border border-slate-200/80 rounded-sm p-6 sm:p-8"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#C2822A] mb-5"
                  aria-label={`${review.rating} out of 5 star sample rating`}
                >
                  {Array.from({length: review.rating}).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="font-display text-lg text-[#082032] leading-relaxed italic">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-8 pt-5 border-t border-slate-200/90">
                <p className="text-sm font-semibold text-[#082032]">
                  {review.authorLabel}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {review.tripType} · Sample Placeholder
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
