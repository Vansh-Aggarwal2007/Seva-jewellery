export default function BrandMark({
  light = false,
  size = 'md',
  stacked = false,
}) {
  if (stacked) {
    return (
      <span className="relative inline-flex flex-col items-center select-none leading-none">
        {/* Delicate botanical leaf flourish matching the editorial emblem style */}
        <svg
          width="52"
          height="24"
          viewBox="0 0 64 30"
          fill="none"
          aria-hidden="true"
          className="-mb-2.5"
        >
          <path
            d="M14 27C14 14 22 4 38 3C37 15 28 24 14 27Z"
            stroke={light ? '#ffffff' : '#162924'}
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 27C23 21 31 12 38 3"
            stroke={light ? '#ffffff' : '#162924'}
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <path
            d="M27 25C32 16 42 10 53 12C48 20 39 26 27 25Z"
            stroke={light ? '#ffffff' : '#162924'}
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27 25C37 22 45 18 53 12"
            stroke={light ? '#ffffff' : '#162924'}
            strokeWidth="0.8"
            strokeLinecap="round"
          />
        </svg>
        <span
          className={`font-display text-[2.45rem] font-normal tracking-[-0.02em] leading-[0.88] ${
            light ? 'text-white' : 'text-[#162924]'
          }`}
        >
          Séva
        </span>
        <span
          className={`font-body text-[7.5px] font-medium uppercase tracking-[0.26em] mt-0.5 ${
            light ? 'text-white/90' : 'text-[#304f48]'
          }`}
        >
          Jewelry
        </span>
      </span>
    );
  }

  const textClass =
    size === 'lg'
      ? 'text-[1.8rem] sm:text-[2.1rem] tracking-[0.14em]'
      : size === 'sm'
        ? 'text-[1.35rem] tracking-[0.14em]'
        : 'text-[1.6rem] tracking-[0.14em]';

  const iconSize = size === 'lg' ? 24 : size === 'sm' ? 16 : 20;

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M16 3L25 16L16 29L7 16L16 3Z"
          stroke={light ? '#e8d3a8' : '#304f48'}
          strokeWidth="1.25"
        />
        <path
          d="M16 8.5L21 16L16 23.5L11 16L16 8.5Z"
          stroke={light ? 'rgba(255,255,255,0.65)' : 'rgba(22,41,36,0.45)'}
          strokeWidth="0.9"
        />
        <circle cx="16" cy="16" r="1.8" fill={light ? '#e8d3a8' : '#304f48'} />
      </svg>
      <span
        className={`font-display font-normal uppercase leading-none ${textClass} ${
          light ? 'text-white' : 'text-[#162924]'
        }`}
      >
        SÉVA
      </span>
    </span>
  );
}
