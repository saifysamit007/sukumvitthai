import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Menu, X} from 'lucide-react';
import {BrandLogo} from './BrandLogo';
import {BRAND_INFO} from '../data/restaurantData';

const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'Our Story', href: '#story'},
  {label: 'Menu', href: '#menu'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Contact', href: '#contact'},
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#063138]/95 backdrop-blur-md border-b border-[#afa88c]/20 shadow-lg shadow-black/20'
          : 'bg-gradient-to-b from-[#063138]/80 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 h-16 lg:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Official logo + Single-line Brand Title */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#afa88c] rounded-sm"
        >
          <BrandLogo sizeClass="h-9 lg:h-11 w-auto" />
          <span className="font-serif text-base sm:text-lg lg:text-xl font-medium tracking-wide text-[#f8f6ef] whitespace-nowrap">
            {BRAND_INFO.name}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className="group relative py-1 text-sm font-medium tracking-wide text-[#c5c2b2] hover:text-[#f8f6ef] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#afa88c]"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px bg-[#afa88c] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#menu');
            }}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium tracking-wide bg-[#afa88c] text-[#063138] hover:bg-[#c5c2b2] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f8f6ef]"
          >
            Explore Menu
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#f8f6ef] hover:text-[#afa88c] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#afa88c]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{opacity: 0, y: -12}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="md:hidden bg-[#063138] border-t border-[#afa88c]/20 px-6 py-6 flex flex-col gap-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="py-3 text-base font-medium text-[#f8f6ef] hover:text-[#afa88c] border-b border-[#afa88c]/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#menu');
              }}
              className="mt-4 inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium tracking-wide bg-[#afa88c] text-[#063138] hover:bg-[#c5c2b2] transition-colors"
            >
              Explore Menu
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
