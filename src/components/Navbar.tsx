import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({onBookClick}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const handleNavClick = () => setMobileOpen(false);

  const solidHeader = scrolled || mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          solidHeader
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 text-[#082032]'
            : 'bg-gradient-to-b from-[#061826]/70 to-transparent text-white'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 h-16 lg:h-20 flex items-center justify-between gap-3 lg:gap-8">
          {/* Zone 1: Brand logo */}
          <a
            href="#top"
            onClick={handleNavClick}
            aria-label={SITE_CONFIG.brand.fullName}
            className="inline-flex items-center shrink-0 rounded-sm py-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]"
          >
            <img
              src={SITE_CONFIG.media.logo.src}
              alt={SITE_CONFIG.media.logo.alt}
              referrerPolicy="no-referrer"
              className={`h-11 sm:h-12 lg:h-14 w-auto object-contain select-none transition-all duration-200 ${
                solidHeader
                  ? ''
                  : 'drop-shadow-[0_1px_10px_rgba(255,255,255,0.65)]'
              }`}
            />
          </a>

          {/* Zone 2: Concise single-line nav links (desktop >= 1024px prevents tablet crowding) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium shrink-0"
          >
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link-underline whitespace-nowrap shrink-0 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] rounded-sm ${
                  solidHeader
                    ? 'text-slate-700 hover:text-[#082032]'
                    : 'text-white/92 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action button / mobile & tablet toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className={`hidden sm:inline-flex items-center justify-center px-4 lg:px-5 py-2.5 text-sm font-semibold rounded-sm transition-all duration-200 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490] ${
                solidHeader
                  ? 'bg-[#0E7490] text-white hover:bg-[#0B5D73]'
                  : 'bg-white text-[#082032] hover:bg-slate-100'
              }`}
            >
              Book Your Safari
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] ${
                solidHeader
                  ? 'text-[#082032] hover:bg-slate-100'
                  : 'text-white hover:bg-white/15'
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile / tablet navigation drawer */}
        {mobileOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="lg:hidden bg-white border-t border-slate-200 px-5 sm:px-8 py-6 text-[#082032] max-h-[calc(100svh-4rem)] overflow-y-auto shadow-xl"
          >
            <div className="flex flex-col divide-y divide-slate-100">
              {SITE_CONFIG.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="min-h-[48px] py-3 text-base font-medium text-slate-800 hover:text-[#0E7490] transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
            <div className="pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookClick();
                }}
                className="w-full min-h-[48px] py-3.5 px-5 bg-[#0E7490] hover:bg-[#0B5D73] active:scale-[0.985] text-white text-sm font-semibold rounded-sm transition-all cursor-pointer"
              >
                Book Your Safari
              </button>
            </div>
          </nav>
        )}
      </header>

      {/* Dim backdrop behind open mobile drawer */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation overlay"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-[#061826]/45 backdrop-blur-[2px] cursor-default"
        />
      )}
    </>
  );
}
