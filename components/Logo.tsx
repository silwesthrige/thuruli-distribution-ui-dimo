type Props = { light?: boolean; className?: string };

export default function Logo({ light = false, className = "" }: Props) {
  const text = light ? "text-cream" : "text-bark";
  return (
    <span className={`relative inline-flex flex-col leading-none ${className}`}>
      <span className={`font-script text-[2.6rem] ${text}`}>Thuruli</span>
      <svg viewBox="0 0 140 16" className="-mt-2 ml-5 h-4 w-28" aria-hidden>
        <path d="M2 13 Q60 4 138 8" stroke={light ? "#f3cf7e" : "#c48a22"} strokeWidth="1.4" fill="none" />
        {Array.from({ length: 9 }).map((_, i) => (
          <g key={i} transform={`translate(${50 + i * 9} ${7 - i * 0.2})`}>
            <ellipse cx="0" cy="-2.5" rx="4" ry="1.7" transform="rotate(-25)" fill="#dba33a" />
            <ellipse cx="0" cy="2.5" rx="4" ry="1.7" transform="rotate(25)" fill="#e9b650" />
          </g>
        ))}
      </svg>
    </span>
  );
}
