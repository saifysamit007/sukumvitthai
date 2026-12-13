export function ThaiHairlineDivider({className = ''}: {className?: string}) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-[#afa88c]/25" />
      <svg
        width="28"
        height="16"
        viewBox="0 0 28 16"
        fill="none"
        className="text-[#afa88c]/70 shrink-0"
      >
        <path
          d="M14 1L18.5 8L14 15L9.5 8L14 1Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M2 8H8M20 8H26"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
      <span className="h-px flex-1 bg-[#afa88c]/25" />
    </div>
  );
}

export function ThaiLatticePattern({className = ''}: {className?: string}) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      width="180"
      height="180"
      viewBox="0 0 180 180"
      fill="none"
    >
      <defs>
        <pattern
          id="thai-lattice"
          width="36"
          height="36"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M18 0L36 18L18 36L0 18L18 0Z"
            stroke="#afa88c"
            strokeOpacity="0.18"
            strokeWidth="0.75"
          />
          <circle cx="18" cy="18" r="2.5" stroke="#afa88c" strokeOpacity="0.22" strokeWidth="0.75" />
        </pattern>
      </defs>
      <rect width="180" height="180" fill="url(#thai-lattice)" />
    </svg>
  );
}
