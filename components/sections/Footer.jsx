import Logo from '../Logo';
import BookButton from '../BookButton';
import { SITE } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container foot-grid">
        <div>
          <a href="#top" className="brand"><Logo /><span className="wordmark">Habi<em>Labs</em></span></a>
          <p className="small">An AI-first software studio.<br />San Francisco, California.</p>
        </div>
        <div>
          <h5>Why us</h5>
          <a href="#believe">What we believe</a><a href="#story">Your story</a><a href="#why">Why Habi Labs</a>
        </div>
        <div>
          <h5>Internship</h5>
          <a href="#role">The role</a><a href="#training">Training</a><a href="#careers">Career path</a><a href="#faq">FAQ</a>
        </div>
        <div>
          <h5>Hiring</h5>
          <BookButton as="a" className="">Book with Carlo Roman</BookButton>
          <a href={SITE.calendlyUrl} target="_blank" rel="noopener">Calendly ↗</a>
        </div>
      </div>
      <div className="container foot-bottom">
        <span>© {new Date().getFullYear()} Habi Labs · <a href={SITE.url}>habi-labs.com</a> · All rights reserved.</span>
      </div>
    </footer>
  );
}
