'use client';

import { useEffect, useState } from 'react';

const SCRIPT = [
  { who: 'you', text: 'Build a booking page for a dog-walking business 🐶' },
  { who: 'ai', text: "Done! Here's a page with a calendar, prices and a contact form.", preview: true },
  { who: 'you', text: 'Make the button bigger and add a reviews section.' },
  { who: 'ai', text: 'Updated ✓ Want me to write tests for the form too?' },
  { who: 'done', text: 'You reviewed it, tested it and shipped it 🚀' },
];

/** A realistic laptop in perspective, playing a short "build with AI" conversation. */
export default function Laptop3D() {
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStep(SCRIPT.length); return; }
    const id = window.setInterval(() => setStep(s => (s >= SCRIPT.length + 2 ? 1 : s + 1)), 1700);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="laptop-stage" aria-label="Example: building a web page by chatting with AI" role="img">
      <div className="laptop">
        <div className="lid">
          <div className="screen">
            <div className="screen-bar"><i /><i /><i /><span>Habi Labs · AI workspace</span></div>
            <div className="chat">
              {SCRIPT.slice(0, Math.min(step, SCRIPT.length)).map((m, i) => (
                <div key={i} className={`msg msg-${m.who}`}>
                  {m.who === 'ai' && <b className="ai-badge">✦ AI</b>}
                  <p>{m.text}</p>
                  {m.preview && (
                    <div className="mini-preview" aria-hidden="true">
                      <span className="mp-hero" /><span className="mp-row"><i /><i /><i /></span><span className="mp-btn" />
                    </div>
                  )}
                </div>
              ))}
              {step < SCRIPT.length && <div className="typing" aria-hidden="true"><i /><i /><i /></div>}
            </div>
          </div>
        </div>
        <div className="base"><span /></div>
      </div>
      <div className="laptop-shadow" />
    </div>
  );
}
