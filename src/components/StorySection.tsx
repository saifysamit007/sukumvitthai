import {motion} from 'motion/react';
import {ArrowRight} from 'lucide-react';
import {RESTAURANT_IMAGES} from '../data/restaurantData';
import {ThaiLatticePattern} from './ThaiOrnaments';

export function StorySection() {
  const scrollToHospitality = () => {
    const el = document.querySelector('#hospitality');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <section
      id="story"
      className="relative py-24 lg:py-32 bg-[#0a4147] overflow-hidden border-y border-[#afa88c]/15"
    >
      {/* Subtle Thai-inspired geometric pattern accent */}
      <div className="absolute -top-6 -right-6 opacity-60 pointer-events-none">
        <ThaiLatticePattern />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Story Copy */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1"
          >
            <p className="text-sm tracking-wide text-[#afa88c] mb-4">
              Our Story
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-tight text-[#f8f6ef] leading-[1.15] mb-6">
              Inspired by Thailand. Made With Heart.
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#c5c2b2] mb-8">
              At Sukumvit Thai Restaurant, we bring the comforting flavors and
              warm spirit of Thailand closer to home. Our passion lies in
              serving heartfelt Thai food in Bangladesh, creating a welcoming
              space where every guest feels at home.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToHospitality}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm sm:text-base font-medium border border-[#afa88c] text-[#f8f6ef] hover:bg-[#afa88c] hover:text-[#063138] transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#afa88c]"
              >
                <span>Get to Know Us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Lifestyle Dining Room Image */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 flex order-1 lg:order-2"
          >
            <div className="relative w-full overflow-hidden bg-[#063138] border border-[#afa88c]/20">
              <img
                src={RESTAURANT_IMAGES.diningRoom}
                alt="Warm contemporary Thai restaurant dining room with deep teal walls, teakwood tables, and brass pendant lamps"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full min-h-[320px] lg:min-h-[480px] object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
