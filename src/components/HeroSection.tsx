import {motion} from 'motion/react';
import {ArrowDown, ArrowRight} from 'lucide-react';
import {RESTAURANT_IMAGES} from '../data/restaurantData';

export function HeroSection({prefersReduced = false}: {prefersReduced?: boolean}) {
  const scrollTo = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center overflow-hidden bg-[#063138]"
    >
      {/* Clean Cool Deep Teal Ambient Background (No Warm/Yellowish Tones) */}
      <div className="absolute inset-0 bg-[#063138]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 25%, rgba(10, 65, 71, 0.8) 0%, transparent 60%), radial-gradient(circle at 25% 75%, rgba(4, 36, 41, 0.9) 0%, transparent 70%)',
        }}
      />

      {/* Hero Editorial Content */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 sm:px-8 lg:px-10 pt-28 pb-24 lg:py-32">
        <div className="max-w-3xl">
          {/* Subtle Thai-inspired ornamental lead-in */}
          <motion.div
            initial={{opacity: 1, y: 8}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
            className="flex items-center gap-3 mb-6 text-sm tracking-wide text-[#cbd5e1]"
          >
            <svg width="20" height="12" viewBox="0 0 20 12" fill="none" aria-hidden="true">
              <path d="M10 1L14 6L10 11L6 6L10 1Z" stroke="currentColor" strokeWidth="1" />
              <path d="M0 6H5M15 6H20" stroke="currentColor" strokeWidth="1" />
            </svg>
            <span>Sukumvit Thai Restaurant</span>
            <span aria-hidden="true">·</span>
            <span>Bangladesh</span>
          </motion.div>

          <motion.h1
            initial={{opacity: 1, y: 10}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="font-serif text-[clamp(2.35rem,5vw,4.35rem)] leading-[1.08] font-medium tracking-tight text-[#f8f6ef] mb-6"
          >
            The Taste of Thailand,
            <br />
            <span className="text-[#cbd5e1] italic font-normal">
              Right Here in Bangladesh.
            </span>
          </motion.h1>

          <motion.p
            initial={{opacity: 1, y: 10}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1]}}
            className="text-base sm:text-lg lg:text-xl leading-relaxed text-[#f8f6ef]/95 max-w-xl mb-10"
          >
            Authentic Thai flavors, homemade with heart. Discover a little taste
            of Thailand at Sukumvit.
          </motion.p>

          <motion.div
            initial={{opacity: 1, y: 10}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('#menu')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-medium bg-[#cbd5e1] text-[#063138] hover:bg-[#94a3b8] transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f8f6ef]"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('#story')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-medium border border-[#cbd5e1]/55 text-[#f8f6ef] hover:border-[#cbd5e1] hover:bg-[#0a4147]/70 transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cbd5e1]"
            >
              <span>Discover Our Story</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#philosophy"
        onClick={(e) => {
          e.preventDefault();
          scrollTo('#philosophy');
        }}
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{delay: 0.5, duration: 0.6}}
        aria-label="Scroll to philosophy section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-xs tracking-widest text-[#94a3b8] hover:text-[#f8f6ef] transition-colors"
      >
        <span>Scroll</span>
        <motion.span
          animate={prefersReduced ? undefined : {y: [0, 5, 0]}}
          transition={
            prefersReduced
              ? {duration: 0}
              : {duration: 2.2, repeat: Infinity, ease: 'easeInOut'}
          }
        >
          <ArrowDown className="w-4 h-4 text-[#cbd5e1]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
