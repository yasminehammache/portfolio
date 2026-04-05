import { useState } from "react";
import { useContent } from "@/context/ContentContext";

export function FooterEditor() {
  const { content, updateSection } = useContent();
  const [form, setForm] = useState({ ...content.footer });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateSection("footer", form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateSocial = (id: string, field: "label" | "url", value: string) => {
    setForm({
      ...form,
      socialLinks: form.socialLinks.map((s) => s.id === id ? { ...s, [field]: value } : s),
    });
  };

  const addSocial = () => {
    const newLink = { id: Date.now().toString(), label: "Platform", url: "https://" };
    setForm({ ...form, socialLinks: [...form.socialLinks, newLink] });
  };

  const removeSocial = (id: string) => {
    setForm({ ...form, socialLinks: form.socialLinks.filter((s) => s.id !== id) });
  };

  return (
    <div className="admin-panel">
      <h2>Footer</h2>

      <div className="admin-field">
        <label>Copyright Text</label>
        <input
          className="admin-input"
          value={form.copyright}
          onChange={(e) => setForm({ ...form, copyright: e.target.value })}
          placeholder="© 2026 Your Name — Portfolio"
        />
      </div>

      <div style={{ marginTop: 20 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>Social Links</h3>
          <button className="admin-save-btn" onClick={addSocial} style={{ padding: "8px 16px" }}>+ Add Link</button>
        </div>

        {form.socialLinks.map((link) => (
          <div key={link.id} className="admin-item-card">
            <div className="admin-item-card-header">
              <div style={{ display: "flex", gap: 10, flex: 1, flexWrap: "wrap" }}>
                <input
                  className="admin-input"
                  style={{ flex: 1, minWidth: 100 }}
                  value={link.label}
                  placeholder="Platform name"
                  onChange={(e) => updateSocial(link.id, "label", e.target.value)}
                />
                <input
                  className="admin-input"
                  style={{ flex: 2, minWidth: 160 }}
                  value={link.url}
                  placeholder="https://..."
                  onChange={(e) => updateSocial(link.id, "url", e.target.value)}
                />
              </div>
              <div className="admin-item-actions">
                <button className="admin-btn-danger" onClick={() => removeSocial(link.id)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
        <button className="admin-save-btn" onClick={handleSave}>Save Footer</button>
        {saved && <span className="admin-success-msg">✓ Saved!</span>}
      </div>
    </div>
  );
}
