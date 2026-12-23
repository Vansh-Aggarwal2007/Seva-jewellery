import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Plus, Sparkles } from 'lucide-react';

function formatPrice(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function ProductCard({
  product,
  onQuickView,
  onAddToBag,
  index = 0,
  compact = false,
}) {
  const [selectedMetal, setSelectedMetal] = useState(product.metals[0]);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.72,
        delay: Math.min(index * 0.08, 0.32),
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group flex flex-col"
    >
      {/* Image Stage */}
      <div
        onClick={() => onQuickView(product, selectedMetal)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onQuickView(product, selectedMetal);
          }
        }}
        aria-label={`Inspect ${product.name}`}
        className={`relative overflow-hidden rounded-[6px] bg-[#f7f3f2] border border-[#ece8df] cursor-pointer ${
          compact ? 'aspect-[4/4.3]' : 'aspect-[4/4.85]'
        }`}
      >
        {/* Primary image */}
        <img
          src={product.images.primary}
          alt={product.name}
          loading="lazy"
          style={{ filter: selectedMetal?.tint || 'none' }}
          className={`h-full w-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            hovered ? 'opacity-0 scale-[1.06]' : 'opacity-100 scale-100'
          }`}
        />

        {/* Secondary hover image */}
        <img
          src={product.images.hover || product.images.primary}
          alt={`${product.name} alternate view`}
          loading="lazy"
          style={{ filter: selectedMetal?.tint || 'none' }}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            hovered ? 'opacity-100 scale-[1.04]' : 'opacity-0 scale-100'
          }`}
        />

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/92 backdrop-blur-sm px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#162924] border border-[#e3e0d8]">
            {product.convertible && <Sparkles size={10} className="text-[#304f48]" />}
            {product.badge}
          </span>
        )}

        {/* Quick actions floating bar */}
        <div
          className={`absolute inset-x-3 bottom-3 flex items-center gap-2 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            hovered
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-2.5 pointer-events-none'
          }`}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product, selectedMetal);
            }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-white/95 backdrop-blur-md py-2.5 px-3 text-[10px] font-medium uppercase tracking-[0.14em] text-[#162924] hover:bg-[#e8d3a8] transition-colors border border-[#e3e0d8]/80"
          >
            <Eye size={13} strokeWidth={1.6} />
            Quick View
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAddToBag(product, selectedMetal, product.sizes[0]);
            }}
            className="inline-flex items-center justify-center rounded-full bg-[#162924] p-2.5 text-white hover:bg-[#304f48] transition-colors"
            aria-label={`Add ${product.name} to bag`}
          >
            <Plus size={14} strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="mt-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-subheading text-[0.98rem] font-medium leading-[1.3] text-[#162924] group-hover:text-[#304f48] transition-colors">
            <button
              type="button"
              onClick={() => onQuickView(product, selectedMetal)}
              className="text-left"
            >
              {product.name}
            </button>
          </h3>
        </div>

        <p className="mt-1 font-body text-[0.78rem] font-normal text-[#6b716e] leading-[1.45]">
          {product.specs}
        </p>

        {/* Price + Metal Swatches */}
        <div className="mt-3 pt-2.5 border-t border-[#efece5] flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="font-subheading text-[0.96rem] font-medium text-[#162924]">
              {formatPrice(product.price)}
            </span>
            {product.compareAt && (
              <span className="font-subheading text-[0.78rem] text-[#8d9390] line-through font-normal">
                {formatPrice(product.compareAt)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5" role="group" aria-label="Select gold finish">
            {product.metals.map((metal) => {
              const active = selectedMetal.id === metal.id;
              return (
                <button
                  key={metal.id}
                  type="button"
                  onClick={() => setSelectedMetal(metal)}
                  title={metal.label}
                  aria-label={metal.label}
                  aria-pressed={active}
                  className={`h-4 w-4 rounded-full transition-all duration-200 ${
                    active
                      ? 'ring-1 ring-[#162924] ring-offset-2 ring-offset-white scale-105'
                      : 'border border-[#d0cdc4] hover:scale-110'
                  }`}
                  style={{ backgroundColor: metal.hex }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
