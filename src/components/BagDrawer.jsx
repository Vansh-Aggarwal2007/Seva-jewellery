import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Minus, Plus, ShieldCheck, Trash2, Trees, X } from 'lucide-react';

function formatPrice(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) {
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    if (!open) {
      setTimeout(() => setCheckedOut(false), 300);
      return;
    }
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalTrees = items.reduce((sum, item) => sum + (item.trees || 5) * item.qty, 0);

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => onClear(), 400);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
          className="fixed inset-0 z-[95] flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#162924]/50 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-[430px] flex-col bg-white shadow-2xl border-l border-[#e3e0d8]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#e3e0d8] px-6 py-5">
              <div>
                <h2 className="font-[var(--font-heading)] text-lg font-normal text-[#162924]">
                  Your Bag
                </h2>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#6b716e]">
                  {items.reduce((s, i) => s + i.qty, 0)} curated{' '}
                  {items.reduce((s, i) => s + i.qty, 0) === 1 ? 'creation' : 'creations'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e3e0d8] text-[#162924] hover:bg-[#f5f1e6] transition-colors"
              >
                <X size={16} strokeWidth={1.6} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {checkedOut ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <CheckCircle2 size={46} strokeWidth={1.25} className="text-[#304f48] mb-4" />
                  <h3 className="font-[var(--font-heading)] text-2xl font-light text-[#162924]">
                    Reservation Received
                  </h3>
                  <p className="mt-3 max-w-xs text-[0.86rem] font-light leading-relaxed text-[#6b716e]">
                    This is a live client showcase demo — no charge was processed. Your
                    private SÉVA concierge would finalize insured dispatch and tree
                    certification next.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="seva-pill-btn seva-pill-btn--primary mt-7"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <p className="font-[var(--font-heading)] text-xl font-light text-[#162924]">
                    Your bag is currently empty
                  </p>
                  <p className="mt-2 max-w-[260px] text-[0.84rem] font-light text-[#6b716e]">
                    Discover our convertible lab-grown diamond creations crafted in 18K gold.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="seva-pill-btn seva-pill-btn--outline mt-6"
                  >
                    Explore Collections
                  </button>
                </div>
              ) : (
                <ul className="space-y-5">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      className="flex gap-4 pb-5 border-b border-[#f0ede6]"
                    >
                      <div className="h-24 w-20 shrink-0 overflow-hidden rounded-[6px] bg-[#f7f3f2] border border-[#e3e0d8]">
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{ filter: item.metalTint || 'none' }}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-[var(--font-heading)] text-[0.9rem] font-normal text-[#162924] leading-snug">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemove(item.key)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#8d9390] hover:text-[#162924] transition-colors p-0.5"
                            >
                              <Trash2 size={14} strokeWidth={1.5} />
                            </button>
                          </div>
                          <p className="mt-1 text-[0.74rem] text-[#6b716e]">
                            {item.metalLabel} · Size {item.size}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[#e3e0d8] px-2 py-0.5 gap-2.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, item.qty - 1)}
                              aria-label="Decrease quantity"
                              className="text-[#162924] hover:text-[#304f48] p-1"
                            >
                              <Minus size={11} />
                            </button>
                            <span className="text-[0.8rem] tabular-nums w-4 text-center">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, item.qty + 1)}
                              aria-label="Increase quantity"
                              className="text-[#162924] hover:text-[#304f48] p-1"
                            >
                              <Plus size={11} />
                            </button>
                          </div>

                          <span className="text-[0.9rem] font-medium text-[#162924] tabular-nums">
                            {formatPrice(item.price * item.qty)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Summary */}
            {!checkedOut && items.length > 0 && (
              <div className="border-t border-[#e3e0d8] bg-[#faf8f4] px-6 py-5 space-y-4">
                <div className="flex items-center gap-2.5 rounded-[8px] bg-[#f5f1e6] px-3.5 py-2.5 text-[0.76rem] text-[#304f48]">
                  <Trees size={15} strokeWidth={1.6} className="shrink-0" />
                  <span>
                    <strong className="font-medium">{totalTrees} geotagged trees</strong>{' '}
                    will be planted in your name
                  </span>
                </div>

                <div className="space-y-1.5 text-[0.85rem]">
                  <div className="flex justify-between text-[#6b716e]">
                    <span>Insured global delivery &amp; duties</span>
                    <span className="text-[#304f48] font-medium">Complimentary</span>
                  </div>
                  <div className="flex justify-between text-[1.02rem] font-medium text-[#162924] pt-2 border-t border-[#e3e0d8] tabular-nums">
                    <span>Total</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="seva-pill-btn seva-pill-btn--primary w-full py-3.5"
                >
                  Complete Private Order
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#6b716e]">
                  <ShieldCheck size={12} className="text-[#304f48]" /> Insured door-to-door ·
                  Demo mode
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
