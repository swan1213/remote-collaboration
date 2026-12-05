export const SITE = {
  name: 'Habi Labs',
  url: 'https://habi-labs.com',
  city: 'San Francisco, California',
  hiringManager: 'Carlo Roman',
  calendlyUrl: 'https://calendly.com/carlosromanism/30min',
};

export const CALENDLY_THEME = 'hide_gdpr_banner=1&background_color=ffffff&text_color=16131f&primary_color=7c3aed';

/** Open the Calendly popup (falls back to a new tab if the widget isn't loaded yet). */
export function openCalendly(prefill = {}) {
  if (typeof window === 'undefined') return;
  const url = `${SITE.calendlyUrl}?${CALENDLY_THEME}`;
  if (window.Calendly && typeof window.Calendly.initPopupWidget === 'function') {
    window.Calendly.initPopupWidget({ url, prefill });
  } else {
    const qs = new URLSearchParams();
    if (prefill.name) qs.set('name', prefill.name);
    if (prefill.email) qs.set('email', prefill.email);
    window.open(SITE.calendlyUrl + (qs.toString() ? `?${qs}` : ''), '_blank', 'noopener');
  }
}

/** Ask the sparkle layer for a celebratory burst. */
export function sparkleBurst(x, y, n = 28) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('sparkle-burst', { detail: { x, y, n } }));
}
