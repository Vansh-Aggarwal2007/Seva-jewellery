import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import ProductCard from './ProductCard';

export default function CollectionFeature({
  collection,
  onQuickView,
  onAddToBag,
  onShopCollection,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Subtle staggered parallax opposing drift for the two visual planes
  const heroImgY = useTransform(scrollYProgress, [0, 1], ['-4%', '5%']);
  const accentImgY = useTransform(scrollYProgress, [0, 1], ['8%', '-10%']);

  const textLeft = collection.layout === 'text-left';
  const currentProduct = collection.products[activeIndex];

  const handlePrev = () =>
    setActiveIndex(
      (i) => (i - 1 + collection.products.length) % collection.products.length
    );
  const handleNext = () =>
    setActiveIndex((i) => (i + 1) % collection.products.length);

  return (
    <section
      id={collection.id}
      ref={sectionRef}
      aria-label={collection.name}
      className={`relative overflow-hidden py-20 sm:py-28 lg:py-32 ${collection.bgClass}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
            textLeft ? '' : 'lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1'
          }`}
        >
          {/* Editorial Copy + Interactive Featured Piece Carousel */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <p className="font-subheading text-[13px] font-medium uppercase tracking-[0.08em] text-[#304f48]">
              {collection.eyebrow}
            </p>

            <h2
              className="mt-2 font-display font-normal leading-[1.02] text-[#162924]"
              style={{ fontSize: 'clamp(42px, 4.6vw, 72px)' }}
            >
              {collection.name}
            </h2>

            <p className="mt-2 font-body text-[1rem] font-light text-[#304f48]/90">
              {collection.subtitle}
            </p>

            <p className="mt-5 font-body text-[0.94rem] font-light leading-[1.7] text-[#49514e] max-w-md">
              {collection.description}
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onShopCollection(collection)}
                className="seva-pill-btn seva-pill-btn--outline"
              >
                {collection.ctaLabel}
                <ArrowUpRight size={14} strokeWidth={1.6} />
              </button>
            </div>

            {/* Interactive Carousel Piece Spotlight */}
            <div className="mt-10 pt-8 border-t border-[#e3e0d8]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#6b716e]">
                  Featured Creation · {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(collection.products.length).padStart(2, '0')}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous piece"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d0cdc4] text-[#162924] transition-colors hover:bg-[#162924] hover:text-white hover:border-[#162924]"
                  >
                    <ArrowLeft size={14} strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next piece"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d0cdc4] text-[#162924] transition-colors hover:bg-[#162924] hover:text-white hover:border-[#162924]"
                  >
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              <div className="max-w-[300px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentProduct.id}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ProductCard
                      product={currentProduct}
                      onQuickView={onQuickView}
                      onAddToBag={onAddToBag}
                      compact
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Staggered Parallax Editorial Media Composition */}
          <div className="lg:col-span-7 relative">
            <div className="relative overflow-hidden rounded-[8px] aspect-[4/4.6] sm:aspect-[4/4.4] bg-[#ece8df] shadow-[0_30px_80px_-30px_rgba(22,41,36,0.22)]">
              <motion.img
                style={{ y: heroImgY, scale: 1.09 }}
                src={collection.heroImage}
                alt={`${collection.name} luxury jewelry collection campaign`}
                loading="lazy"
                className="h-full w-full object-cover object-center will-change-transform"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#162924]/25 via-transparent to-transparent"
              />
            </div>

            {/* Floating secondary botanical inset with counter-parallax */}
            {collection.accentImage && (
              <motion.div
                style={{ y: accentImgY }}
                className={`hidden sm:block absolute -bottom-10 w-[34%] max-w-[215px] aspect-square overflow-hidden rounded-[6px] border-4 border-white shadow-[0_24px_60px_-18px_rgba(22,41,36,0.3)] bg-[#f7f3f2] will-change-transform ${
                  textLeft ? '-left-8 lg:-left-12' : '-right-8 lg:-right-12'
                }`}
              >
                <img
                  src={collection.accentImage}
                  alt={`${collection.name} botanical inspiration`}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
