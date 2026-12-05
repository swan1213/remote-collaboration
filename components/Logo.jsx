/** Habi Labs mark: gradient squircle, "H" monogram bridged by an arc, orbit ring + spark. */
export default function Logo() {
  return (
    <svg className="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="hl-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7c3aed" />
          <stop offset=".55" stopColor="#ff3d8b" />
          <stop offset="1" stopColor="#ff8a00" />
        </linearGradient>
        <linearGradient id="hl-gloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="58" height="58" rx="18" fill="url(#hl-bg)" />
      <path d="M8 22 C 10 10, 20 6, 32 6 L 44 6 C 52 6, 57 10, 58 16 C 44 12, 22 14, 8 22 Z" fill="url(#hl-gloss)" />
      <g className="bm-orbit">
        <ellipse cx="32" cy="34" rx="25" ry="9" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.6" transform="rotate(-24 32 34)" />
      </g>
      <rect x="18" y="17" width="7.5" height="31" rx="3.75" fill="#fff" />
      <rect x="38.5" y="17" width="7.5" height="31" rx="3.75" fill="#fff" />
      <path d="M24 36 Q 32 28 40 36" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <path className="bm-spark" d="M50 6 L52.2 11.8 L58 14 L52.2 16.2 L50 22 L47.8 16.2 L42 14 L47.8 11.8 Z" fill="#fff" />
    </svg>
  );
}
