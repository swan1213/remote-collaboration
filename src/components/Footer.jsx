import { site } from "../data/content";
import { BrandMark, FlagDots } from "./ui";

const columns = [
  { title: "Studio", links: [["News", "#news"], ["Services", "#services"], ["Process", "#process"], ["Team", "#team"]] },
  { title: "Company", links: [["Why us", "#why-us"], ["Partnership", "#partnership"], ["Profile", "#company"], ["FAQ", "#faq"]] },
  { title: "Connect", links: [["Contact us", "#contact"], ["LinkedIn", site.social.linkedin], ["GitHub", site.social.github], ["Facebook", site.social.facebook]] },
];

export default function Footer() {
  const [first, second] = site.name.split(" ");
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#top" className="brand light" aria-label={`${site.name} home`}>
            <BrandMark variant="gold" />
            <span className="brand-name">{first}<span>{second}</span></span>
          </a>
          <p>{site.tagline}</p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          {columns.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
            </div>
          ))}
        </nav>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {site.legalName} All rights reserved.</p>
        <p className="made-in"><FlagDots /> Proudly built in Manila, Philippines</p>
      </div>
    </footer>
  );
}
