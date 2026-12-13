import {useCallback, useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {GALLERY_ITEMS} from '../data/restaurantData';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setActiveIndex(null), []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex, handleClose, handleNext, handlePrev]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-[#063138]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-sm tracking-wide text-[#afa88c] mb-3">
              Visual Journal
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#f8f6ef]">
              A Glimpse of Sukumvit
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#c5c2b2] max-w-md leading-relaxed">
            Select any photograph to view closer details of our Thai dishes,
            fresh ingredients, and welcoming dining atmosphere.
          </p>
        </motion.div>

        {/* Asymmetric Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{
                duration: 0.55,
                delay: Math.min(idx * 0.06, 0.3),
                ease: [0.16, 1, 0.3, 1],
              }}
              aria-label={`Open gallery image: ${item.caption}`}
              className={`${item.spanClass} ${item.aspectClass} md:aspect-auto md:min-h-[300px] lg:min-h-[340px] group relative overflow-hidden bg-[#0a4147] border border-[#afa88c]/20 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#afa88c]`}
            >
              <img
                src={item.src}
                alt={item.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#063138]/90 via-[#063138]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#afa88c] mb-1">{item.category}</p>
                  <p className="font-serif text-base sm:text-lg text-[#f8f6ef] leading-snug">
                    {item.caption}
                  </p>
                </div>
                <span className="w-9 h-9 border border-[#afa88c]/40 bg-[#063138]/60 text-[#f8f6ef] inline-flex items-center justify-center shrink-0 opacity-80 group-hover:opacity-100 group-hover:border-[#afa88c] transition-all">
                  <Expand className="w-4 h-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Accessible Image Lightbox */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-[#042429]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Lightbox Top Bar */}
            <div
              className="flex items-center justify-between text-sm text-[#c5c2b2]"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="tabular-nums text-[#afa88c]">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(GALLERY_ITEMS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close lightbox"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#afa88c]/30 text-[#f8f6ef] hover:border-[#afa88c] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Image & Controls */}
            <div
              className="relative flex-1 flex items-center justify-center my-4 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 border border-[#afa88c]/30 bg-[#063138]/80 text-[#f8f6ef] hover:border-[#afa88c] hover:text-[#afa88c] transition-colors mr-4 shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.div
                key={activeItem.id}
                initial={{opacity: 0, scale: 0.97}}
                animate={{opacity: 1, scale: 1}}
                exit={{opacity: 0, scale: 0.97}}
                transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
                className="max-h-[72vh] max-w-5xl w-full flex flex-col items-center"
              >
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[65vh] w-auto max-w-full object-contain border border-[#afa88c]/25"
                />
              </motion.div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 border border-[#afa88c]/30 bg-[#063138]/80 text-[#f8f6ef] hover:border-[#afa88c] hover:text-[#afa88c] transition-colors ml-4 shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Caption & Mobile Controls */}
            <div
              className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-5xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center sm:text-left">
                <p className="text-xs text-[#afa88c] mb-1">{activeItem.category}</p>
                <p className="font-serif text-lg sm:text-xl text-[#f8f6ef]">
                  {activeItem.caption}
                </p>
              </div>
              <div className="flex sm:hidden items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="w-11 h-11 inline-flex items-center justify-center border border-[#afa88c]/30 text-[#f8f6ef]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="w-11 h-11 inline-flex items-center justify-center border border-[#afa88c]/30 text-[#f8f6ef]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
