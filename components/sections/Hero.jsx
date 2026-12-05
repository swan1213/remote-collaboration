import { Fragment } from 'react';
import Split from '../Split';
import BookButton from '../BookButton';
import { photo } from '@/lib/photos';

const AVATARS = ['smileRed', 'colorfulMan', 'womanBlack', 'scarfMan'];
const MARQUEE = [
  ['text', 'AI is your opportunity'], ['img', 'joyWoman'],
  ['text', 'No degree required'], ['img', 'colorfulMan'],
  ['text', 'No experience needed'], ['img', 'hoodieGirl'],
  ['text', 'Learn by building'], ['img', 'olderMan'],
  ['text', 'Get hired'], ['img', 'midWoman'],
];

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="mesh" aria-hidden="true"><i className="m1" /><i className="m2" /><i className="m3" /><i className="m4" /></div>

        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="chip reveal"><span className="live" /> Now hiring AI Interns · No experience required</p>
            <Split as="h1" className="hero-title">
              AI won&apos;t replace you.<br />
              <span className="grad">It&apos;ll get you hired.</span>
            </Split>
            <p className="hero-sub reveal" style={{ '--d': '.45s' }}>
              Many people fear AI will leave them unemployed. We believe the opposite. AI is the reason someone with
              <strong> no special skills or tech background</strong> can now learn to build real software and start a real career.
            </p>
            <div className="hero-cta reveal" style={{ '--d': '.6s' }}>
              <BookButton className="btn btn-grad magnetic">
                Book a call with hiring
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </BookButton>
              <a href="#why" className="btn btn-glass magnetic">Why join us</a>
            </div>
            <div className="hero-proof reveal" style={{ '--d': '.75s' }}>
              <div className="avatars">
                {AVATARS.map(k => <img key={k} src={photo(k, 120, 120)} alt="" loading="eager" />)}
              </div>
              <p><b>Students, career-changers & total beginners</b><br />San Francisco office · Remote across the US</p>
            </div>
          </div>

          <div className="hero-stage reveal" style={{ '--d': '.15s' }}>
            <div className="stage-3d">
              <figure className="ph ph-main" data-depth=".4">
                <img src={photo('joyWoman', 760, 960)} alt="A young woman laughing with joy outdoors" loading="eager" />
              </figure>
              <figure className="ph ph-back" data-depth="-.5">
                <img src={photo('teamCoding', 600, 460)} alt="A diverse team building software together" loading="eager" />
              </figure>
              <figure className="ph ph-front" data-depth="1.1">
                <img src={photo('highFive', 520, 400)} alt="Two colleagues giving a high-five at the office" loading="eager" />
              </figure>

              <div className="glass-chip gc-1 floaty" data-depth="1.6"><span className="gi g-green">✓</span><div><b>Offer accepted</b><small>AI Intern · Habi Labs</small></div></div>
              <div className="glass-chip gc-2 floaty-2" data-depth="-1.2"><span className="gi g-violet">✦</span><div><b>AI assistant</b><small>“Your app is ready to test.”</small></div></div>
              <div className="glass-chip gc-3 floaty-3" data-depth="1.3"><span className="gi g-orange">🎓</span><div><b>No degree?</b><small>No problem.</small></div></div>
              <div className="ring-badge" data-depth="-.8" aria-hidden="true">
                <svg viewBox="0 0 200 200">
                  <defs><path id="rb" d="M100 100 m-72 0 a72 72 0 1 1 144 0 a72 72 0 1 1 -144 0" /></defs>
                  <text><textPath href="#rb">NO EXPERIENCE · NO PROBLEM · JUST CURIOSITY ·</textPath></text>
                </svg>
                <span>✦</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map(([t, v], i) => (
            <Fragment key={i}>
              {t === 'text' ? <span>{v}</span> : <img src={photo(v, 140, 140)} alt="" loading="lazy" />}
            </Fragment>
          ))}
        </div>
      </div>
    </>
  );
}
