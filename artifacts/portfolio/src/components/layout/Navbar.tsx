import { useState, useEffect, useRef } from "react";
import { useTranslatedContent } from "@/context/ContentContext";
import { useLanguage, LANGUAGES, type Lang } from "@/context/LanguageContext";

export function Navbar() {
  const content = useTranslatedContent();
  const { navbar } = content;
  const { lang, setLang } = useLanguage();
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinksRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const navAnchors = navLinksRef.current?.querySelectorAll("a");

    const activateNav = () => {
      let current = "";
      sections.forEach((section) => {
        const el = section as HTMLElement;
        const sectionTop = el.offsetTop - 150;
        const sectionHeight = el.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
          current = section.getAttribute("id") || "";
        }
      });
      setActiveSection(current);
      navAnchors?.forEach((a) => {
        a.classList.remove("active");
        if (a.getAttribute("href") === `#${current}`) {
          a.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", activateNav);
    activateNav();
    return () => window.removeEventListener("scroll", activateNav);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
    if (navLinksRef.current) navLinksRef.current.classList.remove("open");
  };

  const toggleMenu = () => {
    setMenuOpen((v) => !v);
    if (navLinksRef.current) navLinksRef.current.classList.toggle("open");
  };

  return (
    <div className="navbar-wrap">
      <nav className="navbar glass" style={{ position: "relative" }}>
        <a href="#home" className="logo">
          <span className="logo-mark">{navbar.logoMark}</span>
          <span>{navbar.logoText}</span>
        </a>

        <ul className="nav-links glass" id="navLinks" ref={navLinksRef}>
          {navbar.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={activeSection === link.href.replace("#", "") ? "active" : ""}
                onClick={handleLinkClick}
                data-testid={`link-nav-${link.href.replace("#", "")}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="lang-switcher">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                className={`lang-btn${lang === l.code ? " active" : ""}`}
                onClick={() => setLang(l.code as Lang)}
                data-testid={`button-lang-${l.code}`}
                title={l.native}
              >
                {l.label}
              </button>
            ))}
          </div>

          {navbar.ctaLabel && (
            <a href="#contact" className="btn btn-primary navbar-cta" data-testid="link-nav-cta">
              {navbar.ctaLabel}
            </a>
          )}
        </div>

        <button
          className="menu-btn"
          id="menuBtn"
          aria-label="Open menu"
          onClick={toggleMenu}
          data-testid="button-mobile-menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>
    </div>
  );
}
