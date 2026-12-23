import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Sparkles, X } from 'lucide-react';

export default function DiscountTab() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [claimed, setClaimed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setClaimed(true);
    setEmail('');
  };

  return (
    <>
      {/* Vertical right-edge 10% OFF pill tab matching screenshot */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Claim 10% off your first order"
        className="fixed right-0 top-[53%] -translate-y-1/2 z-40 flex h-[150px] w-[42px] sm:w-[46px] items-center justify-center rounded-l-[18px] bg-[#f5f1e6] text-[#162924] shadow-[0_10px_30px_rgba(0,0,0,0.22)] border border-r-0 border-[#e3e0d8] transition-all duration-300 hover:bg-white hover:w-[50px]"
      >
        <span
          className="text-[12px] sm:text-[13px] font-semibold tracking-[0.08em] uppercase select-none"
          style={{ writingMode: 'vertical-rl' }}
        >
          10% OFF
        </span>
      </button>

      {/* Clean editorial offer modal */}
      <AnimatePresence>
        {open && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Unlock 10% off"
            className="fixed inset-0 z-[95] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-[#162924]/55 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-[420px] rounded-[12px] bg-[#f5f1e6] p-8 text-center shadow-2xl border border-[#e3e0d8]"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close offer"
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#d0cdc4] text-[#162924] hover:bg-white"
              >
                <X size={15} />
              </button>

              <p className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#304f48]">
                <Sparkles size={12} /> Welcome Gift
              </p>
              <h2 className="mt-3 font-[var(--font-display)] text-[2.4rem] font-normal leading-tight text-[#162924]">
                Enjoy 10% Off
              </h2>
              <p className="mt-2.5 text-[0.86rem] font-light leading-relaxed text-[#49514e]">
                Join the Maison SÉVA journal for an invitation to your first order,
                plus private previews of limited high-jewelry releases.
              </p>

              {claimed ? (
                <div className="mt-6 rounded-[8px] bg-white p-4 border border-[#e3e0d8]">
                  <p className="inline-flex items-center gap-1.5 text-[0.84rem] font-medium text-[#304f48]">
                    <Check size={16} /> Code Unlocked: SEVA10
                  </p>
                  <p className="mt-1 text-[0.76rem] text-[#6b716e]">
                    Demo preview — ready to apply at checkout.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full rounded-full border border-[#d0cdc4] bg-white px-5 py-3 text-center text-[0.85rem] text-[#162924] placeholder:text-[#8d9390] focus:border-[#304f48] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="seva-pill-btn seva-pill-btn--primary w-full py-3.5"
                  >
                    Reveal 10% Code
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
