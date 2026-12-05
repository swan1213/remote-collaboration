'use client';

import { useEffect, useRef } from 'react';

/** Pinned section whose track scrolls horizontally as you scroll down (desktop). */
export default function HScroll({ children, panels }) {
  const outer = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const onScroll = () => {
      const el = outer.current, tr = track.current;
      if (!el || !tr) return;
      if (!mq.matches) { tr.style.transform = ''; return; }
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / total));
      const max = tr.scrollWidth - window.innerWidth;
      tr.style.transform = `translate3d(${-p * max}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="hscroll" ref={outer} style={{ '--panels': panels }}>
      <div className="hscroll-sticky">
        <div className="hscroll-track" ref={track}>{children}</div>
        <div className="hscroll-bar" aria-hidden="true"><span ref={bar} /></div>
      </div>
    </div>
  );
}
