import Split from '../Split';
import { photo } from '@/lib/photos';
import USMap from '../USMap';


export default function Office() {
  return (
    <section className="section office" id="office">
      <div className="container">
        <p className="eyebrow reveal">Where you&apos;ll work</p>
        <Split className="h2">Based in <span className="grad">San Francisco.</span> Hiring across the US.</Split>

        <div className="office-grid">
          <article className="office-photo reveal">
            <img src={photo('goldenGateSunset', 1500, 900)} alt="The Golden Gate Bridge in San Francisco at sunset" loading="lazy" />
            <div className="office-glass glass">
              <span className="pill-grad">HQ · In person</span>
              <h3>San Francisco, California</h3>
              <p>Bay Area candidates are especially welcome. We value people who can come in when in-person collaboration is needed.</p>
            </div>
          </article>

          <article className="office-card glass tilt reveal" style={{ '--d': '.12s' }}>
            <div className="us-map-wrap"><USMap /></div>
            <span className="pill-grad pg-green">Remote · Nationwide</span>
            <h3>Anywhere in the United States</h3>
            <p>Remote opportunities are open to qualified, motivated candidates across the US.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
