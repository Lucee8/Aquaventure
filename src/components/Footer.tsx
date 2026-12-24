import {buildWhatsAppUrl, getTelHref, SITE_CONFIG} from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="bg-[#061826] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10 pt-10 pb-16 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 pb-8 border-b border-white/10">
          {/* Brand */}
          <div className="shrink-0">
            <a
              href="#top"
              aria-label={SITE_CONFIG.brand.fullName}
              className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] rounded-sm"
            >
              <img
                src={SITE_CONFIG.media.logo.src}
                alt={SITE_CONFIG.media.logo.alt}
                referrerPolicy="no-referrer"
                className="h-12 sm:h-14 w-auto object-contain drop-shadow-[0_1px_12px_rgba(255,255,255,0.3)]"
              />
            </a>
            <p className="mt-2.5 text-xs sm:text-sm text-slate-400">
              {SITE_CONFIG.brand.fullName} · Devbag, Konkan
            </p>
          </div>

          {/* Navigation links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-300 hover:text-white transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#booking"
              className="text-[#7DD3E8] hover:text-white font-medium transition-colors whitespace-nowrap"
            >
              Book Your Ride
            </a>
          </nav>

          {/* Compact contact info */}
          <div className="flex flex-col sm:items-start md:items-end gap-1.5 text-sm">
            <a
              href={getTelHref()}
              className="font-semibold text-white hover:text-[#7DD3E8] transition-colors tabular-nums"
            >
              {SITE_CONFIG.contact.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppUrl(
                `Hello ${SITE_CONFIG.brand.fullName}, I would like to enquire about a boat safari.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-[#7DD3E8] transition-colors text-xs sm:text-sm"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-400">
          <p>
            &copy; {SITE_CONFIG.brand.copyrightYear} {SITE_CONFIG.brand.fullName}. All
            rights reserved.
          </p>
          <p>Trips and water activities are subject to sea &amp; weather conditions.</p>
        </div>
      </div>
    </footer>
  );
}
