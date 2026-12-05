'use client';

import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { openCalendly } from '@/lib/site';

const LINKS = [
  ['#believe', 'Our belief'],
  ['#story', 'Your story'],
  ['#who', 'Who'],
  ['#why', 'Why us'],
  ['#role', 'The role'],
  ['#office', 'Office'],
  ['#faq', 'FAQ'],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const [showFloat, setShowFloat] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    const sections = LINKS.map(([h]) => document.querySelector(h)).filter(Boolean);
    const book = document.getElementById('book');
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      setScrolled(y > 30);

      const br = book?.getBoundingClientRect();
      const nearBook = br ? br.top < window.innerHeight && br.bottom > 0 : false;
      setShowFloat(y > window.innerHeight * 0.7 && !nearBook);

      let current = '';
      sections.forEach(s => { if (s.getBoundingClientRect().top < window.innerHeight * 0.4) current = `#${s.id}`; });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const book = e => { e.preventDefault(); setOpen(false); openCalendly(); };

  return (
    <>
      <div className="progress" aria-hidden="true"><span ref={barRef} /></div>

      <header className={`nav${scrolled ? ' scrolled' : ''}`} id="top">
        <a href="#top" className="brand" aria-label="Habi Labs home">
          <Logo />
          <span className="wordmark">Habi<em>Labs</em></span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className={active === href ? 'active' : undefined}>{label}</a>
          ))}
        </nav>
        <a href="#book" className="btn btn-sm btn-primary magnetic nav-cta" onClick={book}>Book a call</a>
        <button
          className={`burger${open ? ' open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
          <span /><span />
        </button>
      </header>

      <div className={`mobile-menu${open ? ' open' : ''}`} aria-hidden={!open}>
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>{label}</a>
        ))}
        <a href="#book" className="btn btn-primary" onClick={book} tabIndex={open ? 0 : -1}>Book a call</a>
      </div>

      <button
        className={`float-book magnetic${showFloat ? ' show' : ''}`}
        onClick={() => openCalendly()}
        aria-label="Book a call with our hiring manager"
        tabIndex={showFloat ? 0 : -1}
      >
        <span className="fb-dot" /> Book a call
      </button>
    </>
  );
}
