'use client';

import { useEffect, useRef } from 'react';

const COLORS = ['#7c3aed', '#ff3d8b', '#ff8a00', '#00b8ff', '#22c55e', '#ffc400'];
const HOVER = 'a, button, summary, label, .tilt, .pill, .path-step, .ring-card, .ba';
const TRAIL_LIFE = 420; // ms a trail point lives

/** Gradient arrow pointer + rainbow comet trail + glowing halo + click shockwaves. */
export default function Cursor() {
  const canvasRef = useRef(null);
  const arrowRef = useRef(null);
  const haloRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const arrow = arrowRef.current;
    const halo = haloRef.current;
    const cleanups = [];
    const on = (target, type, fn, opts) => {
      target.addEventListener(type, fn, opts);
      cleanups.push(() => target.removeEventListener(type, fn, opts));
    };

    /* ---------- Canvas ---------- */
    let W = 0, H = 0;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * DPR; canvas.height = H * DPR;
      canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };
    resize();
    on(window, 'resize', resize);

    /* ---------- State ---------- */
    const particles = [];
    const waves = [];
    const trail = [];
    let raf = 0;
    let hue = 0;
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const spawn = (x, y, o = {}) => {
      const speed = o.speed ?? 1.2;
      const angle = o.angle ?? Math.random() * Math.PI * 2;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed * (0.4 + Math.random()),
        vy: Math.sin(angle) * speed * (0.4 + Math.random()) - (o.lift ?? 0.3),
        life: 1,
        decay: 0.014 + Math.random() * 0.02,
        size: o.size ?? 2 + Math.random() * 4,
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.25,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        star: Math.random() < 0.75,
        twinkle: Math.random() * 10,
      });
      wake();
    };

    const burst = (x, y, n = 24) => {
      if (reduceMotion) return;
      waves.push({ x, y, r: 4, life: 1, color: COLORS[(Math.random() * 3) | 0] });
      waves.push({ x, y, r: 2, life: 1.25, color: COLORS[3 + ((Math.random() * 3) | 0)] });
      for (let k = 0; k < n; k++) {
        spawn(x, y, { angle: (k / n) * Math.PI * 2, speed: 2.6 + Math.random() * 3, size: 3 + Math.random() * 5, lift: 0 });
      }
    };

    const drawStar = p => {
      const s = p.size * (0.6 + 0.4 * Math.sin(p.twinkle));
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.beginPath();
      for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2;
        ctx.lineTo(Math.cos(a) * s * 2.2, Math.sin(a) * s * 2.2);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * s * 0.45, Math.sin(a + Math.PI / 4) * s * 0.45);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    function tick(now) {
      raf = 0;
      ctx.clearRect(0, 0, W, H);
      hue = (hue + 1.2) % 360;

      /* comet trail: tapered ribbon cycling violet → pink → orange → cyan */
      while (trail.length && now - trail[0].t > TRAIL_LIFE) trail.shift();
      if (trail.length > 1) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let k = 1; k < trail.length; k++) {
          const a = trail[k - 1], b = trail[k];
          const age = 1 - (now - b.t) / TRAIL_LIFE;
          const f = k / trail.length;
          ctx.strokeStyle = `hsla(${(hue + 260 + f * 140) % 360}, 95%, 60%, ${age * 0.85})`;
          ctx.lineWidth = 1 + f * 9 * age;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      /* click shockwaves */
      for (let k = waves.length - 1; k >= 0; k--) {
        const w = waves[k];
        w.r += 2.4 + w.r * 0.06;
        w.life -= 0.035;
        if (w.life <= 0) { waves.splice(k, 1); continue; }
        ctx.globalAlpha = Math.min(1, w.life);
        ctx.strokeStyle = w.color;
        ctx.lineWidth = 3 * w.life;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      /* sparkles */
      for (let k = particles.length - 1; k >= 0; k--) {
        const p = particles[k];
        p.x += p.vx; p.y += p.vy;
        p.vx *= 0.97; p.vy = p.vy * 0.97 + 0.035;
        p.rot += p.spin; p.twinkle += 0.35;
        p.life -= p.decay;
        if (p.life <= 0) { particles.splice(k, 1); continue; }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        if (p.star) drawStar(p);
        else { ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2); ctx.fill(); }
      }
      ctx.globalAlpha = 1;

      if (particles.length || waves.length || trail.length || following) wake();
    }

    on(window, 'pointerdown', e => burst(e.clientX, e.clientY, e.pointerType === 'mouse' ? 22 : 14));
    on(window, 'sparkle-burst', e => {
      const { x = W / 2, y = H / 2, n = 28 } = e.detail || {};
      burst(x, y, n);
    });

    /* ---------- Custom pointer (precise pointers only) ---------- */
    let following = false;
    if (finePointer) {
      document.body.classList.add('has-cursor');
      let mx = W / 2, my = H / 2, hx = mx, hy = my, lx = mx, ly = my;
      let tilt = 0, lastMove = 0;

      const followHalo = () => {
        hx += (mx - hx) * 0.14;
        hy += (my - hy) * 0.14;
        halo.style.transform = `translate(${hx}px, ${hy}px)`;
        tilt *= 0.85;
        arrow.style.setProperty('--tilt', `${tilt.toFixed(2)}deg`);
        following = performance.now() - lastMove < 1500 || Math.abs(mx - hx) + Math.abs(my - hy) > 0.5;
      };

      on(window, 'pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        mx = e.clientX; my = e.clientY;
        lastMove = performance.now();
        arrow.style.transform = `translate(${mx}px, ${my}px)`;
        arrow.style.opacity = ''; halo.style.opacity = '';
        tilt = Math.max(-18, Math.min(18, tilt + (mx - lx) * 0.6));
        if (!reduceMotion) {
          trail.push({ x: mx, y: my, t: lastMove });
          if (trail.length > 40) trail.shift();
          const dist = Math.hypot(mx - lx, my - ly);
          if (dist > 14 && Math.random() < 0.55) spawn(mx, my, { speed: 0.5, size: 1.4 + Math.random() * 3, lift: 0.3 });
        }
        lx = mx; ly = my;
        following = true;
        wake();
      }, { passive: true });

      on(document, 'mouseleave', () => { arrow.style.opacity = '0'; halo.style.opacity = '0'; });

      // halo follow runs on its own lightweight loop so it eases in even with no particles
      let haloRaf = 0;
      const haloLoop = () => { followHalo(); haloRaf = requestAnimationFrame(haloLoop); };
      haloLoop();
      cleanups.push(() => cancelAnimationFrame(haloRaf));

      on(document, 'mouseover', e => {
        const t = e.target instanceof Element ? e.target : null;
        if (!t) return;
        const isText = !!t.closest('input:not([type=range]), textarea');
        const isHover = !isText && !!t.closest(HOVER);
        document.body.classList.toggle('cur-text', isText);
        document.body.classList.toggle('cur-hover', isHover);
      });
      on(window, 'mousedown', () => document.body.classList.add('cur-down'));
      on(window, 'mouseup', () => document.body.classList.remove('cur-down'));
    }

    return () => {
      cleanups.forEach(fn => fn());
      cancelAnimationFrame(raf);
      document.body.classList.remove('has-cursor', 'cur-text', 'cur-hover', 'cur-down');
    };
  }, []);

  return (
    <>
      <canvas id="sparkles" ref={canvasRef} aria-hidden="true" />
      <div className="cursor-halo" ref={haloRef} aria-hidden="true" style={{ opacity: 0 }} />
      <div className="cursor-arrow" ref={arrowRef} aria-hidden="true" style={{ opacity: 0 }}>
        <svg viewBox="0 0 32 32" width="32" height="32">
          <defs>
            <linearGradient id="cur-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7c3aed" />
              <stop offset=".55" stopColor="#ff3d8b" />
              <stop offset="1" stopColor="#ff8a00" />
            </linearGradient>
          </defs>
          <path className="ca-shape" d="M3 2.5 L27 13.2 Q28.6 14 27 14.8 L17.2 18.4 L13.4 28.4 Q12.6 30 11.8 28.4 Z" fill="url(#cur-g)" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
          <path className="ca-spark" d="M26 2 L27.3 5.2 L30.5 6.5 L27.3 7.8 L26 11 L24.7 7.8 L21.5 6.5 L24.7 5.2 Z" fill="#ffc400" />
        </svg>
        <span className="ca-ibeam" />
      </div>
    </>
  );
}
