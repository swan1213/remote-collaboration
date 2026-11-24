import { nav, photoCredits, site } from "../data/content";
import { Wordmark } from "./ui";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div>
          <Wordmark name={site.name} />
          <p className="footer-address">{site.office}<br />Philippines</p>
        </div>
        <div>
          <p className="footer-head">Contact</p>
          <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
          <p><a href={site.bookingUrl} target="_blank" rel="noopener noreferrer">Book a call</a></p>
        </div>
        <nav aria-label="Footer">
          <p className="footer-head">On this page</p>
          <ul>
            {nav.map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}
            <li><a href="#partners">Partners</a></li>
          </ul>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {site.legalName}</p>
        <p className="credits">
          Photos via Wikimedia Commons:{" "}
          {photoCredits.map((c, i) => (
            <span key={c.source}>
              <a href={c.source} target="_blank" rel="noopener noreferrer">{c.what}</a> by {c.author}, <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer">{c.license}</a>
              {i < photoCredits.length - 1 ? "; " : "."}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
