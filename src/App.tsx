import {useEffect, useState} from 'react';
import {MotionConfig} from 'motion/react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {PhilosophySection} from './components/PhilosophySection';
import {MenuSection} from './components/MenuSection';
import {ExperienceSection} from './components/ExperienceSection';
import {StorySection} from './components/StorySection';
import {GallerySection} from './components/GallerySection';
import {HospitalitySection} from './components/HospitalitySection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {
  DEFAULT_CONTACT_PLACEHOLDERS,
  RestaurantContactInfo,
} from './data/restaurantData';

const STORAGE_KEY = 'sukumvit_contact_info_v1';

export default function App() {
  const [contactInfo, setContactInfo] = useState<RestaurantContactInfo>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return {...DEFAULT_CONTACT_PLACEHOLDERS, ...JSON.parse(saved)};
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_CONTACT_PLACEHOLDERS;
  });

  const [prefersReduced, setPrefersReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(contactInfo));
    } catch {
      // Ignore storage write errors
    }
  }, [contactInfo]);

  const handleResetContact = () => {
    setContactInfo(DEFAULT_CONTACT_PLACEHOLDERS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage remove errors
    }
  };

  return (
    <MotionConfig
      reducedMotion="never"
      transition={prefersReduced ? {duration: 0} : undefined}
    >
      <div className="min-h-screen bg-[#063138] text-[#f8f6ef] flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#afa88c] focus:text-[#063138] focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <HeroSection prefersReduced={prefersReduced} />
          <PhilosophySection />
          <MenuSection />
          <ExperienceSection />
          <StorySection />
          <GallerySection />
          <HospitalitySection />
          <ContactSection
            contactInfo={contactInfo}
            onUpdateContact={setContactInfo}
            onResetContact={handleResetContact}
          />
        </main>

        <Footer contactInfo={contactInfo} />
      </div>
    </MotionConfig>
  );
}
