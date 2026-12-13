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
      {/* Background Photography */}
      <div className="absolute inset-0">
        <img
          src={RESTAURANT_IMAGES.heroFeast}
          alt="Authentic Thai dishes including Pad Thai, Tom Yum soup, and Green Curry served on a warm teakwood table"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
        {/* Measured contrast scrims in deep Thai teal */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#063138]/92 via-[#063138]/72 to-[#063138]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#063138] via-transparent to-[#063138]/60" />
      </div>

      {/* Hero Editorial Content */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 sm:px-8 lg:px-10 pt-28 pb-24 lg:py-32">
        <div className="max-w-3xl">
          {/* Subtle Thai-inspired ornamental lead-in */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="flex items-center gap-3 mb-6 text-sm tracking-wide text-[#afa88c]"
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
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="font-serif text-[clamp(2.35rem,5vw,4.35rem)] leading-[1.08] font-medium tracking-tight text-[#f8f6ef] mb-6"
          >
            The Taste of Thailand,
            <br />
            <span className="text-[#afa88c] italic font-normal">
              Right Here in Bangladesh.
            </span>
          </motion.h1>

          <motion.p
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1]}}
            className="text-base sm:text-lg lg:text-xl leading-relaxed text-[#f8f6ef]/90 max-w-xl mb-10"
          >
            Authentic Thai flavors, homemade with heart. Discover a little taste
            of Thailand at Sukumvit.
          </motion.p>

          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('#menu')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-medium bg-[#afa88c] text-[#063138] hover:bg-[#c5c2b2] transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f8f6ef]"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('#story')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-medium border border-[#afa88c]/55 text-[#f8f6ef] hover:border-[#afa88c] hover:bg-[#0a4147]/70 transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#afa88c]"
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
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-xs tracking-widest text-[#c5c2b2] hover:text-[#f8f6ef] transition-colors"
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
          <ArrowDown className="w-4 h-4 text-[#afa88c]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
