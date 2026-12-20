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

  const handleNavClick = () => setMobileOpen(false);

  const solidHeader = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        solidHeader
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 text-[#082032]'
          : 'bg-gradient-to-b from-[#061826]/65 to-transparent text-white'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={handleNavClick}
          className="font-display text-lg sm:text-xl lg:text-[1.4rem] font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] rounded-sm"
        >
          {SITE_CONFIG.brand.fullName}
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8 text-sm font-medium"
        >
          {SITE_CONFIG.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link-underline whitespace-nowrap shrink-0 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] rounded-sm ${
                solidHeader
                  ? 'text-slate-700 hover:text-[#082032]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0E7490] ${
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
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] ${
              solidHeader
                ? 'text-[#082032] hover:bg-slate-100'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-slate-200 px-5 py-6 text-[#082032]"
        >
          <div className="flex flex-col divide-y divide-slate-100">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3.5 text-base font-medium text-slate-800 hover:text-[#0E7490] transition-colors flex items-center justify-between"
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
              className="w-full py-3.5 px-5 bg-[#0E7490] hover:bg-[#0B5D73] text-white text-sm font-semibold rounded-sm transition-colors cursor-pointer"
            >
              Book Your Safari
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
