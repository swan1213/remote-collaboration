'use client';

import { useState } from 'react';
import { openCalendly } from '@/lib/site';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Name + email → opens Calendly with those fields prefilled. */
export default function QuickBook() {
  const [errors, setErrors] = useState({ name: false, email: false });

  const onSubmit = e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const next = { name: !name, email: !EMAIL_RE.test(email) };
    setErrors(next);
    if (next.name || next.email) return;
    openCalendly({ name, email });
  };

  return (
    <form className="quick-book" onSubmit={onSubmit} noValidate>
      <p className="qb-title">Quick book</p>
      <label>
        <span>Your name</span>
        <input
          type="text" name="name" autoComplete="name" placeholder="Jane Doe" required
          className={errors.name ? 'invalid' : undefined} aria-invalid={errors.name}
        />
      </label>
      <label>
        <span>Email</span>
        <input
          type="email" name="email" autoComplete="email" placeholder="jane@email.com" required
          className={errors.email ? 'invalid' : undefined} aria-invalid={errors.email}
        />
      </label>
      <button type="submit" className="btn btn-primary magnetic full">Choose a time →</button>
      <small className="qb-hint">Opens Carlo&apos;s calendar with your details filled in.</small>
    </form>
  );
}
