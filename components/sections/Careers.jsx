import Split from '../Split';

const PATH = [
  ['g-violet', '👋', 'Introduce yourself', 'A 30-minute call with our hiring manager.'],
  ['g-pink', '🎓', 'AI Intern', 'Train, build and learn on real projects.'],
  ['g-orange', '📈', 'Grow & get evaluated', 'Show progress, ownership and impact.'],
  ['g-green', '🏆', 'Full-time engineer', 'Join our engineering team long-term.'],
];

const FAQ = [
  ['Isn’t AI going to replace jobs like this?', 'AI changes how software gets built, and it creates demand for people who can direct it, check its work and make products that truly help users. That’s the job we train you for.'],
  ['Do I really need zero coding experience?', 'Yes. No professional programming experience, AI experience or computer science degree is required. We care about curiosity, motivation and willingness to learn.'],
  ['Will I get training?', 'Yes. Training covers modern AI tools, effective prompting, basic software development concepts, building with AI, and testing and troubleshooting.'],
  ['Is it remote or in-person?', 'Both. Our office is in San Francisco and Bay Area candidates are especially welcome. Remote roles are available across the United States.'],
  ['Can the internship lead to a full-time job?', 'That’s the goal. Interns who show strong progress and responsibility may move into full-time engineering positions after completing the internship and a performance evaluation.'],
  ['How do I apply?', 'Book a 30-minute introduction call with our hiring manager, Carlo Roman, using the scheduler below.'],
];

export default function Careers() {
  return (
    <>
      <section className="section careers" id="careers">
        <div className="container">
          <p className="eyebrow reveal center">Career path</p>
          <Split className="h2 center">An internship that&apos;s <span className="grad">a starting point.</span></Split>
          <div className="path">
            <div className="path-line" aria-hidden="true"><span /></div>
            {PATH.map(([g, ico, h, p], i) => (
              <div className="path-step glass reveal" key={h} style={{ '--d': `${i * 0.12}s` }}>
                <span className={`gi gi-lg ${g}`}>{ico}</span>
                <span className="ps-num">Step {i + 1}</span>
                <h4>{h}</h4>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq" id="faq">
        <div className="container faq-grid">
          <div>
            <p className="eyebrow reveal">Questions</p>
            <Split className="h2">Good to <span className="grad">know.</span></Split>
          </div>
          <div className="faq-list">
            {FAQ.map(([q, a]) => (
              <details className="reveal" key={q}>
                <summary>{q}<i /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
