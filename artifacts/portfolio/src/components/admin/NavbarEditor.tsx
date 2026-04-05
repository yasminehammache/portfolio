import { useState } from "react";
import { useContent } from "@/context/ContentContext";

export function NavbarEditor() {
  const { content, updateSection } = useContent();
  const [form, setForm] = useState(content.navbar);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateSection("navbar", form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateLink = (index: number, field: "label" | "href", value: string) => {
    const newLinks = form.links.map((l, i) => i === index ? { ...l, [field]: value } : l);
    setForm({ ...form, links: newLinks });
  };

  const addLink = () => {
    setForm({ ...form, links: [...form.links, { label: "New Link", href: "#" }] });
  };

  const removeLink = (index: number) => {
    setForm({ ...form, links: form.links.filter((_, i) => i !== index) });
  };

  return (
    <div className="admin-panel">
      <h2>Navbar</h2>

      <div className="admin-grid-2">
        <div className="admin-field">
          <label>Logo Text</label>
          <input className="admin-input" value={form.logoText} onChange={(e) => setForm({ ...form, logoText: e.target.value })} />
        </div>
        <div className="admin-field">
          <label>Logo Mark (single letter)</label>
          <input className="admin-input" value={form.logoMark} maxLength={2} onChange={(e) => setForm({ ...form, logoMark: e.target.value })} />
        </div>
        <div className="admin-field">
          <label>CTA Button Label</label>
          <input className="admin-input" value={form.ctaLabel} onChange={(e) => setForm({ ...form, ctaLabel: e.target.value })} />
        </div>
      </div>

      <div style={{ marginTop: 20 }}>
        <h3>Navigation Links</h3>
        {form.links.map((link, i) => (
          <div key={i} className="admin-item-card">
            <div className="admin-item-card-header">
              <div style={{ display: "flex", gap: 10, flex: 1, flexWrap: "wrap" }}>
                <input
                  className="admin-input"
                  style={{ flex: 1, minWidth: 120 }}
                  value={link.label}
                  placeholder="Label"
                  onChange={(e) => updateLink(i, "label", e.target.value)}
                />
                <input
                  className="admin-input"
                  style={{ flex: 1, minWidth: 120 }}
                  value={link.href}
                  placeholder="#section"
                  onChange={(e) => updateLink(i, "href", e.target.value)}
                />
              </div>
              <div className="admin-item-actions">
                <button className="admin-btn-danger" onClick={() => removeLink(i)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
        <button className="admin-btn-secondary" onClick={addLink} style={{ marginTop: 8 }}>+ Add Link</button>
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
        <button className="admin-save-btn" onClick={handleSave}>Save Navbar</button>
        {saved && <span className="admin-success-msg">✓ Saved!</span>}
      </div>
    </div>
  );
}
