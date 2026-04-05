import { useState } from "react";
import { useLocation } from "wouter";
import { GeneralEditor } from "@/components/admin/GeneralEditor";
import { NavbarEditor } from "@/components/admin/NavbarEditor";
import { HeroEditor } from "@/components/admin/HeroEditor";
import { AboutEditor } from "@/components/admin/AboutEditor";
import { ProjectsEditor } from "@/components/admin/ProjectsEditor";
import { SkillsEditor } from "@/components/admin/SkillsEditor";
import { ProcessEditor } from "@/components/admin/ProcessEditor";
import { ContactEditor } from "@/components/admin/ContactEditor";
import { FooterEditor } from "@/components/admin/FooterEditor";
import { LANGUAGES, type Lang } from "@/context/LanguageContext";

type Section = "general" | "navbar" | "hero" | "about" | "projects" | "skills" | "process" | "contact" | "footer";

const NAV_ITEMS: { id: Section; label: string; icon: string }[] = [
  { id: "general", label: "General Settings", icon: "⚙️" },
  { id: "navbar", label: "Navbar", icon: "🔗" },
  { id: "hero", label: "Hero", icon: "🏠" },
  { id: "about", label: "About", icon: "👤" },
  { id: "projects", label: "Projects", icon: "💼" },
  { id: "skills", label: "Skills", icon: "🛠️" },
  { id: "process", label: "Process", icon: "🔄" },
  { id: "contact", label: "Contact", icon: "✉️" },
  { id: "footer", label: "Footer", icon: "📄" },
];

function SectionPanel({ section, lang }: { section: Section; lang: Lang }) {
  switch (section) {
    case "general": return <GeneralEditor lang={lang} />;
    case "navbar": return <NavbarEditor lang={lang} />;
    case "hero": return <HeroEditor lang={lang} />;
    case "about": return <AboutEditor lang={lang} />;
    case "projects": return <ProjectsEditor lang={lang} />;
    case "skills": return <SkillsEditor lang={lang} />;
    case "process": return <ProcessEditor lang={lang} />;
    case "contact": return <ContactEditor lang={lang} />;
    case "footer": return <FooterEditor lang={lang} />;
  }
}

const LANG_FLAG: Record<Lang, string> = { en: "🇬🇧", fr: "🇫🇷", ar: "🇩🇿" };

export function AdminDashboard() {
  const [, navigate] = useLocation();
  const [activeSection, setActiveSection] = useState<Section>("general");
  const [adminLang, setAdminLang] = useState<Lang>("en");

  const handleLogout = () => {
    sessionStorage.removeItem("isAdminAuthed");
    navigate("/admin/login");
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <div className="admin-sidebar-title">
            <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg, var(--primary), var(--secondary))", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: "0.95rem", color: "white", flexShrink: 0 }}>
              A
            </div>
            Portfolio Admin
          </div>
          <div style={{ marginTop: 8, color: "var(--muted)", fontSize: "0.82rem" }}>Content Management</div>
        </div>

        <nav className="admin-nav">
          {NAV_ITEMS.map((item) => (
            <button key={item.id} className={`admin-nav-item ${activeSection === item.id ? "active" : ""}`} onClick={() => setActiveSection(item.id)}>
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div style={{ padding: "16px 12px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <a href="/" target="_blank" rel="noopener noreferrer" className="admin-nav-item" style={{ display: "flex", textDecoration: "none", marginBottom: 4 }}>
            <span>🌐</span>
            View Portfolio
          </a>
          <button className="admin-nav-item" style={{ color: "#ef4444" }} onClick={handleLogout}>
            <span>🚪</span>
            Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <h1 style={{ fontSize: "1.6rem", fontWeight: 800, letterSpacing: "-0.03em" }}>
                {NAV_ITEMS.find((n) => n.id === activeSection)?.label}
              </h1>
              <p style={{ color: "var(--muted)", marginTop: 4, fontSize: "0.95rem" }}>
                Edit content for this section and save changes.
              </p>
            </div>

            <div style={{ display: "flex", gap: 6, background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: 4, border: "1px solid rgba(255,255,255,0.08)" }}>
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setAdminLang(l.code as Lang)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "8px 14px",
                    borderRadius: 9,
                    border: "none",
                    cursor: "pointer",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    transition: "all 0.2s",
                    background: adminLang === l.code ? "linear-gradient(135deg, var(--primary), var(--secondary))" : "transparent",
                    color: adminLang === l.code ? "white" : "var(--muted)",
                  }}
                  data-testid={`button-admin-lang-${l.code}`}
                >
                  <span>{LANG_FLAG[l.code as Lang]}</span>
                  {l.native}
                </button>
              ))}
            </div>
          </div>
        </div>

        <SectionPanel key={adminLang} section={activeSection} lang={adminLang} />
      </main>
    </div>
  );
}
