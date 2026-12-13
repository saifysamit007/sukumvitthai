import {motion} from 'motion/react';
import {BRAND_INFO, RESTAURANT_IMAGES} from '../data/restaurantData';
import {ThaiHairlineDivider} from './ThaiOrnaments';

const PHILOSOPHY_VALUES = [
  {
    index: '01.',
    title: 'Authentic Thai Flavors',
    detail:
      'Guided by balance—bright citrus, fragrant herbs, slow warmth, and savory depth.',
  },
  {
    index: '02.',
    title: 'Homemade with Heart',
    detail:
      'Prepared with the unhurried care and comfort of a welcoming Thai home kitchen.',
  },
  {
    index: '03.',
    title: 'Warm Thai Hospitality',
    detail:
      'Every table is greeted with genuine kindness so every guest feels right at home.',
  },
];

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="py-24 lg:py-32 bg-[#063138] border-t border-[#afa88c]/15"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Editorial Image */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full overflow-hidden bg-[#0a4147] border border-[#afa88c]/20">
              <img
                src={RESTAURANT_IMAGES.tomYum}
                alt="Steaming bowl of authentic Thai Tom Yum soup garnished with lemongrass and fresh herbs"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full min-h-[340px] lg:min-h-[540px] object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#063138]/90 via-[#063138]/40 to-transparent">
                <p className="text-xs tracking-wide text-[#afa88c]">
                  Warm Aromatics · Handcrafted Bowls
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Philosophy Prose & 3 Core Values */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="font-serif text-xl text-[#afa88c]/85" lang="th">
                {BRAND_INFO.thaiScript}
              </span>
              <span className="h-px w-10 bg-[#afa88c]/40" aria-hidden="true" />
              <span className="text-sm text-[#c5c2b2]">Our Philosophy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#f8f6ef] leading-[1.15] mb-6">
              A Little Taste of Thailand
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#c5c2b2] mb-10 max-w-xl">
              At Sukumvit, we believe food is more than just a meal. It’s a
              feeling, a memory, and a journey. Inspired by the vibrant streets
              and comforting kitchens of Thailand, we bring heartfelt homemade
              Thai flavors to Bangladesh.
            </p>

            <ThaiHairlineDivider className="mb-8" />

            <div className="divide-y divide-[#afa88c]/15">
              {PHILOSOPHY_VALUES.map((item) => (
                <div key={item.title} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-lg text-[#afa88c] tabular-nums shrink-0">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-[#f8f6ef] mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#c5c2b2] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
