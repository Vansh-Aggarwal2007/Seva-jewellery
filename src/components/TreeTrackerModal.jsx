import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Leaf, MapPin, Trees, X } from 'lucide-react';
import { ROOTS_MEDIA, SAMPLE_TREES } from '../data/catalog';

export default function TreeTrackerModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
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

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="SÉVA Living Roots Tree Ledger"
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#162924]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[760px] max-h-[90svh] overflow-y-auto rounded-[12px] bg-[#f5f1e6] shadow-2xl border border-[#e3e0d8]"
          >
            <div className="relative h-48 w-full overflow-hidden">
              <img
                src={ROOTS_MEDIA.main}
                alt="SÉVA reforestation reserve"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#162924]/85 via-[#162924]/35 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close tree tracker"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#162924] hover:bg-white"
              >
                <X size={16} />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#e8d3a8] inline-flex items-center gap-1.5">
                  <Trees size={13} /> SÉVA Living Roots
                </p>
                <h2 className="mt-1 font-[var(--font-heading)] text-2xl sm:text-3xl font-light">
                  Private Forest Ledger
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="rounded-[8px] bg-white p-4 border border-[#e3e0d8]">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#6b716e]">
                    Total Planted
                  </p>
                  <p className="mt-1 font-[var(--font-heading)] text-2xl text-[#162924] tabular-nums">
                    14,820
                  </p>
                </div>
                <div className="rounded-[8px] bg-white p-4 border border-[#e3e0d8]">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#6b716e]">
                    Active Groves
                  </p>
                  <p className="mt-1 font-[var(--font-heading)] text-2xl text-[#162924] tabular-nums">
                    06
                  </p>
                </div>
                <div className="rounded-[8px] bg-white p-4 border border-[#e3e0d8]">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#6b716e]">
                    CO₂ Offset / yr
                  </p>
                  <p className="mt-1 font-[var(--font-heading)] text-2xl text-[#304f48] tabular-nums">
                    328 t
                  </p>
                </div>
              </div>

              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#6b716e] mb-3">
                Sample Geotagged Certificates
              </p>

              <div className="space-y-3">
                {SAMPLE_TREES.map((tree) => (
                  <div
                    key={tree.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[8px] bg-white p-4 border border-[#e3e0d8]"
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#304f48]/10 text-[#304f48]">
                        <Leaf size={16} />
                      </span>
                      <div>
                        <p className="font-[var(--font-heading)] text-[0.95rem] text-[#162924]">
                          {tree.species}{' '}
                          <span className="text-[0.76rem] text-[#6b716e] font-normal">
                            · {tree.id}
                          </span>
                        </p>
                        <p className="mt-0.5 text-[0.78rem] text-[#6b716e] inline-flex items-center gap-1">
                          <MapPin size={12} className="text-[#304f48]" />
                          {tree.grove} · {tree.coords}
                        </p>
                      </div>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end gap-2 sm:gap-0.5 text-[0.76rem] tabular-nums">
                      <span className="font-medium text-[#304f48]">{tree.co2}</span>
                      <span className="text-[#6b716e]">Planted {tree.planted}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
