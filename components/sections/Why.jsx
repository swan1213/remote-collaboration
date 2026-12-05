import Split from '../Split';
import BookButton from '../BookButton';
import { photo } from '@/lib/photos';

const REASONS = [
  { g: 'card-violet', img: 'womanBlack', alt: 'Confident young woman', h: 'We hire for potential, not résumés.', p: 'No CS degree, no portfolio, no prior AI experience needed. If you’re curious and willing to learn, we want to meet you.', pills: ['No degree filter', 'No experience filter'] },
  { g: 'card-pink', img: 'learningGroup', alt: 'People learning together on laptops', h: 'Trained from absolute zero.', p: 'AI tools, prompting, software basics, testing and troubleshooting, taught step by step by people who’ve done it.', pills: ['Hands-on training', 'Mentorship'] },
  { g: 'card-orange', img: 'pairCoding', alt: 'Two people coding together', h: 'Real projects, early.', p: 'You build things people actually use, not toy exercises. Your portfolio grows with every project.', pills: ['Real products', 'Real portfolio'] },
  { g: 'card-blue', img: 'handshake', alt: 'A handshake sealing a job offer', h: 'A real path to full-time.', p: 'Interns who show strong progress can move into full-time engineering roles after a performance review.', pills: ['Full-time track', 'Career growth'] },
  { g: 'card-green', img: 'brainstorm', alt: 'A team brainstorming with sticky notes', h: 'We’ve already done this.', p: 'We’ve brought people with little or no experience into our team and watched them become capable AI-assisted developers.', pills: ['Proven approach', 'Supportive team'] },
];

const COMPARE = [
  ['Computer science degree', 'Usually required', 'Not required'],
  ['Years of experience', 'Often 2–5 years', 'Zero is fine'],
  ['Training from scratch', 'Rare', 'Built in'],
  ['Building with AI', 'Learn on your own', 'Core of the job'],
  ['Path to full-time', 'Unclear', 'Based on your progress'],
];

export default function Why() {
  return (
    <section className="section why" id="why">
      <div className="container">
        <div className="why-head">
          <p className="eyebrow reveal">Why join us</p>
          <Split className="h2">Why join <span className="grad">Habi Labs?</span></Split>
          <p className="lead reveal">We don&apos;t just say “no experience needed.” Our whole hiring and training model is built around it.</p>
        </div>

        <div className="stack">
          {REASONS.map((r, i) => (
            <article className={`stack-card ${r.g}`} key={r.h} style={{ '--i': i }}>
              <div className="sc-text">
                <span className="sc-n">0{i + 1}</span>
                <h3>{r.h}</h3>
                <p>{r.p}</p>
                <div className="sc-pills">{r.pills.map(p => <span key={p}>✓ {p}</span>)}</div>
              </div>
              <figure className="sc-photo"><img src={photo(r.img, 900, 700)} alt={r.alt} loading="lazy" /></figure>
            </article>
          ))}
        </div>

        <div className="compare glass reveal">
          <div className="cmp-row cmp-head"><span /><span>Typical tech hiring</span><span className="us">Habi Labs</span></div>
          {COMPARE.map(([k, a, b]) => (
            <div className="cmp-row" key={k}><span>{k}</span><span className="them">{a}</span><span className="us">✓ {b}</span></div>
          ))}
        </div>

        <div className="center reveal" style={{ marginTop: 44 }}>
          <BookButton className="btn btn-grad btn-lg magnetic">I want in. Book a call →</BookButton>
        </div>
      </div>
    </section>
  );
}
