import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {BookOpen, UtensilsCrossed, X} from 'lucide-react';
import {
  MENU_CATEGORIES,
  MenuCategory,
  MenuItem,
  SAMPLE_MENU_ITEMS,
} from '../data/restaurantData';

function MenuCardGraphic({category, spiceNote}: {category: MenuCategory; spiceNote?: string}) {
  return (
    <div className="relative w-full aspect-[4/3] bg-[#063138] border-b border-[#afa88c]/15 flex flex-col items-center justify-center p-6 overflow-hidden">
      <svg
        aria-hidden="true"
        viewBox="0 0 120 80"
        fill="none"
        className="w-24 h-16 text-[#afa88c]/45 mb-3 transition-transform duration-500 group-hover:scale-105"
      >
        <path
          d="M60 12C48 26 42 38 60 56C78 38 72 26 60 12Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M60 22C42 28 32 38 24 54C40 54 50 48 60 36"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M60 22C78 28 88 38 96 54C80 54 70 48 60 36"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path d="M16 64H104" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" />
      </svg>
      <span className="font-serif text-lg text-[#f8f6ef]/85 tracking-wide">
        {category}
      </span>
      {spiceNote && (
        <span className="text-xs text-[#c5c2b2]/80 mt-1">{spiceNote}</span>
      )}
    </div>
  );
}

function MenuCard({item}: {item: MenuItem}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      layout
      initial={{opacity: 0, y: 18}}
      animate={{opacity: 1, y: 0}}
      exit={{opacity: 0, y: 12}}
      transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
      className="group bg-[#0a4147] border border-[#afa88c]/20 flex flex-col overflow-hidden transition-colors duration-200 hover:border-[#afa88c]/50"
    >
      {item.image && !imgError ? (
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#063138]">
          <img
            src={item.image}
            alt={item.imageAlt ?? item.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover ${item.imageFocus ?? 'object-center'} transition-transform duration-700 group-hover:scale-[1.04]`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#063138]/55 via-transparent to-transparent pointer-events-none" />
        </div>
      ) : (
        <MenuCardGraphic category={item.category} spiceNote={item.spiceNote} />
      )}

      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
        <div>
          {/* Unboxed quiet metadata line */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#c5c2b2] mb-2.5">
            <span>{item.category}</span>
            <span aria-hidden="true">·</span>
            <span>Editable Sample</span>
            {item.highlight && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#afa88c]">{item.highlight}</span>
              </>
            )}
          </div>

          <div className="flex items-baseline justify-between gap-4 mb-3">
            <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#f8f6ef] leading-snug">
              {item.name}
            </h3>
            <span className="font-serif text-lg sm:text-xl text-[#afa88c] tabular-nums whitespace-nowrap shrink-0">
              BDT {item.samplePriceBdt}
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#c5c2b2] leading-relaxed">
            {item.description}
          </p>
        </div>

        {item.spiceNote && (
          <div className="pt-4 border-t border-[#afa88c]/15 flex items-center justify-between text-xs text-[#c5c2b2]">
            <span>Flavor Profile</span>
            <span className="text-[#f8f6ef]/90">{item.spiceNote}</span>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [fullMenuOpen, setFullMenuOpen] = useState(false);

  const visibleItems =
    selectedCategory === 'All'
      ? SAMPLE_MENU_ITEMS
      : SAMPLE_MENU_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullMenuOpen(false);
      }
    };
    if (fullMenuOpen) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [fullMenuOpen]);

  return (
    <section
      id="menu"
      className="py-24 lg:py-32 bg-[#063138]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm tracking-wide text-[#afa88c] mb-3">
              Curated Thai Kitchen
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#f8f6ef] mb-4">
              Explore Our Menu
            </h2>
            <p className="text-base sm:text-lg text-[#c5c2b2] leading-relaxed">
              Discover comforting Thai favorites, vibrant flavors, and dishes
              made to bring people together.
            </p>
          </div>

          <p className="text-xs sm:text-sm text-[#c5c2b2]/85 max-w-sm lg:text-right leading-relaxed border-t lg:border-t-0 pt-4 lg:pt-0 border-[#afa88c]/15">
            Sample showcase: dish names, descriptions, and BDT prices shown
            below are editable sample placeholders awaiting the finalized menu.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-10 border-b border-[#afa88c]/20"
        >
          {(['All', ...MENU_CATEGORIES] as const).map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#afa88c] ${
                  isActive
                    ? 'bg-[#afa88c] text-[#063138]'
                    : 'text-[#c5c2b2] hover:text-[#f8f6ef] hover:bg-[#0a4147]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Menu Showcase Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View Full Menu CTA */}
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => setFullMenuOpen(true)}
            className="inline-flex items-center gap-3 px-8 py-4 text-sm sm:text-base font-medium bg-[#afa88c] text-[#063138] hover:bg-[#c5c2b2] transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f8f6ef]"
          >
            <BookOpen className="w-4 h-4" />
            <span>View Full Menu</span>
          </button>
        </div>
      </div>

      {/* Full Menu Editorial Sheet Modal */}
      <AnimatePresence>
        {fullMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Sukumvit Thai Restaurant Full Sample Menu"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            className="fixed inset-0 z-50 bg-[#042429]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setFullMenuOpen(false)}
          >
            <motion.div
              initial={{opacity: 0, y: 20, scale: 0.98}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, y: 14, scale: 0.98}}
              transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[88vh] overflow-y-auto bg-[#063138] border border-[#afa88c]/35 shadow-2xl"
            >
              <div className="sticky top-0 z-10 bg-[#063138]/95 backdrop-blur-md border-b border-[#afa88c]/20 px-6 sm:px-10 py-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <UtensilsCrossed className="w-5 h-5 text-[#afa88c]" />
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#f8f6ef]">
                      Sukumvit Full Menu
                    </h3>
                    <p className="text-xs text-[#c5c2b2]">
                      Editable sample menu · All prices shown in BDT (sample)
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFullMenuOpen(false)}
                  aria-label="Close full menu"
                  className="w-10 h-10 inline-flex items-center justify-center text-[#c5c2b2] hover:text-[#f8f6ef] border border-[#afa88c]/25 hover:border-[#afa88c] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-6 sm:px-10 py-8 space-y-10">
                {MENU_CATEGORIES.map((category) => {
                  const categoryItems = SAMPLE_MENU_ITEMS.filter(
                    (item) => item.category === category,
                  );
                  return (
                    <section key={category}>
                      <div className="flex items-center gap-4 mb-5">
                        <h4 className="font-serif text-2xl text-[#afa88c]">
                          {category}
                        </h4>
                        <span className="h-px flex-1 bg-[#afa88c]/20" aria-hidden="true" />
                      </div>

                      <div className="divide-y divide-[#afa88c]/15">
                        {categoryItems.map((item) => (
                          <div
                            key={item.id}
                            className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-8"
                          >
                            <div className="max-w-xl">
                              <div className="flex flex-wrap items-baseline gap-2.5">
                                <span className="font-serif text-lg text-[#f8f6ef]">
                                  {item.name}
                                </span>
                                {item.highlight && (
                                  <span className="text-xs text-[#afa88c]">
                                    · {item.highlight}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-[#c5c2b2] mt-1 leading-relaxed">
                                {item.description}
                              </p>
                            </div>

                            <span className="font-serif text-lg text-[#afa88c] tabular-nums whitespace-nowrap shrink-0">
                              BDT {item.samplePriceBdt}
                            </span>
                          </div>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
