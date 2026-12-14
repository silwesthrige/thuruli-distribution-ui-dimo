type Props = {
  label: string;
  size?: number;
  color: string;
  className?: string;
};

/** Illustrated flour sack, drawn in SVG so it stays crisp at any size. */
export default function FlourBag({ label, size, color, className = "" }: Props) {
  const fontSize = label.length > 7 ? 13 : 16;
  return (
    <svg viewBox="0 0 120 150" className={className} role="img" aria-label={`${label}${size ? ` ${size} kg` : ""} flour bag`}>
      <ellipse cx="60" cy="143" rx="48" ry="5" fill="#d9cdbb" />
      <path
        d="M18 22 Q24 14 32 20 Q40 12 48 20 Q56 12 64 20 Q72 12 80 20 Q88 12 96 20 Q102 14 104 22 L110 136 Q110 142 104 142 L16 142 Q10 142 10 136 Z"
        fill="#f2e9da"
      />
      <path d="M92 22 L104 22 L110 136 Q110 142 104 142 L98 142 Z" fill="#dccfb8" />
      <path d="M20 30 L102 30" stroke="#b9a98f" strokeWidth="1.5" strokeDasharray="2 3" />
      <rect x="20" y="50" width="80" height="62" rx="6" fill={color} />
      <rect x="20" y="50" width="80" height="9" rx="4" fill="#ffffff" opacity="0.18" />
      <text x="60" y={size ? 80 : 88} textAnchor="middle" fill="#fff" fontWeight="800" fontSize={fontSize} fontFamily="var(--font-archivo), sans-serif">
        {label}
      </text>
      {size ? (
        <text x="60" y="100" textAnchor="middle" fill="#fff" fontWeight="700" fontSize="12" fontFamily="var(--font-archivo), sans-serif">
          {size} kg
        </text>
      ) : null}
      <text x="60" y="128" textAnchor="middle" fill="#8a7860" fontWeight="600" fontSize="8" letterSpacing="0.5" fontFamily="var(--font-archivo), sans-serif">
        WHEAT FLOUR
      </text>
    </svg>
  );
}
