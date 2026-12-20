import {buildWhatsAppUrl, getTelHref, SITE_CONFIG} from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="bg-[#061826] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10 pt-14 pb-20 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand column */}
          <div className="sm:col-span-2 md:col-span-5">
            <a
              href="#top"
              aria-label={SITE_CONFIG.brand.fullName}
              className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] rounded-sm"
            >
              <img
                src={SITE_CONFIG.media.logo.src}
                alt={SITE_CONFIG.media.logo.alt}
                referrerPolicy="no-referrer"
                className="h-14 sm:h-16 w-auto object-contain drop-shadow-[0_1px_12px_rgba(255,255,255,0.35)]"
              />
            </a>
            <p className="mt-4 text-sm text-slate-300/85 leading-relaxed max-w-sm">
              {SITE_CONFIG.brand.footerSummary}
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#E6C38E] uppercase mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block py-0.5 text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#booking"
                  className="inline-block py-0.5 text-slate-300 hover:text-white transition-colors"
                >
                  Book Safari
                </a>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="md:col-span-3 min-w-0">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#E6C38E] uppercase mb-4">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300/90 break-words">
              <li>{SITE_CONFIG.contact.address}</li>
              <li>
                <a
                  href={getTelHref()}
                  className="inline-block py-0.5 hover:text-white transition-colors tabular-nums"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${SITE_CONFIG.brand.fullName}, I would like to enquire about a boat safari.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-0.5 hover:text-white transition-colors"
                >
                  WhatsApp Enquiry
                </a>
              </li>
              <li className="break-all sm:break-words">{SITE_CONFIG.contact.email}</li>
              <li className="text-xs text-slate-400">
                {SITE_CONFIG.contact.operatingHours}
              </li>
            </ul>
          </div>

          {/* Social links */}
          <div className="sm:col-span-2 md:col-span-2 min-w-0">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#E6C38E] uppercase mb-4">
              Social
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-block py-0.5 text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}{' '}
                    <span className="text-xs text-slate-400 block break-words">{item.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {SITE_CONFIG.brand.copyrightYear} {SITE_CONFIG.brand.fullName}. All
            rights reserved.
          </p>
          <p>Replace placeholder details in site configuration before live launch.</p>
        </div>
      </div>
    </footer>
  );
}
