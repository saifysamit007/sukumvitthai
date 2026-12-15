import {Instagram} from 'lucide-react';
import {BRAND_INFO, RestaurantContactInfo} from '../data/restaurantData';
import {BrandLogo} from './BrandLogo';

interface FooterProps {
  contactInfo: RestaurantContactInfo;
}

const FOOTER_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'Our Story', href: '#story'},
  {label: 'Menu', href: '#menu'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Contact', href: '#contact'},
];

export function Footer({contactInfo}: FooterProps) {
  const scrollTo = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <footer className="bg-[#063138] border-t border-[#cbd5e1]/25 text-[#94a3b8]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-[#cbd5e1]/15">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5 mb-5">
              <BrandLogo sizeClass="h-12 w-auto" />
              <span className="font-serif text-xl sm:text-2xl text-[#f8f6ef]">
                {BRAND_INFO.name}
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#94a3b8] leading-relaxed max-w-md mb-5">
              Serving flavors that fly you straight to Thailand. Heartfelt,
              homemade Thai food in Bangladesh. A warm welcome &amp; comforting
              food awaits.
            </p>
            <p className="font-serif italic text-base text-[#cbd5e1]">
              {BRAND_INFO.tagline}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-lg text-[#f8f6ef] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="hover:text-[#f8f6ef] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders & Social */}
          <div className="md:col-span-4 space-y-3 text-sm">
            <h3 className="font-serif text-lg text-[#f8f6ef] mb-4">
              Visit &amp; Contact
            </h3>
            <p className="leading-relaxed">{contactInfo.address}</p>
            <p className="tabular-nums">{contactInfo.phone}</p>
            <p>{contactInfo.email}</p>
            <p className="tabular-nums">{contactInfo.openingHours}</p>

            <div className="pt-3">
              {contactInfo.instagramUrl ? (
                <a
                  href={contactInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#cbd5e1] hover:text-[#f8f6ef] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>{contactInfo.instagramHandle}</span>
                </a>
              ) : (
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#contact');
                  }}
                  className="inline-flex items-center gap-2 text-[#cbd5e1] hover:text-[#f8f6ef] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>{contactInfo.instagramHandle}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94a3b8]/80">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_INFO.name}. All rights
            reserved.
          </p>
          <p>{BRAND_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
