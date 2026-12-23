import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Move, ShieldCheck, Sparkles, Trees, X } from 'lucide-react';

function formatPrice(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

function QuickViewContent({ product, initialMetal, onClose, onAddToBag }) {
  const [selectedMetal, setSelectedMetal] = useState(
    initialMetal || product.metals[0]
  );
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'One Size');
  const [activeView, setActiveView] = useState('primary');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [lightPos, setLightPos] = useState({ x: 50, y: 40 });
  const [dragging, setDragging] = useState(false);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setLightPos({ x: px, y: py });
    if (dragging || e.pointerType === 'mouse') {
      const rx = ((py - 50) / 50) * -9;
      const ry = ((px - 50) / 50) * 11;
      setTilt({ x: rx, y: ry });
    }
  };

  const handlePointerLeave = () => {
    setDragging(false);
    setTilt({ x: 0, y: 0 });
    setLightPos({ x: 50, y: 40 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 18, scale: 0.98 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 grid w-full max-w-[1040px] max-h-[90svh] overflow-y-auto grid-cols-1 lg:grid-cols-12 rounded-[10px] bg-white shadow-[0_40px_120px_rgba(22,41,36,0.35)] border border-[#e3e0d8]"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close product viewer"
        className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#162924] border border-[#e3e0d8] transition-colors hover:bg-[#162924] hover:text-white"
      >
        <X size={16} strokeWidth={1.6} />
      </button>

      {/* Left: Interactive 3D-Tilt Specular Studio Viewer */}
      <div className="lg:col-span-7 bg-[#f5f1e6] p-6 sm:p-8 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.2em] text-[#304f48]">
          <span className="inline-flex items-center gap-1.5">
            <Move size={12} /> Interactive Light Studio
          </span>
          <span>{product.collection}</span>
        </div>

        <div
          onPointerDown={() => setDragging(true)}
          onPointerUp={() => setDragging(false)}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{ perspective: '950px' }}
          className="relative my-5 aspect-[4/4.2] w-full overflow-hidden rounded-[8px] bg-[#faf8f4] border border-[#e3e0d8] cursor-grab active:cursor-grabbing select-none"
        >
          <motion.div
            animate={{ rotateX: tilt.x, rotateY: tilt.y }}
            transition={{ type: 'spring', stiffness: 210, damping: 24 }}
            className="relative h-full w-full will-change-transform"
          >
            <img
              src={
                activeView === 'primary'
                  ? product.images.primary
                  : product.images.hover || product.images.primary
              }
              alt={product.name}
              draggable={false}
              style={{ filter: selectedMetal?.tint || 'none' }}
              className="h-full w-full object-cover object-center transition-[filter] duration-500"
            />

            {/* Dynamic diamond specular highlight following cursor */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-soft-light transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle at ${lightPos.x}% ${lightPos.y}%, rgba(255,255,255,0.85) 0%, rgba(238,202,153,0.22) 22%, transparent 55%)`,
              }}
            />
          </motion.div>

          <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-[#162924]/75 backdrop-blur-sm px-3 py-1 text-[9.5px] uppercase tracking-[0.16em] text-white/95">
            Move cursor to rotate light
          </span>
        </div>

        {/* View angle switcher */}
        <div className="flex items-center gap-2">
          {['primary', 'hover'].map((view, idx) => (
            <button
              key={view}
              type="button"
              onClick={() => setActiveView(view)}
              className={`rounded-full px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] transition-colors ${
                activeView === view
                  ? 'bg-[#162924] text-white'
                  : 'bg-white/80 text-[#162924]/75 border border-[#d0cdc4] hover:bg-white'
              }`}
            >
              Angle 0{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Right: Details & Purchase Controls */}
      <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {product.badge && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#f5f1e6] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#304f48]">
                {product.convertible && <Sparkles size={10} />}
                {product.badge}
              </span>
            )}
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#6b716e]">
              {product.origin}
            </span>
          </div>

          <h2 className="font-[var(--font-heading)] text-[1.65rem] font-light leading-tight text-[#162924]">
            {product.name}
          </h2>

          <p className="mt-1.5 text-[0.8rem] text-[#6b716e]">{product.specs}</p>

          <div className="mt-4 flex items-baseline gap-2.5 tabular-nums">
            <span className="text-[1.45rem] font-normal text-[#162924]">
              {formatPrice(product.price)}
            </span>
            {product.compareAt && (
              <span className="text-[0.95rem] text-[#8d9390] line-through font-light">
                {formatPrice(product.compareAt)}
              </span>
            )}
            <span className="text-[10px] uppercase tracking-[0.12em] text-[#304f48]">
              Duties included
            </span>
          </div>

          <p className="mt-5 text-[0.88rem] font-light leading-relaxed text-[#49514e]">
            {product.description}
          </p>

          {/* Metal Finish Selector */}
          <div className="mt-6">
            <p className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#6b716e]">
              Metal Finish ·{' '}
              <span className="text-[#162924]">{selectedMetal?.label}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
              {product.metals.map((metal) => {
                const active = selectedMetal?.id === metal.id;
                return (
                  <button
                    key={metal.id}
                    type="button"
                    onClick={() => setSelectedMetal(metal)}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] transition-all ${
                      active
                        ? 'border-[#162924] bg-[#f5f1e6] text-[#162924] font-medium'
                        : 'border-[#e3e0d8] text-[#6b716e] hover:border-[#304f48]/50'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/10"
                      style={{ backgroundColor: metal.hex }}
                    />
                    <span>{metal.label.replace('18K ', '')}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mt-6">
            <p className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#6b716e]">
              Size
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-full border px-4 py-1.5 text-[11.5px] transition-colors ${
                    selectedSize === size
                      ? 'border-[#162924] bg-[#162924] text-white'
                      : 'border-[#e3e0d8] text-[#162924] hover:border-[#162924]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Sustainability note */}
          <div className="mt-6 rounded-[8px] bg-[#f7f3f2] p-3.5 flex items-start gap-3">
            <Trees size={17} className="text-[#304f48] shrink-0 mt-0.5" strokeWidth={1.5} />
            <p className="text-[0.76rem] font-light leading-relaxed text-[#49514e]">
              Includes{' '}
              <strong className="font-medium text-[#162924]">
                {product.trees} geotagged trees
              </strong>{' '}
              planted in your name with certificate and live tracking inside your SÉVA
              ledger.
            </p>
          </div>
        </div>

        <div className="mt-7 space-y-3">
          <button
            type="button"
            onClick={() => {
              onAddToBag(product, selectedMetal, selectedSize);
              onClose();
            }}
            className="seva-pill-btn seva-pill-btn--primary w-full py-3.5"
          >
            Add to Bag · {formatPrice(product.price)}
          </button>
          <div className="flex items-center justify-center gap-4 text-[10.5px] text-[#6b716e]">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck size={13} className="text-[#304f48]" /> Lifetime Warranty
            </span>
            <span className="inline-flex items-center gap-1">
              <Check size={13} className="text-[#304f48]" /> Complimentary Courier
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProductQuickView({
  product,
  initialMetal,
  onClose,
  onAddToBag,
}) {
  useEffect(() => {
    if (!product) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 lg:p-10"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#162924]/58 backdrop-blur-sm"
          />

          <QuickViewContent
            key={`${product.id}-${initialMetal?.id || 'default'}`}
            product={product}
            initialMetal={initialMetal}
            onClose={onClose}
            onAddToBag={onAddToBag}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
