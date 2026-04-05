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

type Section =
  | "general"
  | "navbar"
  | "hero"
  | "about"
  | "projects"
  | "skills"
  | "process"
  | "contact"
  | "footer";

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

function SectionPanel({ section }: { section: Section }) {
  switch (section) {
    case "general": return <GeneralEditor />;
    case "navbar": return <NavbarEditor />;
    case "hero": return <HeroEditor />;
    case "about": return <AboutEditor />;
    case "projects": return <ProjectsEditor />;
    case "skills": return <SkillsEditor />;
    case "process": return <ProcessEditor />;
    case "contact": return <ContactEditor />;
    case "footer": return <FooterEditor />;
  }
}

export function AdminDashboard() {
  const [, navigate] = useLocation();
  const [activeSection, setActiveSection] = useState<Section>("general");

  const handleLogout = () => {
    sessionStorage.removeItem("isAdminAuthed");
    navigate("/admin/login");
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <div className="admin-sidebar-title">
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: "linear-gradient(135deg, var(--primary), var(--secondary))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
                fontSize: "0.95rem",
                color: "white",
                flexShrink: 0,
              }}
            >
              A
            </div>
            Portfolio Admin
          </div>
          <div style={{ marginTop: 8, color: "var(--muted)", fontSize: "0.82rem" }}>
            Content Management
          </div>
        </div>

        <nav className="admin-nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`admin-nav-item ${activeSection === item.id ? "active" : ""}`}
              onClick={() => setActiveSection(item.id)}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div style={{ padding: "16px 12px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="admin-nav-item"
            style={{ display: "flex", textDecoration: "none", marginBottom: 4 }}
          >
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
          <h1 style={{ fontSize: "1.6rem", fontWeight: 800, letterSpacing: "-0.03em" }}>
            {NAV_ITEMS.find((n) => n.id === activeSection)?.label}
          </h1>
          <p style={{ color: "var(--muted)", marginTop: 4, fontSize: "0.95rem" }}>
            Edit content for this section and save changes.
          </p>
        </div>

        <SectionPanel section={activeSection} />
      </main>
    </div>
  );
}
