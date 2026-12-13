import {motion} from 'motion/react';
import {RESTAURANT_IMAGES} from '../data/restaurantData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 lg:py-32 bg-[#042429] border-t border-[#afa88c]/15 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        {/* Editorial Heading */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-3xl mb-14 lg:mb-18"
        >
          <p className="text-sm tracking-wide text-[#afa88c] mb-3">
            The Sukumvit Atmosphere
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#f8f6ef] leading-[1.12] mb-5">
            More Than a Meal.
            <br />
            <span className="text-[#afa88c] italic font-normal">
              It’s a Thai Experience.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#c5c2b2] leading-relaxed max-w-2xl">
            From the first aroma to the last bite, every visit is an invitation
            to experience the warmth and richness of Thai food culture.
          </p>
        </motion.div>

        {/* Asymmetric Collage Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Vertical Portrait — Fresh Ingredients */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="md:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 overflow-hidden bg-[#0a4147] border border-[#afa88c]/20 aspect-[3/4] md:aspect-auto md:min-h-[520px]">
              <img
                src={RESTAURANT_IMAGES.ingredients}
                alt="Fresh Thai lemongrass, galangal, makrut lime leaves, chilies, and granite mortar and pestle"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#063138]/95 via-[#063138]/55 to-transparent">
                <p className="font-serif text-xl text-[#f8f6ef] mb-1">
                  Fresh Aromatics &amp; Herbs
                </p>
                <p className="text-sm text-[#c5c2b2]">
                  Lemongrass, galangal, makrut lime, and stone-pounded spice.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Stacked Asymmetric Grid */}
          <div className="md:col-span-7 flex flex-col gap-6 lg:gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 flex-1">
              <motion.div
                initial={{opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-60px'}}
                transition={{duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
                className="relative overflow-hidden bg-[#0a4147] border border-[#afa88c]/20 aspect-[4/3] sm:aspect-auto"
              >
                <img
                  src={RESTAURANT_IMAGES.padThai}
                  alt="Authentic Pad Thai garnished with lime, roasted peanuts, and fresh herbs"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#063138]/90 via-[#063138]/40 to-transparent">
                  <p className="text-xs tracking-wide text-[#afa88c]">
                    Wok-Tossed Comfort
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-60px'}}
                transition={{duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
                className="relative overflow-hidden bg-[#0a4147] border border-[#afa88c]/20 aspect-[4/3] sm:aspect-auto"
              >
                <img
                  src={RESTAURANT_IMAGES.greenCurry}
                  alt="Traditional Thai green curry in celadon ceramic with steamed jasmine rice"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#063138]/90 via-[#063138]/40 to-transparent">
                  <p className="text-xs tracking-wide text-[#afa88c]">
                    Balanced Spice &amp; Coconut
                  </p>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1]}}
              className="relative overflow-hidden bg-[#0a4147] border border-[#afa88c]/20 aspect-[16/9]"
            >
              <img
                src={RESTAURANT_IMAGES.heroFeast}
                alt="Warm Thai dining table setting for shared hospitality"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#063138]/95 via-[#063138]/45 to-transparent flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <p className="font-serif text-lg sm:text-xl text-[#f8f6ef]">
                    Gathered Around the Table
                  </p>
                  <p className="text-sm text-[#c5c2b2]">
                    Designed for unhurried conversation and shared dishes.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
