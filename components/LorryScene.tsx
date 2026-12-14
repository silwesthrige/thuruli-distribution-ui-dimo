const bagRows = [
  { y: 0, bags: [{ l: "Rulang", c: "#D99A22" }, { l: "Hammer", c: "#3A76C0" }, { l: "Blue", c: "#1F4FA3" }, { l: "Red", c: "#C8372A" }] },
  { y: 1, bags: [{ l: "Hammer", c: "#3A76C0" }, { l: "Blue", c: "#1F4FA3" }, { l: "Red", c: "#C8372A" }, { l: "Clover", c: "#2F8A4A" }, { l: "Mill", c: "#7A5530" }] },
];

function Bag({ x, y, label, color }: { x: number; y: number; label: string; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M2 6 Q6 0 11 4 Q16 0 21 4 Q26 0 31 4 Q36 0 41 4 Q46 0 50 6 L54 62 Q54 66 50 66 L4 66 Q0 66 0 62 Z" fill="#f2e9da" />
      <path d="M44 6 L50 6 L54 62 Q54 66 50 66 L46 66 Z" fill="#dccfb8" />
      <rect x="6" y="18" width="42" height="28" rx="3" fill={color} />
      <text x="27" y="36" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff" fontFamily="var(--font-archivo), sans-serif">
        {label}
      </text>
      <text x="27" y="56" textAnchor="middle" fontSize="4" fontWeight="600" fill="#8a7860" fontFamily="var(--font-archivo), sans-serif">
        WHEAT FLOUR
      </text>
    </g>
  );
}

function Wheel({ cx }: { cx: number }) {
  return (
    <g transform={`translate(${cx} 372)`}>
      <circle r="30" fill="#1f140b" />
      <g className="animate-spin-slow" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <circle r="13" fill="#9a8a78" />
        <rect x="-2" y="-13" width="4" height="26" fill="#6e5e4e" />
        <rect x="-13" y="-2" width="26" height="4" fill="#6e5e4e" />
      </g>
    </g>
  );
}

/** Animated delivery scene: lorry loaded with Prima flour bags crossing the wheat fields. */
export default function LorryScene() {
  return (
    <svg viewBox="0 0 800 460" className="h-full w-full" role="img" aria-label="A red Thuruli lorry loaded with flour bags driving past golden wheat fields">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2b84a" />
          <stop offset="1" stopColor="#f6d98f" />
        </linearGradient>
        <linearGradient id="hill1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9b14a" />
          <stop offset="1" stopColor="#d99a30" />
        </linearGradient>
      </defs>
      <rect width="800" height="460" fill="url(#sky)" />
      <circle cx="640" cy="110" r="62" fill="#fdf1c9" className="animate-float" />
      <circle cx="640" cy="110" r="90" fill="#fdf1c9" opacity="0.25" />

      <g fill="#fff" opacity="0.55">
        <ellipse cx="160" cy="90" rx="46" ry="12" className="animate-float" />
        <ellipse cx="400" cy="60" rx="34" ry="9" />
      </g>

      <path d="M0 290 Q200 230 420 270 T800 230 V460 H0 Z" fill="url(#hill1)" />
      <path d="M0 330 Q260 290 520 320 T800 300 V460 H0 Z" fill="#cf8f2a" opacity="0.8" />

      {/* wheat field */}
      <g className="origin-bottom">
        {Array.from({ length: 34 }).map((_, i) => {
          const x = 8 + i * 24;
          const h = 30 + ((i * 37) % 22);
          return (
            <g key={i} transform={`translate(${x} ${400 - h})`}>
              <g className="animate-sway" style={{ transformBox: "fill-box", transformOrigin: "bottom", animationDelay: `${(i % 6) * 0.25}s` }}>
                <rect x="-0.8" y="8" width="1.6" height={h - 8} fill="#b9822a" />
                <ellipse cx="0" cy="6" rx="4" ry="9" fill="#e9be5c" />
              </g>
            </g>
          );
        })}
      </g>

      {/* lorry */}
      <g className="animate-drive">
        <rect x="120" y="248" width="460" height="16" fill="#4a2a12" />
        {bagRows[0].bags.map((b, i) => (
          <Bag key={`t${i}`} x={180 + i * 82} y={160} label={b.l} color={b.c} />
        ))}
        {bagRows[1].bags.map((b, i) => (
          <Bag key={`b${i}`} x={145 + i * 82} y={196} label={b.l} color={b.c} />
        ))}
        <rect x="120" y="262" width="460" height="86" rx="4" fill="#7a4d24" />
        <rect x="120" y="262" width="460" height="10" fill="#6a4019" />
        <text x="350" y="318" textAnchor="middle" fontFamily="var(--font-vibes), cursive" fontSize="40" fill="#f6dca0">
          Thuruli
        </text>
        <path d="M580 278 H690 Q726 278 734 320 L740 348 H580 Z" fill="#c8372a" />
        <rect x="578" y="270" width="150" height="9" rx="2" fill="#e05a45" />
        <rect x="596" y="290" width="70" height="34" rx="3" fill="#bfe1f2" />
        <path d="M676 290 H698 Q716 292 720 324 H676 Z" fill="#bfe1f2" />
        <rect x="728" y="326" width="12" height="14" rx="3" fill="#fbe08a" />
        <rect x="104" y="346" width="652" height="14" rx="2" fill="#2a1a0e" />
        <Wheel cx={210} />
        <Wheel cx={300} />
        <Wheel cx={665} />
      </g>

      <rect y="400" width="800" height="60" fill="#4a2a12" />
      <g fill="#f3cf7e" opacity="0.7">
        {Array.from({ length: 10 }).map((_, i) => (
          <rect key={i} x={i * 90 + 10} y="428" width="44" height="5" rx="2" />
        ))}
      </g>
    </svg>
  );
}
