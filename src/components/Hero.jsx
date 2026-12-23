import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HERO_MEDIA } from '../data/catalog';

export default function Hero({ onExploreAll }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Gentle scroll-linked parallax drift on hero background only
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.06]);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Born from the earth, refined by art"
      className="relative h-[100svh] min-h-[640px] max-h-[980px] w-full overflow-hidden bg-[#0a1612] flex items-end justify-center"
    >
      {/* Full-bleed Hero Campaign Image — zero dark wash over the jewelry */}
      <motion.div
        style={{ y: mediaY, scale: mediaScale }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.alt}
          fetchPriority="high"
          style={{
            filter: 'brightness(1.07) contrast(1.09) saturate(1.1)',
          }}
          className="h-full w-full object-cover object-[center_14%]"
        />
      </motion.div>

      {/* Tight bottom-only gradient behind headline/buttons so upper jewelry pops 100% vividly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-[#050e0b]/85 via-[#07120e]/32 to-transparent"
      />

      {/* Exact reference hero typography: pure #ffffff Aire Pro + Poppins */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-8 pb-11 sm:pb-14 text-center text-[#ffffff]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1
            className="font-display font-normal leading-none tracking-normal lg:whitespace-nowrap"
            style={{
              color: '#ffffff',
              fontSize: 'clamp(34px, 5vw, 60px)',
              WebkitFontSmoothing: 'auto',
            }}
          >
            Born from the earth, refined by art
          </h1>

          <p
            className="font-body font-normal mx-auto mt-[14px] mb-[26px] leading-[1.55] max-w-[720px]"
            style={{
              color: '#ffffff',
              fontSize: 'clamp(14px, 1.25vw, 19px)',
              WebkitFontSmoothing: 'auto',
            }}
          >
            Lab-grown diamonds, transformable designs, and sustainable luxury.
            <br className="hidden sm:inline" /> Each piece tells the story of transformation.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <a href="#collections" className="seva-pill-btn seva-pill-btn--hero">
              Explore Our Collections
            </a>
            <button
              type="button"
              onClick={onExploreAll}
              className="seva-pill-btn seva-pill-btn--hero"
            >
              View All Jewelry
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
