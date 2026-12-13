import {motion} from 'motion/react';
import {Flame, Heart, Home} from 'lucide-react';

const HOSPITALITY_PILLARS = [
  {
    icon: Flame,
    title: 'Authentic Flavors',
    description:
      'A celebration of the vibrant and comforting flavors of Thailand.',
  },
  {
    icon: Heart,
    title: 'Made with Heart',
    description:
      'Thoughtfully prepared food inspired by homemade Thai cooking.',
  },
  {
    icon: Home,
    title: 'A Warm Welcome',
    description:
      'A welcoming dining experience where everyone feels at home.',
  },
];

export function HospitalitySection() {
  return (
    <section
      id="hospitality"
      className="py-24 lg:py-32 bg-[#0a4147] border-y border-[#afa88c]/15"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-2xl mb-14"
        >
          <p className="text-sm tracking-wide text-[#afa88c] mb-3">
            Thai Hospitality
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#f8f6ef]">
            Why Dine With Us
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {HOSPITALITY_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.title}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-60px'}}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-[#063138] border border-[#afa88c]/20 p-8 sm:p-10 flex flex-col justify-between transition-colors duration-200 hover:border-[#afa88c]/50"
              >
                <div>
                  <div className="w-12 h-12 border border-[#afa88c]/35 flex items-center justify-center text-[#afa88c] mb-7">
                    <Icon className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#f8f6ef] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-base text-[#c5c2b2] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
