import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { ALL_PRODUCTS, FEATURED_COLLECTIONS } from '../data/catalog';

function formatPrice(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function SearchOverlay({ open, onClose, onSelectProduct }) {
  const [query, setQuery] = useState('');
  const [collectionFilter, setCollectionFilter] = useState('All');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    const onKey = (e) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_PRODUCTS.filter((item) => {
      const matchesCollection =
        collectionFilter === 'All' || item.collection === collectionFilter;
      if (!matchesCollection) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.collection.toLowerCase().includes(q) ||
        item.specs.toLowerCase().includes(q)
      );
    });
  }, [query, collectionFilter]);

  const filters = ['All', ...FEATURED_COLLECTIONS.map((c) => c.name), 'Lumière'];

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search jewelry catalog"
          className="fixed inset-0 z-[95] flex flex-col"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#162924]/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[86svh] overflow-y-auto bg-white border-b border-[#e3e0d8] shadow-2xl"
          >
            <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-8">
              <div className="flex items-center gap-4 border-b border-[#162924]/25 pb-4">
                <Search size={20} strokeWidth={1.5} className="text-[#304f48]" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search rings, earrings, radiant cut, Volare..."
                  className="flex-1 bg-transparent font-[var(--font-heading)] text-lg sm:text-2xl font-light text-[#162924] placeholder:text-[#8d9390] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e3e0d8] text-[#162924] hover:bg-[#f5f1e6]"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Filter Pills */}
              <div className="mt-5 flex flex-wrap gap-2">
                {filters.map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setCollectionFilter(name)}
                    className={`rounded-full px-4 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] transition-colors ${
                      collectionFilter === name
                        ? 'bg-[#162924] text-white'
                        : 'bg-[#f5f1e6] text-[#162924]/80 hover:bg-[#e8d3a8]/60'
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>

              {/* Results Grid */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {results.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectProduct(item, item.metals[0]);
                      onClose();
                    }}
                    className="group flex flex-col text-left"
                  >
                    <div className="aspect-[4/4] w-full overflow-hidden rounded-[6px] bg-[#f7f3f2] border border-[#ece8df]">
                      <img
                        src={item.images.primary}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-3 flex items-start justify-between gap-2">
                      <span className="font-[var(--font-heading)] text-[0.88rem] text-[#162924] group-hover:text-[#304f48] leading-snug">
                        {item.name}
                      </span>
                      <ArrowUpRight size={14} className="shrink-0 text-[#6b716e] mt-0.5" />
                    </div>
                    <span className="mt-1 text-[0.8rem] text-[#6b716e] tabular-nums">
                      {formatPrice(item.price)}
                    </span>
                  </button>
                ))}
              </div>

              {results.length === 0 && (
                <p className="py-10 text-center text-[0.92rem] text-[#6b716e]">
                  No creations match &ldquo;{query}&rdquo;. Try searching for Kamellia,
                  Volare, or earrings.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
