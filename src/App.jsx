import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Trees,
} from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import CollectionFeature from './components/CollectionFeature';
import ProductQuickView from './components/ProductQuickView';
import BagDrawer from './components/BagDrawer';
import SearchOverlay from './components/SearchOverlay';
import TreeTrackerModal from './components/TreeTrackerModal';
import ConciergeWidget from './components/ConciergeWidget';
import DiscountTab from './components/DiscountTab';
import BrandMark from './components/BrandMark';
import {
  BEST_SELLERS,
  FEATURED_COLLECTIONS,
  MISSION_MEDIA,
  PROMISES,
  ROOTS_MEDIA,
} from './data/catalog';

const PROMISE_ICONS = {
  globe: Globe,
  shield: ShieldCheck,
  tree: Trees,
};

function MissionSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const mainY = useTransform(scrollYProgress, [0, 1], ['-4%', '5%']);
  const insetY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);

  return (
    <section
      id="our-story"
      ref={ref}
      aria-label="A New Era of Luxury Inspired by the Beauty of Nature"
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Asymmetric Editorial Imagery */}
          <div className="lg:col-span-6 relative">
            <div className="overflow-hidden rounded-[8px] aspect-[4/4.6] bg-[#f5f1e6] shadow-[0_32px_90px_-32px_rgba(22,41,36,0.24)]">
              <motion.img
                style={{ y: mainY, scale: 1.09 }}
                src={MISSION_MEDIA.main}
                alt="Master craftsmanship and nature-inspired lab-grown diamond design"
                loading="lazy"
                className="h-full w-full object-cover object-center will-change-transform"
              />
            </div>

            <motion.div
              style={{ y: insetY }}
              className="hidden sm:block absolute -bottom-10 -right-8 w-[38%] max-w-[230px] aspect-square overflow-hidden rounded-[6px] border-4 border-white shadow-[0_24px_60px_-20px_rgba(22,41,36,0.3)] will-change-transform"
            >
              <img
                src={MISSION_MEDIA.secondary}
                alt="Sustainable luxury philosophy"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>

          {/* Editorial Story Copy */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pl-6"
          >
            <p className="font-subheading text-[13px] font-medium uppercase tracking-[0.08em] text-[#304f48]">
              Our Mission
            </p>
            <h2
              className="mt-3 font-display font-normal leading-[1.08] text-[#162924]"
              style={{ fontSize: 'clamp(34px, 3.8vw, 56px)' }}
            >
              A New Era of Luxury Inspired by the Beauty of Nature
            </h2>
            <p className="mt-6 text-[0.95rem] font-light leading-[1.82] text-[#49514e]">
              Conceived between Dubai and Geneva by independent gemologists with a rare eye
              for botanical geometry, Maison SÉVA redefines modern fine jewelry. We unite
              generational goldsmithing with optically pure lab-grown diamonds to create
              heirlooms that transform effortlessly with the wearer.
            </p>
            <p className="mt-4 text-[0.95rem] font-light leading-[1.82] text-[#49514e]">
              Every silhouette honors the resilience of the natural world — from convertible
              clasp mechanisms engineered in 18K gold to transparent, conflict-free provenance
              certified from crystal growth to final polish.
            </p>

            {/* Minimal Proof Metrics */}
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#e3e0d8] pt-8">
              <div>
                <p className="font-[var(--font-heading)] text-[1.85rem] sm:text-[2.1rem] font-light text-[#162924] tabular-nums">
                  D–F
                </p>
                <p className="mt-1 text-[10.5px] uppercase tracking-[0.16em] text-[#6b716e]">
                  Color Grade
                </p>
              </div>
              <div>
                <p className="font-[var(--font-heading)] text-[1.85rem] sm:text-[2.1rem] font-light text-[#162924] tabular-nums">
                  18K
                </p>
                <p className="mt-1 text-[10.5px] uppercase tracking-[0.16em] text-[#6b716e]">
                  Recycled Gold
                </p>
              </div>
              <div>
                <p className="font-[var(--font-heading)] text-[1.85rem] sm:text-[2.1rem] font-light text-[#304f48] tabular-nums">
                  14.8k+
                </p>
                <p className="mt-1 text-[10.5px] uppercase tracking-[0.16em] text-[#6b716e]">
                  Trees Planted
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [quickViewState, setQuickViewState] = useState({
    product: null,
    metal: null,
  });
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [treeTrackerOpen, setTreeTrackerOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [toast, setToast] = useState(null);
  const [bag, setBag] = useState([]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const handleAddToBag = (product, metal, size) => {
    const activeMetal = metal || product.metals[0];
    const activeSize = size || product.sizes[0] || 'One Size';
    const key = `${product.id}-${activeMetal.id}-${activeSize}`;

    setBag((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          price: product.price,
          trees: product.trees || 5,
          image: product.images.primary,
          metalLabel: activeMetal.label,
          metalTint: activeMetal.tint,
          size: activeSize,
          qty: 1,
        },
      ];
    });
    setToast(`Added ${product.name} to your bag`);
    setBagOpen(true);
  };

  const handleUpdateQty = (key, qty) => {
    if (qty <= 0) {
      setBag((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setBag((prev) =>
      prev.map((item) => (item.key === key ? { ...item, qty } : item))
    );
  };

  const handleRemove = (key) => {
    setBag((prev) => prev.filter((item) => item.key !== key));
  };

  const handleShopCollection = () => {
    setSearchOpen(true);
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterDone(true);
    setNewsletterEmail('');
  };

  const bagCount = bag.reduce((sum, item) => sum + item.qty, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#162924]">
        <Header
          bagCount={bagCount}
          onOpenBag={() => setBagOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenTreeTracker={() => setTreeTrackerOpen(true)}
        />

        <main>
          {/* 1. Full-Bleed Atmospheric Hero */}
          <Hero onExploreAll={() => setSearchOpen(true)} />

          {/* 2. Best Sellers 4-Column Grid */}
          <section
            id="best-sellers"
            aria-label="Best Sellers"
            className="bg-white py-20 sm:py-28"
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                <div>
                  <p className="font-subheading text-[13px] font-medium uppercase tracking-[0.08em] text-[#304f48]">
                    Curated Selection
                  </p>
                  <h2
                    className="mt-1 font-display font-normal leading-none text-[#162924]"
                    style={{ fontSize: 'clamp(36px, 4vw, 60px)' }}
                  >
                    Best Sellers
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#162924] hover:text-[#304f48] border-b border-[#162924]/30 hover:border-[#304f48] pb-1 w-fit transition-colors"
                >
                  View All Jewelry
                  <ArrowRight size={13} strokeWidth={1.6} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
                {BEST_SELLERS.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    onQuickView={(prod, metal) =>
                      setQuickViewState({ product: prod, metal })
                    }
                    onAddToBag={handleAddToBag}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* 3. Promise Strip (#f7f3f2 warm blush-stone extracted token) */}
          <section
            aria-label="Maison promises"
            className="bg-[#f7f3f2] border-y border-[#ebe6e2] py-14 sm:py-16"
          >
            <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
                {PROMISES.map((item, idx) => {
                  const Icon = PROMISE_ICONS[item.icon];
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.6, delay: idx * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white border border-[#e3e0d8] text-[#304f48]">
                        <Icon size={19} strokeWidth={1.4} />
                      </span>
                      <div>
                        <h3 className="font-[var(--font-heading)] text-[1rem] font-normal text-[#162924]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[0.83rem] font-light leading-relaxed text-[#5e6562]">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 4. Collections Intro Heading */}
          <section
            id="collections"
            aria-label="Discover Our Collections"
            className="bg-white pt-24 pb-6 sm:pt-32 sm:pb-10"
          >
            <div className="mx-auto max-w-3xl px-5 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-subheading text-[13px] font-medium uppercase tracking-[0.08em] text-[#304f48]">
                  Four Botanical Chapters
                </p>
                <h2
                  className="mt-2 font-display font-normal leading-[1.04] text-[#162924]"
                  style={{ fontSize: 'clamp(40px, 4.8vw, 76px)' }}
                >
                  Discover Our Collections
                </h2>
                <p className="mt-4 text-[0.94rem] font-light leading-relaxed text-[#6b716e]">
                  Each chapter studies a living motif — translated into custom-faceted
                  lab-grown diamonds and convertible 18K gold settings.
                </p>
              </motion.div>
            </div>
          </section>

          {/* 5. Four Alternating Staggered Collection Features */}
          {FEATURED_COLLECTIONS.map((collection) => (
            <CollectionFeature
              key={collection.id}
              collection={collection}
              onQuickView={(product, metal) =>
                setQuickViewState({ product, metal })
              }
              onAddToBag={handleAddToBag}
              onShopCollection={handleShopCollection}
            />
          ))}

          {/* 6. Champagne Gold Full Collection CTA Band (#e8d3a8 extracted token) */}
          <section
            aria-label="Discover Our Full Collection"
            className="bg-[#e8d3a8] py-20 sm:py-24"
          >
            <div className="mx-auto max-w-3xl px-5 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75 }}
              >
                <p className="font-subheading text-[13px] font-medium uppercase tracking-[0.08em] text-[#162924]/75">
                  The Complete Atelier
                </p>
                <h2
                  className="mt-2 font-display font-normal leading-[1.06] text-[#162924]"
                  style={{ fontSize: 'clamp(34px, 4vw, 60px)' }}
                >
                  Discover Our Full Collection
                </h2>
                <p className="mt-4 text-[0.94rem] font-light leading-relaxed text-[#162924]/80">
                  Explore rings, convertible pendants, matched high-jewelry earrings, and
                  timeless solitaire bracelets crafted to order.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => setSearchOpen(true)}
                    className="seva-pill-btn seva-pill-btn--primary"
                  >
                    Browse All Creations
                    <ArrowUpRight size={14} strokeWidth={1.6} />
                  </button>
                </div>
              </motion.div>
            </div>
          </section>

          {/* 7. Mission & Craftsmanship Story */}
          <MissionSection />

          {/* 8. Plant Trees / Living Roots Card Band */}
          <section
            id="roots"
            aria-label="Plant Trees with Every Order"
            className="bg-[#f5f1e6] py-20 sm:py-28"
          >
            <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-[14px] bg-[#162924] grid grid-cols-1 lg:grid-cols-12 shadow-[0_32px_90px_-32px_rgba(22,41,36,0.45)]"
              >
                <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center text-white">
                  <p className="inline-flex items-center gap-2 font-subheading text-[13px] font-medium uppercase tracking-[0.08em] text-[#e8d3a8]">
                    <Trees size={14} /> Living Roots Initiative
                  </p>
                  <h2
                    className="mt-3 font-display font-normal leading-[1.05] text-white"
                    style={{ fontSize: 'clamp(34px, 3.8vw, 56px)' }}
                  >
                    Plant Trees with Every Order
                  </h2>
                  <p className="mt-5 text-[0.92rem] font-light leading-[1.8] text-white/80 max-w-md">
                    Every order plants trees in proportion to its value, verified through
                    satellite geotags that locate each sapling. As a SÉVA collector, you
                    receive digital certification and live grove coordinates in your account.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => setTreeTrackerOpen(true)}
                      className="seva-pill-btn seva-pill-btn--light"
                    >
                      Inspect Tree Ledger
                      <ArrowUpRight size={14} strokeWidth={1.6} />
                    </button>
                    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#e8d3a8]/90">
                      <MapPin size={13} /> UAE &amp; Swiss Alps Groves
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[440px]">
                  <img
                    src={ROOTS_MEDIA.main}
                    alt="Geotagged tree reforestation sanctuary"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#162924]/55 via-transparent to-transparent lg:block hidden" />

                  {/* Floating live certificate card preview */}
                  <div className="absolute bottom-5 right-5 sm:bottom-7 sm:right-7 max-w-[240px] rounded-[10px] bg-white/94 backdrop-blur-md p-4 shadow-xl border border-[#e3e0d8]">
                    <p className="text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#304f48]">
                      Verified Certificate
                    </p>
                    <p className="mt-1 font-[var(--font-heading)] text-[0.92rem] text-[#162924]">
                      Acacia Tortilis · #8841
                    </p>
                    <p className="mt-0.5 text-[0.72rem] text-[#6b716e] tabular-nums">
                      24.8321° N, 55.6619° E
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        {/* 9. Deep Evergreen Editorial Footer (#162924) */}
        <footer className="bg-[#162924] text-[#f5f1e6] pt-20 pb-10">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/12">
              {/* Brand + Newsletter */}
              <div className="lg:col-span-5 space-y-5">
                <BrandMark light size="lg" />
                <p className="max-w-sm text-[0.86rem] font-light leading-relaxed text-white/70">
                  Receive private invitations to new high-jewelry chapters, atelier
                  appointments, and reforestation milestones.
                </p>

                {newsletterDone ? (
                  <p className="text-[0.82rem] text-[#e8d3a8]">
                    Thank you for joining the Maison SÉVA journal.
                  </p>
                ) : (
                  <form
                    onSubmit={handleNewsletter}
                    className="flex max-w-sm items-center border-b border-white/30 focus-within:border-[#e8d3a8] pb-2 gap-2"
                  >
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="flex-1 bg-transparent text-[0.84rem] text-white placeholder:text-white/45 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to newsletter"
                      className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#e8d3a8] hover:text-white transition-colors"
                    >
                      Join
                    </button>
                  </form>
                )}
              </div>

              {/* Collections Column */}
              <div className="lg:col-span-2">
                <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#e8d3a8] mb-5">
                  Collections
                </h3>
                <ul className="space-y-3 text-[0.85rem] font-light text-white/75">
                  {FEATURED_COLLECTIONS.map((c) => (
                    <li key={c.id}>
                      <a
                        href={`#${c.id}`}
                        className="hover:text-white transition-colors"
                      >
                        {c.name}
                      </a>
                    </li>
                  ))}
                  <li>
                    <button
                      type="button"
                      onClick={() => setTreeTrackerOpen(true)}
                      className="hover:text-white transition-colors"
                    >
                      Living Roots
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setSearchOpen(true)}
                      className="hover:text-white transition-colors"
                    >
                      View All Jewelry
                    </button>
                  </li>
                </ul>
              </div>

              {/* About Column */}
              <div className="lg:col-span-2">
                <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#e8d3a8] mb-5">
                  About
                </h3>
                <ul className="space-y-3 text-[0.85rem] font-light text-white/75">
                  <li>
                    <a href="#our-story" className="hover:text-white transition-colors">
                      Our Story
                    </a>
                  </li>
                  <li>
                    <a href="#collections" className="hover:text-white transition-colors">
                      Signature Diamond Cuts
                    </a>
                  </li>
                  <li>
                    <a href="#best-sellers" className="hover:text-white transition-colors">
                      Best Sellers
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setTreeTrackerOpen(true)}
                      className="hover:text-white transition-colors"
                    >
                      Sustainability Report
                    </button>
                  </li>
                  <li>
                    <span className="text-white/55">Lifetime Warranty</span>
                  </li>
                </ul>
              </div>

              {/* Contact Column */}
              <div className="lg:col-span-3">
                <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#e8d3a8] mb-5">
                  Contact
                </h3>
                <ul className="space-y-3.5 text-[0.85rem] font-light text-white/75">
                  <li className="flex items-center gap-2.5">
                    <MessageSquare size={15} className="text-[#e8d3a8]" strokeWidth={1.5} />
                    <span>Concierge · +971 50 000 4210</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail size={15} className="text-[#e8d3a8]" strokeWidth={1.5} />
                    <span>maison@seva-atelier.example</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <MapPin size={15} className="text-[#e8d3a8]" strokeWidth={1.5} />
                    <span>Dubai Design District · Geneva</span>
                  </li>
                  <li className="pt-2">
                    <a
                      href="#top"
                      className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-white/80 hover:text-[#e8d3a8] transition-colors"
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                      @seva.atelier
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Legal Bar */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[0.76rem] font-light text-white/50">
              <p>© 2026 SÉVA Fine Jewelry. Concept showcase built for client presentation.</p>
              <div className="flex items-center gap-6">
                <span>Privacy Policy</span>
                <span>Terms</span>
                <span>Shipping Policy</span>
              </div>
            </div>
          </div>
        </footer>

        {/* Interactive Overlays & Modals */}
        <ProductQuickView
          product={quickViewState.product}
          initialMetal={quickViewState.metal}
          onClose={() => setQuickViewState({ product: null, metal: null })}
          onAddToBag={handleAddToBag}
        />

        <BagDrawer
          open={bagOpen}
          items={bag}
          onClose={() => setBagOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemove}
          onClear={() => setBag([])}
        />

        <SearchOverlay
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectProduct={(product, metal) =>
            setQuickViewState({ product, metal })
          }
        />

        <TreeTrackerModal
          open={treeTrackerOpen}
          onClose={() => setTreeTrackerOpen(false)}
        />

        <ConciergeWidget />
        <DiscountTab />

        {/* Subtle Luxury Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] rounded-full bg-[#162924] px-5 py-2.5 text-[0.78rem] font-light text-white shadow-xl border border-[#e8d3a8]/30 whitespace-nowrap"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
