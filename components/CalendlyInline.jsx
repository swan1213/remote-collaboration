'use client';

import { useEffect, useRef, useState } from 'react';
import { SITE, CALENDLY_THEME, sparkleBurst } from '@/lib/site';

/** Embedded Calendly scheduler, initialised once the widget script is ready. */
export default function CalendlyInline() {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    let tries = 0;
    let timer = 0;
    const init = () => {
      if (window.Calendly?.initInlineWidget) {
        el.innerHTML = '';
        window.Calendly.initInlineWidget({ url: `${SITE.calendlyUrl}?${CALENDLY_THEME}`, parentElement: el });
      } else if (tries++ < 50) {
        timer = window.setTimeout(init, 200);
      } else {
        setFailed(true);
      }
    };
    init();

    // Celebrate a completed booking
    const onMessage = e => {
      if (typeof e.origin === 'string' && e.origin.includes('calendly.com') && e.data?.event === 'calendly.event_scheduled') {
        sparkleBurst(window.innerWidth / 2, window.innerHeight / 2, 120);
      }
    };
    window.addEventListener('message', onMessage);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('message', onMessage);
    };
  }, []);

  return (
    <>
      <div className="calendly-frame">
        <div ref={ref} style={{ minWidth: 300, height: 720 }} />
        {failed && (
          <p className="cal-fallback" style={{ padding: 40 }}>
            The scheduler couldn&apos;t load here. <a href={SITE.calendlyUrl} target="_blank" rel="noopener">Book on Calendly ↗</a>
          </p>
        )}
      </div>
      <p className="cal-fallback">
        Calendar not loading? <a href={SITE.calendlyUrl} target="_blank" rel="noopener">Open it in a new tab ↗</a>
      </p>
    </>
  );
}
