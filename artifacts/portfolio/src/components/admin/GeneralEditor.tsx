import { useState } from "react";
import { useContent } from "@/context/ContentContext";
import type { Lang } from "@/context/LanguageContext";

export function GeneralEditor({ lang }: { lang: Lang }) {
  const { allContent, updateSection, resetToDefault, exportJSON, importJSON } = useContent();
  const [form, setForm] = useState(allContent[lang].general);
  const [saved, setSaved] = useState(false);
  const [importError, setImportError] = useState("");

  const handleSave = () => {
    updateSection(lang, "general", form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleExport = () => {
    const json = exportJSON();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-multilang-content.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const json = ev.target?.result as string;
        const ok = importJSON(json);
        if (!ok) setImportError("Invalid JSON file");
        else { setImportError(""); setSaved(true); setTimeout(() => setSaved(false), 2000); }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleReset = () => {
    if (window.confirm("Reset ALL content (all languages) to default? This cannot be undone.")) {
      resetToDefault();
    }
  };

  const fields: { key: keyof typeof form; label: string; type?: string }[] = [
    { key: "siteTitle", label: "Site Title" },
    { key: "metaDescription", label: "Meta Description" },
    { key: "primaryColor", label: "Primary Color", type: "color" },
    { key: "secondaryColor", label: "Secondary Color", type: "color" },
    { key: "accentColor", label: "Accent Color", type: "color" },
    { key: "bgColor", label: "Background Color", type: "color" },
    { key: "textColor", label: "Text Color", type: "color" },
  ];

  const visibility = allContent[lang].visibility;

  const handleVisibilityChange = (section: keyof typeof visibility) => {
    updateSection(lang, "visibility", { ...visibility, [section]: !visibility[section] });
  };

  return (
    <div className="admin-panel">
      <h2>General Settings</h2>
      <div className="admin-grid-2">
        {fields.map((f) => (
          <div className="admin-field" key={f.key}>
            <label>{f.label}</label>
            {f.type === "color" ? (
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <input
                  type="color"
                  value={form[f.key]}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  style={{ width: 44, height: 38, borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)", cursor: "pointer", background: "none" }}
                />
                <input
                  className="admin-input"
                  type="text"
                  value={form[f.key]}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  style={{ flex: 1 }}
                />
              </div>
            ) : (
              <input
                className="admin-input"
                type="text"
                value={form[f.key]}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
              />
            )}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
        <button className="admin-save-btn" onClick={handleSave}>Save Settings</button>
        {saved && <span className="admin-success-msg">✓ Saved!</span>}
      </div>

      <div style={{ marginTop: 32 }}>
        <h3>Section Visibility</h3>
        {(Object.keys(visibility) as (keyof typeof visibility)[]).map((section) => (
          <div key={section} className="admin-toggle">
            <input
              type="checkbox"
              id={`vis-${section}-${lang}`}
              checked={visibility[section]}
              onChange={() => handleVisibilityChange(section)}
            />
            <label htmlFor={`vis-${section}-${lang}`} style={{ textTransform: "capitalize" }}>
              Show {section} section
            </label>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 32 }}>
        <h3>Data Management (All Languages)</h3>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 12 }}>
          <button className="admin-btn-secondary" onClick={handleExport}>Export JSON</button>
          <button className="admin-btn-secondary" onClick={handleImport}>Import JSON</button>
          <button className="admin-btn-danger" onClick={handleReset}>Reset All to Default</button>
        </div>
        {importError && <p style={{ color: "#ef4444", marginTop: 8, fontSize: "0.9rem" }}>{importError}</p>}
      </div>
    </div>
  );
}
