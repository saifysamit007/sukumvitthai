import {useState} from 'react';
import {OFFICIAL_LOGO_URL} from '../data/restaurantData';

interface BrandLogoProps {
  className?: string;
  sizeClass?: string;
}

export function BrandLogo({className = '', sizeClass = 'h-10 w-auto'}: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`inline-flex items-center justify-center border border-[#afa88c]/50 bg-[#0a4147] text-[#afa88c] font-serif text-sm tracking-wider px-2.5 py-1.5 shrink-0 ${className}`}
        aria-label="Sukumvit Thai Restaurant emblem"
      >
        ST
      </div>
    );
  }

  return (
    <img
      src={OFFICIAL_LOGO_URL}
      alt="Sukumvit Thai Restaurant official logo"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${sizeClass} object-contain rounded-sm shrink-0 ${className}`}
    />
  );
}
