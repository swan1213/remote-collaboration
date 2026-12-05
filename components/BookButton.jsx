'use client';

import { openCalendly } from '@/lib/site';

/** Any element that opens Carlo Roman's Calendly popup. */
export default function BookButton({ as: Tag = 'button', className = 'btn btn-primary magnetic', children, ...rest }) {
  const onClick = e => {
    e.preventDefault();
    openCalendly();
  };
  const extra = Tag === 'a' ? { href: '#book' } : { type: 'button' };
  return (
    <Tag className={className} onClick={onClick} {...extra} {...rest}>
      {children}
    </Tag>
  );
}
