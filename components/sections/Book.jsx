import Split from '../Split';
import BookButton from '../BookButton';
import QuickBook from '../QuickBook';
import CalendlyInline from '../CalendlyInline';
import { photo } from '@/lib/photos';

export default function Book() {
  return (
    <>
      <section className="section book" id="book">
        <div className="container">
          <p className="eyebrow reveal center">Start your journey</p>
          <Split className="h2 center">Ready? <span className="grad">Let&apos;s talk.</span></Split>
          <p className="lead center narrow reveal">You don&apos;t need an impressive background to introduce yourself. Pick a time and we&apos;ll take it from there.</p>

          <div className="book-grid">
            <aside className="mgr-card glass reveal">
              <div className="mgr-top">
                <div className="avatar"><span>CR</span></div>
                <div>
                  <h3>Carlo Roman</h3>
                  <p className="role-label">Hiring Manager · Habi Labs</p>
                </div>
              </div>
              <ul className="mgr-meta">
                <li><span className="gi g-violet">⏱</span>30-minute intro call</li>
                <li><span className="gi g-pink">🎥</span>Online video meeting</li>
                <li><span className="gi g-orange">📍</span>San Francisco · Remote US</li>
                <li><span className="gi g-green">☕</span>Relaxed. No technical test.</li>
              </ul>
              <QuickBook />
            </aside>

            <div className="calendly-shell reveal" style={{ '--d': '.1s' }}>
              <CalendlyInline />
            </div>
          </div>
        </div>
      </section>

      <section className="final">
        <div className="container">
          <div className="final-card">
            <img className="final-bg" src={photo('teamOffice', 1800, 900)} alt="" loading="lazy" />
            <div className="final-inner">
              <Split className="mega">AI isn&apos;t the end of your career.<br /><span className="grad-light">It&apos;s the start.</span></Split>
              <p className="reveal">Start with curiosity. Learn to work with AI. Turn your ideas into reality.</p>
              <div className="reveal"><BookButton className="btn btn-white btn-lg magnetic">Book your intro call →</BookButton></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
