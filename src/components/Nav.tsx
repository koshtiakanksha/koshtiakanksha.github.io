import { useEffect, useState } from "react";
import { Menu, Moon, Sun, SlidersHorizontal, X } from "lucide-react";
import { usePersonalization } from "../context/PersonalizationContext";

const links = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "testimonials", label: "Kind Words" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const { theme, toggleTheme, openEntry } = usePersonalization();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#top" className="nav-logo" aria-label="Akanksha Koshti, home">
          <span className="nav-logo-mark">AK</span>
          <span className="nav-logo-text">Akanksha Koshti</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="nav-link">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="nav-icon-btn" onClick={openEntry} aria-label="Personalize this portfolio" title="Personalize">
            <SlidersHorizontal size={18} />
          </button>
          <button
            className="nav-icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title="Toggle theme"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <a href="#contact" className="btn btn-primary nav-cta">Get in touch</a>
          <button
            className="nav-icon-btn nav-burger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="nav-mobile">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="nav-mobile-link" onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-accent" onClick={() => setMenuOpen(false)}>Get in touch</a>
        </div>
      )}
    </header>
  );
}
