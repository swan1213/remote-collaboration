import { useEffect, useState } from "react";
import { nav, mobileNav, site } from "../data/content";
import { formatTime, useActiveSection, useNow, useScrolled } from "../hooks";
import { BrandMark } from "./ui";

export default function Header() {
  const scrolled = useScrolled();
  const active = useActiveSection(nav.map((n) => n.id));
  const now = useNow();
  const [open, setOpen] = useState(false);

  // close menu on Escape / when resizing to desktop
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 1100 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const [first, second] = site.name.split(" ");

  return (
    <header className={`site-header${scrolled || open ? " scrolled" : ""}`} id="top">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label={`${site.name} home`}>
          <BrandMark />
          <span className="brand-name">{first}<span>{second}</span></span>
        </a>

        <nav className="main-nav" aria-label="Primary">
          <ul>
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={active === item.id ? "active" : undefined}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <span className="live-clock" title="Current time in Manila">
            <span className="dot" aria-hidden="true"></span>
            Manila <strong>{formatTime(now, "Asia/Manila")}</strong>
          </span>
          <a href="#contact" className="btn btn-gold btn-sm">Contact us</a>
          <button
            className="nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span></span><span></span>
          </button>
        </div>
      </div>

      <div className="mobile-menu" id="mobile-menu" hidden={!open} onClick={(e) => e.target.closest("a") && setOpen(false)}>
        <ul>
          {mobileNav.map((item) => (
            <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>
          ))}
          <li><a href="#contact" className="btn btn-gold">Contact us</a></li>
        </ul>
      </div>
    </header>
  );
}
