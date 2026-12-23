import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Check, Send, X } from 'lucide-react';

export default function ConciergeWidget() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [note, setNote] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    setSubmitted(true);
    setNote('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-[70] flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[320px] sm:w-[345px] overflow-hidden rounded-[12px] bg-white shadow-[0_24px_70px_rgba(22,41,36,0.28)] border border-[#e3e0d8]"
          >
            <div className="flex items-center justify-between bg-[#4d7e70] px-5 py-4 text-white">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/80">
                  Private Salon
                </p>
                <p className="font-[var(--font-heading)] text-[1rem] font-normal">
                  SÉVA Concierge
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close concierge"
                className="rounded-full p-1 text-white/85 hover:bg-white/15"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="rounded-[10px] bg-[#eceff0] p-3.5 text-[0.82rem] font-light leading-relaxed text-[#162924]">
                Welcome to Maison SÉVA. Arrange a private virtual viewing, discuss custom
                diamond cuts, or request ring sizing assistance.
              </div>

              {submitted ? (
                <div className="flex items-center gap-2.5 rounded-[10px] bg-[#f5f1e6] p-3.5 text-[0.8rem] text-[#304f48]">
                  <Check size={16} className="shrink-0" />
                  <span>
                    Thank you — a dedicated gemologist will reply momentarily (demo preview).
                  </span>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Book virtual viewing',
                      'Ring sizing guide',
                      'Bespoke diamond cut',
                    ].map((quick) => (
                      <button
                        key={quick}
                        type="button"
                        onClick={() => setNote(quick)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#e3e0d8] bg-[#faf8f4] px-3 py-1.5 text-[11px] text-[#162924] hover:border-[#4d7e70] transition-colors"
                      >
                        {quick === 'Book virtual viewing' && <Calendar size={11} />}
                        {quick}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleSend} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Write a message..."
                      className="flex-1 rounded-full border border-[#e3e0d8] bg-[#faf8f4] px-4 py-2 text-[0.82rem] text-[#162924] placeholder:text-[#8d9390] focus:border-[#304f48] focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Send message"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#162924] text-white hover:bg-[#304f48] transition-colors"
                    >
                      <Send size={14} />
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Circular leaf chat launcher matching screenshot */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close concierge chat' : 'Open SÉVA concierge'}
        className="relative flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#142520]/88 backdrop-blur-sm border border-white/25 text-white shadow-[0_14px_38px_rgba(8,21,17,0.45)] transition-all duration-300 hover:bg-[#2f5148] hover:scale-105"
      >
        {open ? (
          <X size={20} strokeWidth={1.5} />
        ) : (
          <>
            <svg
              width="25"
              height="25"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14 3.5C7.92 3.5 3 8.05 3 13.66C3 16.05 3.9 18.25 5.4 19.99L4.2 24.5L9.15 22.84C10.64 23.47 12.28 23.82 14 23.82C20.08 23.82 25 19.27 25 13.66C25 8.05 20.08 3.5 14 3.5Z"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M10.2 17.6C10.4 13.4 13.2 10.2 18.4 9.6C17.8 14.3 14.8 17.2 10.2 17.6Z"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <path
                d="M10.2 17.6L16.2 11.7"
                stroke="currentColor"
                strokeWidth="0.95"
                strokeLinecap="round"
              />
            </svg>
            <span
              aria-hidden="true"
              className="absolute top-0.5 right-0.5 h-2.5 w-2.5 rounded-full bg-[#e84a2a] ring-2 ring-[#142520]"
            />
          </>
        )}
      </button>
    </div>
  );
}
