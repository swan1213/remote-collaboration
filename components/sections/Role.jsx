import Split from '../Split';
import Laptop3D from '../Laptop3D';

const TASKS = [
  ['g-violet', '🛠️', 'Build with AI tools', 'Develop websites, apps and software with AI.'],
  ['g-pink', '💬', 'Communicate requirements', 'Describe what you want clearly and precisely.'],
  ['g-orange', '🔍', 'Review, test & improve', 'Check AI-generated code and make it better.'],
  ['g-blue', '⚡', 'Explore automation', 'Experiment with AI apps and workflow automation.'],
  ['g-green', '🤝', 'Collaborate', 'Share ideas and learn with your teammates.'],
  ['g-violet', '📈', 'Grow ownership', 'Take on real tasks as your skills grow.'],
];

const TRAINING = ['Understand AI tools', 'Prompt with precision', 'Software foundations', 'Build with AI', 'Test & troubleshoot', 'Join real projects'];

export default function Role() {
  return (
    <section className="section role" id="role">
      <div className="container">
        <p className="eyebrow reveal">The role · AI Intern</p>
        <Split className="h2">Describe it. Guide AI. <span className="grad">Ship it.</span></Split>

        <div className="role-grid">
          <div className="reveal"><Laptop3D /></div>
          <div className="tasks">
            {TASKS.map(([g, ico, h, p], i) => (
              <div className="task glass reveal" key={h} style={{ '--d': `${i * 0.06}s` }}>
                <span className={`gi ${g}`}>{ico}</span>
                <div><h4>{h}</h4><p>{p}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="training reveal" id="training">
          <div className="training-head">
            <h3>Your training path</h3>
            <p>From absolute beginner to confident builder.</p>
          </div>
          <ol className="steps">
            {TRAINING.map((t, i) => <li key={t}><span>{i + 1}</span>{t}</li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}
