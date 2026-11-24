import { useEffect, useState } from "react";
import { nav, site } from "../data/content";
import { useActiveSection, useScrolled } from "../hooks";
import { Wordmark } from "./ui";

export default function Header() {
  const scrolled = useScrolled();
  const active = useActiveSection(nav.map((n) => n.id));
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 900 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}${open ? " open" : ""}`} id="top">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label={`${site.name}, back to top`}>
          <Wordmark name={site.name} />
        </a>

        <nav className="main-nav" aria-label="Primary">
          <ul>
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} aria-current={active === item.id ? "true" : undefined}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#contact" className="btn btn-dark btn-sm header-cta">Book a call</a>

        <button
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div className="mobile-menu" id="mobile-menu" hidden={!open} onClick={(e) => e.target.closest("a") && setOpen(false)}>
        <ul className="container">
          {nav.map((item) => (
            <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>
          ))}
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </header>
  );
}
