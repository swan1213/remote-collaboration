'use client';

import { useEffect } from 'react';

/**
 * Page-wide effects that work on server-rendered markup:
 * scroll reveal, 3D tilt cards and magnetic buttons (event delegation).
 */
export default function Effects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    /* ---------- Reveal on scroll ---------- */
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }),
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    document.querySelectorAll('.reveal, .split, .timeline').forEach(el => io.observe(el));
    const heroRaf = requestAnimationFrame(() =>
      document.querySelectorAll('.hero .reveal, .hero .split').forEach(el => el.classList.add('in'))
    );

    if (!finePointer || reduceMotion) {
      return () => { io.disconnect(); cancelAnimationFrame(heroRaf); };
    }

    /* ---------- Gentle mouse parallax for [data-depth] ---------- */
    const layers = [...document.querySelectorAll('[data-depth]')];
    let px = 0, py = 0, cx = 0, cy = 0, parRaf = 0;
    const parallax = () => {
      cx += (px - cx) * 0.08;
      cy += (py - cy) * 0.08;
      layers.forEach(el => {
        const d = parseFloat(el.dataset.depth) || 0;
        el.style.translate = `${(cx * d).toFixed(2)}px ${(cy * d).toFixed(2)}px`;
      });
      parRaf = requestAnimationFrame(parallax);
    };
    if (layers.length) parallax();
    const onParallax = e => {
      px = (e.clientX / window.innerWidth - 0.5) * 40;
      py = (e.clientY / window.innerHeight - 0.5) * 40;
    };
    document.addEventListener('pointermove', onParallax, { passive: true });

    /* ---------- Tilt + magnetic ---------- */
    let tiltEl = null;
    let magEl = null;

    const onMove = e => {
      const target = e.target instanceof Element ? e.target : null;
      const tilt = target?.closest('.tilt') ?? null;
      const mag = target?.closest('.magnetic') ?? null;

      if (tiltEl && tiltEl !== tilt) tiltEl.style.transform = '';
      tiltEl = tilt;
      if (tilt) {
        const max = tilt.classList.contains('office-card') || tilt.classList.contains('mgr-card') ? 3 : 6;
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        tilt.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg)`;
        tilt.style.setProperty('--mx', `${px * 100}%`);
        tilt.style.setProperty('--my', `${py * 100}%`);
      }

      if (magEl && magEl !== mag) magEl.style.transform = '';
      magEl = mag;
      if (mag) {
        const r = mag.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        mag.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      }
    };
    const onLeave = () => {
      if (tiltEl) tiltEl.style.transform = '';
      if (magEl) magEl.style.transform = '';
      tiltEl = magEl = null;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      io.disconnect();
      cancelAnimationFrame(heroRaf);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointermove', onParallax);
      cancelAnimationFrame(parRaf);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return null;
}
