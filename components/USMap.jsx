import { US_NATION, US_STATES, US_CITIES } from '@/lib/usmap';

/** Accurate US map (Albers USA, incl. Alaska & Hawaii) with remote-hire pins linked to the SF HQ. */
export default function USMap() {
  const [, sx, sy] = US_CITIES.find(c => c[0] === 'San Francisco');
  const others = US_CITIES.filter(c => c[0] !== 'San Francisco');
  const arc = ([, x, y]) => {
    const mx = (sx + x) / 2, my = Math.min(sy, y) - Math.abs(x - sx) * 0.18 - 20;
    return `M${sx} ${sy} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x} ${y}`;
  };
  return (
    <svg className="us-map" viewBox="-10 -10 995 630" role="img" aria-label="Map of the United States with San Francisco headquarters and remote team members nationwide">
      <defs>
        <linearGradient id="usm-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ede4ff" />
          <stop offset=".55" stopColor="#ffe3f0" />
          <stop offset="1" stopColor="#ffeedd" />
        </linearGradient>
        <linearGradient id="usm-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7c3aed" />
          <stop offset=".55" stopColor="#ff3d8b" />
          <stop offset="1" stopColor="#ff8a00" />
        </linearGradient>
        <filter id="usm-shadow" x="-5%" y="-5%" width="110%" height="115%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#7c3aed" floodOpacity=".22" />
        </filter>
      </defs>

      <path d={US_NATION} fill="url(#usm-fill)" filter="url(#usm-shadow)" />
      <path d={US_STATES} fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
      <path d={US_STATES} fill="none" stroke="#7c3aed" strokeOpacity=".5" strokeWidth="1.6" strokeLinejoin="round" />
      <path d={US_NATION} fill="none" stroke="url(#usm-line)" strokeWidth="5.5" strokeLinejoin="round" />

      <g className="usm-arcs">
        {others.map((c, k) => (
          <path key={c[0]} d={arc(c)} style={{ animationDelay: `${k * 0.35}s` }} />
        ))}
      </g>

      <g className="usm-pins">
        {others.map(([name, x, y], k) => (
          <g key={name} transform={`translate(${x} ${y})`}>
            <circle className="usm-ping" r="14" style={{ animationDelay: `${k * 0.27}s` }} />
            <circle r="10" className="usm-dot" />
            <title>{name}</title>
          </g>
        ))}
        <g transform={`translate(${sx} ${sy})`} className="usm-hq">
          <circle className="usm-ping" r="22" />
          <circle r="17" />
          <path d="M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3 Z" fill="#fff" />
          <g transform="translate(24 -52)">
            <rect width="150" height="44" rx="22" />
            <text x="75" y="29.5" textAnchor="middle">SF · HQ</text>
          </g>
        </g>
      </g>
    </svg>
  );
}
