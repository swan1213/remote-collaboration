import Split from '../Split';
import { photo } from '@/lib/photos';

const RING = [
  ['capMan', 'Working retail'],
  ['hoodieGirl', 'College student'],
  ['midWoman', 'Parent returning to work'],
  ['olderMan', 'Career changer at 50'],
  ['womanBlack', 'No college degree'],
  ['scarfMan', 'Recent grad, no offers'],
  ['colorfulMan', 'Never written code'],
  ['blondeWoman', 'Freelancer wanting stability'],
];

export default function People() {
  return (
    <section className="section people" id="who">
      <div className="container people-grid">
        <div>
          <p className="eyebrow reveal">Who we&apos;re looking for</p>
          <Split className="h2">No special skills. No tech background. <span className="grad">You belong here.</span></Split>
          <p className="lead reveal">
            We care about your attitude and potential more than your résumé. If you&apos;re curious, motivated and willing
            to learn, this could be you.
          </p>
          <ul className="traits reveal">
            <li>Curious & eager to learn</li><li>Self-motivated</li><li>Responsible</li>
            <li>Clear communicator</li><li>Loves trying new tools</li><li>Learns from mistakes</li>
          </ul>
          <p className="note reveal">No programming experience, AI experience, or computer science degree required.</p>
        </div>

        <div className="ring-stage reveal" aria-label="People of many backgrounds who could join" role="img">
          <div className="ring-3d">
            {RING.map(([k, label], i) => (
              <figure key={k} className="ring-card" style={{ '--i': i, '--n': RING.length }}>
                <img src={photo(k, 440, 560)} alt="" loading="lazy" />
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
          <div className="ring-floor" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
