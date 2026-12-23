import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Trees,
  User,
  X,
} from 'lucide-react';
import BrandMark from './BrandMark';

const NAV_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Best Sellers', href: '#best-sellers' },
  { label: 'Volare', href: '#volare' },
  { label: 'Foliage', href: '#foliage' },
  { label: 'Kamellia', href: '#kamellia' },
  { label: 'Apiary', href: '#apiary' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Living Roots', href: '#roots' },
];

const REGIONS = [
  { id: 'IN', label: 'IN · INR · EN', note: 'India (INR)' },
  { id: 'AE', label: 'AE · AED · EN', note: 'UAE (AED)' },
  { id: 'US', label: 'US · USD · EN', note: 'United States (USD)' },
];

export default function Header({
  bagCount,
  wishlistCount = 0,
  onOpenBag,
  onOpenSearch,
  onOpenTreeTracker,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const [region, setRegion] = useState(REGIONS[0]);
  const regionRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (regionRef.current && !regionRef.current.contains(e.target)) {
        setRegionOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const solid = scrolled;

  return (
    <>
      {/* Subtle scroll progress hairline */}
      <div
        aria-hidden="true"
        className="seva-scroll-progress fixed top-0 left-0 right-0 z-[70] h-[2px] bg-[#e8d3a8] pointer-events-none"
      />

      <div className="fixed top-0 left-0 right-0 z-50">
        {/* Top Announcement Bar matching reference screenshot */}
        <div className="flex h-[34px] w-full items-center justify-center bg-[#2f5148] px-4 text-center">
          <p className="font-body text-[11px] sm:text-[12px] font-normal tracking-[0.03em] text-white truncate">
            Celebrating our launch: 20% off every piece until 1st January.
          </p>
        </div>

        {/* Main Header Bar */}
        <header
          className={`w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            solid
              ? 'h-[68px] bg-[#162924]/92 backdrop-blur-md border-b border-white/15 shadow-[0_8px_32px_rgba(22,41,36,0.22)]'
              : 'h-[78px] bg-transparent border-b border-white/30'
          }`}
        >
          <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-7 lg:px-10">
            {/* Left: Hamburger Menu + Search with label */}
            <div className="flex items-center gap-5 sm:gap-7 flex-1 min-w-0">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex items-center justify-center p-1 -ml-1 text-white hover:text-[#e8d3a8] transition-colors"
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
              >
                <Menu size={22} strokeWidth={1.35} />
              </button>

              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex items-center gap-2.5 text-white hover:text-[#e8d3a8] transition-colors"
                aria-label="Search jewelry"
              >
                <Search size={19} strokeWidth={1.5} />
                <span className="hidden sm:inline font-body text-[0.9rem] font-normal tracking-[0.02em]">
                  Search
                </span>
              </button>
            </div>

            {/* Center: Stacked Botanical Leaf + Editorial Serif Wordmark */}
            <a
              href="#top"
              className="shrink-0 transition-transform duration-300 hover:scale-[1.03]"
              aria-label="SÉVA Jewelry home"
            >
              <BrandMark light stacked />
            </a>

            {/* Right: Region Selector + Wishlist (0 badge) + Account + Bag */}
            <div className="flex items-center justify-end gap-3 sm:gap-4 flex-1 min-w-0">
              {/* Region / Currency Dropdown */}
              <div className="relative hidden md:block" ref={regionRef}>
                <button
                  type="button"
                  onClick={() => setRegionOpen((v) => !v)}
                  className="inline-flex items-center gap-1 text-[10.5px] font-medium tracking-[0.12em] text-white hover:text-[#e8d3a8] transition-colors whitespace-nowrap"
                  aria-expanded={regionOpen}
                  aria-label="Select region and currency"
                >
                  <span>{region.label}</span>
                  <ChevronDown
                    size={12}
                    strokeWidth={1.6}
                    className={`transition-transform duration-200 ${
                      regionOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {regionOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-0 top-8 w-44 overflow-hidden rounded-[8px] bg-white py-1.5 shadow-xl border border-[#e3e0d8]"
                    >
                      {REGIONS.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setRegion(item);
                            setRegionOpen(false);
                          }}
                          className={`flex w-full items-center justify-between px-4 py-2 text-left text-[11.5px] transition-colors ${
                            region.id === item.id
                              ? 'bg-[#f5f1e6] text-[#162924] font-medium'
                              : 'text-[#49514e] hover:bg-[#faf8f4]'
                          }`}
                        >
                          <span>{item.note}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Wishlist heart with coral-orange count badge */}
              <button
                type="button"
                onClick={onOpenSearch}
                className="relative inline-flex items-center justify-center p-1 text-white hover:text-[#e8d3a8] transition-colors"
                aria-label={`Wishlist, ${wishlistCount} items`}
              >
                <Heart size={19} strokeWidth={1.4} />
                <span className="absolute -top-0.5 -right-1 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-[#e84a2a] px-1 text-[9px] font-semibold leading-none text-white tabular-nums">
                  {wishlistCount}
                </span>
              </button>

              {/* Account / Tree Ledger */}
              <button
                type="button"
                onClick={onOpenTreeTracker}
                className="hidden sm:inline-flex items-center justify-center p-1 text-white hover:text-[#e8d3a8] transition-colors"
                aria-label="Account and Living Roots ledger"
              >
                <User size={19} strokeWidth={1.4} />
              </button>

              {/* Shopping Bag */}
              <button
                type="button"
                onClick={onOpenBag}
                className="relative inline-flex items-center justify-center p-1 text-white hover:text-[#e8d3a8] transition-colors"
                aria-label={`Shopping bag, ${bagCount} items`}
              >
                <ShoppingBag size={19} strokeWidth={1.4} />
                {bagCount > 0 && (
                  <span className="absolute -top-0.5 -right-1 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-[#e8d3a8] px-1 text-[9px] font-semibold leading-none text-[#162924] tabular-nums">
                    {bagCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Left Slide-Out Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Main navigation"
            className="fixed inset-0 z-[95] flex"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-[#162924]/55 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-[360px] flex-col bg-[#162924] text-white shadow-2xl border-r border-white/10"
            >
              <div className="flex items-center justify-between px-7 py-6 border-b border-white/12">
                <BrandMark light size="sm" />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
                >
                  <X size={16} strokeWidth={1.5} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-7 py-7 space-y-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    className="block py-3 font-[var(--font-display)] text-[1.55rem] font-light text-white/90 hover:text-[#e8d3a8] border-b border-white/8 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="px-7 py-6 border-t border-white/12 space-y-4">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenTreeTracker();
                  }}
                  className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#e8d3a8] hover:text-white transition-colors"
                >
                  <Trees size={15} />
                  Living Roots Tree Ledger
                </button>
                <p className="text-[11px] text-white/55 font-light">
                  Region: {region.label}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
