/* ==========================================================
   Lumivane — interactions
   ========================================================== */
(() => {
  const CAL_URL = 'https://calendly.com/carlosromanism/30min';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Split headings into words ---------- */
  $$('.split').forEach(el => {
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(child => {
        if (child.nodeType === 3) {
          const parts = child.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach(p => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span');
            w.className = 'w';
            const inner = document.createElement('span');
            inner.textContent = p;
            inner.style.setProperty('--i', i++);
            w.appendChild(inner);
            frag.appendChild(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && child.tagName !== 'BR') {
          walk(child);
        }
      });
    };
    walk(el);
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  $$('.reveal, .split, .timeline').forEach(el => io.observe(el));
  // Hero should animate in immediately
  requestAnimationFrame(() => $$('.hero .reveal, .hero .split').forEach(el => el.classList.add('in')));

  /* ---------- Nav, progress, floating button, active link ---------- */
  const nav = $('.nav');
  const bar = $('.progress span');
  const floatBtn = $('.float-book');
  const bookSec = $('#book');
  const links = $$('.nav-links a');
  const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);

  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('scrolled', y > 30);
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    const bookRect = bookSec.getBoundingClientRect();
    const nearBook = bookRect.top < innerHeight && bookRect.bottom > 0;
    floatBtn.classList.toggle('show', y > innerHeight * 0.7 && !nearBook);

    let current = null;
    sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s; });
    links.forEach(a => a.classList.toggle('active', current && a.getAttribute('href') === '#' + current.id));
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const burger = $('.burger');
  const menu = $('.mobile-menu');
  const toggleMenu = open => {
    burger.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => toggleMenu(false)));

  /* ---------- Calendly booking ---------- */
  const openCalendly = (prefill = {}) => {
    if (window.Calendly && typeof window.Calendly.initPopupWidget === 'function') {
      window.Calendly.initPopupWidget({ url: CAL_URL + '?hide_gdpr_banner=1&primary_color=a78bfa', prefill });
    } else {
      const qs = new URLSearchParams();
      if (prefill.name) qs.set('name', prefill.name);
      if (prefill.email) qs.set('email', prefill.email);
      window.open(CAL_URL + (qs.toString() ? '?' + qs : ''), '_blank', 'noopener');
    }
  };
  $$('[data-book]').forEach(el => el.addEventListener('click', e => {
    e.preventDefault();
    openCalendly();
  }));

  const form = $('#quickBook');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const nameEl = form.elements.namedItem('name');
    const emailEl = form.elements.namedItem('email');
    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    nameEl.classList.toggle('invalid', !name);
    emailEl.classList.toggle('invalid', !emailOk);
    if (!name || !emailOk) return;
    openCalendly({ name, email });
  });

  // Celebrate a completed booking
  addEventListener('message', e => {
    if (e.origin.includes('calendly.com') && e.data && e.data.event === 'calendly.event_scheduled') {
      burst(innerWidth / 2, innerHeight / 2, 120);
    }
  });

  /* ---------- US map pings ---------- */
  const dots = $('.us-dots');
  if (dots) {
    // rough positions (percent) of US metro areas on a stylised map
    const spots = [[12, 46, 'sf'], [16, 62], [24, 30], [40, 52], [52, 36], [58, 62], [66, 44], [74, 30], [84, 34], [80, 56], [70, 74], [46, 72], [30, 74]];
    spots.forEach(([x, y, cls], k) => {
      const i = document.createElement('i');
      if (cls) i.className = cls;
      i.style.left = x + '%';
      i.style.top = y + '%';
      i.style.animationDelay = (k * 0.27) + 's';
      dots.appendChild(i);
    });
  }

  /* ---------- 3D tilt cards ---------- */
  if (finePointer && !reduceMotion) {
    $$('.tilt').forEach(card => {
      const max = card.classList.contains('office-card') || card.classList.contains('mgr-card') ? 5 : 10;
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateZ(0)`;
        card.style.setProperty('--mx', px * 100 + '%');
        card.style.setProperty('--my', py * 100 + '%');
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });

    /* ---------- Magnetic buttons ---------- */
    $$('.magnetic').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* ==========================================================
     Cursor + sparkles
     ========================================================== */
  const canvas = $('#sparkles');
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, DPR = Math.min(devicePixelRatio || 1, 2);
  const resize = () => {
    W = innerWidth; H = innerHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  };
  resize();
  addEventListener('resize', resize);

  const COLORS = ['#ffffff', '#a78bfa', '#ff5fa2', '#ffb547', '#22d3ee', '#c6f432', '#f0abfc'];
  const particles = [];
  let running = false;

  function spawn(x, y, opts = {}) {
    const speed = opts.speed ?? 1.2;
    const angle = opts.angle ?? Math.random() * Math.PI * 2;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed * (0.4 + Math.random()),
      vy: Math.sin(angle) * speed * (0.4 + Math.random()) - (opts.lift ?? 0.4),
      life: 1,
      decay: 0.012 + Math.random() * 0.02,
      size: opts.size ?? (2 + Math.random() * 5),
      rot: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.2,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      star: Math.random() < 0.7,
      twinkle: Math.random() * 10,
    });
    if (!running) { running = true; requestAnimationFrame(tick); }
  }

  function burst(x, y, n = 28) {
    if (reduceMotion) return;
    for (let k = 0; k < n; k++) {
      spawn(x, y, { angle: (k / n) * Math.PI * 2, speed: 2.5 + Math.random() * 3, size: 3 + Math.random() * 6, lift: 0 });
    }
  }

  function drawStar(p) {
    const s = p.size * (0.6 + 0.4 * Math.sin(p.twinkle));
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.beginPath();
    // 4-point sparkle
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2;
      ctx.lineTo(Math.cos(a) * s * 2.2, Math.sin(a) * s * 2.2);
      ctx.lineTo(Math.cos(a + Math.PI / 4) * s * 0.45, Math.sin(a + Math.PI / 4) * s * 0.45);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    for (let k = particles.length - 1; k >= 0; k--) {
      const p = particles[k];
      p.x += p.vx; p.y += p.vy;
      p.vx *= 0.97; p.vy = p.vy * 0.97 + 0.035; // gentle gravity
      p.rot += p.spin; p.twinkle += 0.35;
      p.life -= p.decay;
      if (p.life <= 0) { particles.splice(k, 1); continue; }
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 12;
      if (p.star) drawStar(p);
      else { ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
    if (particles.length) requestAnimationFrame(tick);
    else { running = false; ctx.clearRect(0, 0, W, H); }
  }

  // Click / tap bursts everywhere
  addEventListener('pointerdown', e => burst(e.clientX, e.clientY, e.pointerType === 'mouse' ? 22 : 16));

  if (finePointer) {
    document.body.classList.add('has-cursor');
    const dot = $('.cursor-dot');
    const ring = $('.cursor-ring');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, lx = mx, ly = my;
    let visible = false;

    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px)`;
      if (!visible) { visible = true; rx = mx; ry = my; dot.style.opacity = ring.style.opacity = ''; }

      if (!reduceMotion) {
        const dist = Math.hypot(mx - lx, my - ly);
        const n = Math.min(4, Math.floor(dist / 9));
        for (let k = 0; k < n; k++) {
          const t = k / Math.max(1, n);
          spawn(lx + (mx - lx) * t, ly + (my - ly) * t, { speed: 0.6, size: 1.5 + Math.random() * 3.5, lift: 0.25 });
        }
        if (n) { lx = mx; ly = my; }
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => { visible = false; dot.style.opacity = ring.style.opacity = '0'; });

    const follow = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(follow);
    };
    follow();

    const HOVER = 'a, button, summary, .tilt, .pill, .path-step, .role-list li, .tl-item';
    document.addEventListener('mouseover', e => {
      const t = e.target;
      const isText = t.closest('input, textarea');
      ring.classList.toggle('text', !!isText);
      ring.classList.toggle('hover', !isText && !!t.closest(HOVER));
    });
    addEventListener('mousedown', () => ring.classList.add('down'));
    addEventListener('mouseup', () => ring.classList.remove('down'));
  }
})();
