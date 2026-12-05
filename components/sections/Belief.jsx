import Split from '../Split';
import BeforeAfter from '../BeforeAfter';
import { photo } from '@/lib/photos';

const TRUTHS = [
  { ico: '🤝', grad: 'g-violet', h: 'Companies need people who can work with AI', p: 'AI is powerful, but someone has to guide it, check its work and make the product actually useful. That someone can be you.' },
  { ico: '🚪', grad: 'g-pink', h: 'AI lowers the barrier to entry', p: 'You no longer need years of memorizing programming languages. You need clear thinking, curiosity and the will to learn. We teach the rest.' },
  { ico: '🧠', grad: 'g-orange', h: 'Your judgment can’t be automated', p: 'Testing, spotting mistakes and understanding what people need are human skills, and they’re exactly what we hire and train for.' },
];

export default function Belief() {
  return (
    <section className="section belief" id="believe">
      <div className="container">
        <div className="belief-head">
          <div>
            <p className="eyebrow reveal">The big question</p>
            <Split className="h2">Some say AI will make you <span className="strike">unemployed.</span><br /><span className="grad">We say it&apos;s your way in.</span></Split>
          </div>
          <p className="lead reveal">
            Headlines talk about AI replacing workers. What they miss: AI has made building software learnable for almost anyone.
            Drag the slider and see the difference between fear and opportunity.
          </p>
        </div>

        <div className="reveal">
          <BeforeAfter
            before={{ src: photo('hoodieStress', 1400, 760), alt: 'A stressed man covering his face, surrounded by boxes' }}
            after={{ src: photo('learningGroup', 1400, 760), alt: 'Young people smiling while learning together on laptops' }}
            beforeLabel="The fear: “AI will take my job.”"
            afterLabel="The truth: AI is how you get hired."
          />
        </div>

        <div className="truths">
          {TRUTHS.map((t, i) => (
            <article className="truth glass tilt reveal" key={t.h} style={{ '--d': `${i * 0.1}s` }}>
              <span className={`gi gi-lg ${t.grad}`}>{t.ico}</span>
              <h3>{t.h}</h3>
              <p>{t.p}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
