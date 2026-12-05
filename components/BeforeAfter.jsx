'use client';

import { useEffect, useRef, useState } from 'react';

/** Drag to compare: the fear (grey) vs. the truth (full colour). */
export default function BeforeAfter({ before, after, beforeLabel, afterLabel }) {
  const [pos, setPos] = useState(50);
  const touched = useRef(false);
  const boxRef = useRef(null);

  // Gentle auto-sweep until the visitor interacts
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const start = performance.now();
    const tick = now => {
      if (touched.current) return;
      setPos(50 + Math.sin((now - start) / 1400) * 22);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const fromPointer = e => {
    const r = boxRef.current.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      className="ba"
      ref={boxRef}
      onPointerDown={e => { touched.current = true; e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e); }}
      onPointerMove={e => { if (e.buttons) fromPointer(e); }}
      style={{ '--pos': `${pos}%` }}
    >
      <img className="ba-img ba-after" src={after.src} alt={after.alt} loading="lazy" />
      <img className="ba-img ba-before" src={before.src} alt={before.alt} loading="lazy" />
      <span className="ba-label ba-l">{beforeLabel}</span>
      <span className="ba-label ba-r">{afterLabel}</span>
      <div className="ba-handle" aria-hidden="true"><span>⟷</span></div>
      <input
        className="ba-range" type="range" min="0" max="100" value={Math.round(pos)}
        aria-label="Compare the fear and the truth"
        onChange={e => { touched.current = true; setPos(Number(e.target.value)); }}
      />
    </div>
  );
}
