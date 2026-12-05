import HScroll from '../HScroll';
import { photo } from '@/lib/photos';

const PANELS = [
  {
    n: '01', tag: 'Stuck', tone: 'tone-grey', img: 'pencilStress', alt: 'A stressed young woman at her laptop',
    h: 'Sending applications. Hearing nothing.',
    p: 'Every job asks for experience you can’t get without a job. Bills keep coming, and everyone says AI is making it worse.',
    chips: ['✗ Application rejected', '“3–5 years experience required”'],
  },
  {
    n: '02', tag: 'No background', tone: 'tone-orange', img: 'cashier', alt: 'A worker serving a customer at a shop counter',
    h: 'No degree. No coding. No connections.',
    p: 'Maybe you work retail, drive for an app, care for family, or just graduated. None of that disqualifies you here.',
    chips: ['✓ No CS degree needed', '✓ No prior experience'],
  },
  {
    n: '03', tag: 'Learning', tone: 'tone-violet', img: 'teamCoding', alt: 'A diverse team learning to build software together',
    h: 'Learning to build software with AI.',
    p: 'We train you from zero: describe what you want, guide AI, review and test the result, and grow on real projects.',
    chips: ['✦ AI pair-programmer', '💬 Mentors by your side'],
  },
  {
    n: '04', tag: 'Hired', tone: 'tone-green', img: 'highFive', pos: '50% 12%', alt: 'Two colleagues celebrating with a high-five',
    h: 'Hired, earning, and building a career.',
    p: 'Show progress and the internship can become a full-time engineering role, with a real income and a future in tech.',
    chips: ['🎉 Full-time offer', '📈 Career growth'],
  },
];

export default function Story() {
  return (
    <section className="story" id="story">
      <div className="container story-intro">
        <p className="eyebrow reveal">Your story could look like this</p>
        <h2 className="h2 reveal">From <span className="strike-soft">stuck</span> to <span className="grad">hired.</span></h2>
      </div>
      <HScroll panels={PANELS.length}>
        {PANELS.map(x => (
          <article className={`panel ${x.tone}`} key={x.n}>
            <figure className="panel-photo">
              <img src={photo(x.img, 1100, x.pos ? undefined : 1300)} alt={x.alt} loading="lazy" style={x.pos ? { objectPosition: x.pos } : undefined} />
              <div className="panel-chips">
                {x.chips.map(c => <span key={c} className="glass-pill">{c}</span>)}
              </div>
            </figure>
            <div className="panel-text">
              <span className="panel-n">{x.n}</span>
              <span className="panel-tag">{x.tag}</span>
              <h3>{x.h}</h3>
              <p>{x.p}</p>
            </div>
          </article>
        ))}
      </HScroll>
    </section>
  );
}
