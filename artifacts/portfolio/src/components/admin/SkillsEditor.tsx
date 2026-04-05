import { useState } from "react";
import { useContent, SkillCategory } from "@/context/ContentContext";

export function SkillsEditor() {
  const { content, updateSection } = useContent();
  const [form, setForm] = useState({ ...content.skills });
  const [saved, setSaved] = useState(false);
  const [newSkillInputs, setNewSkillInputs] = useState<Record<string, string>>({});

  const handleSave = () => {
    updateSection("skills", form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateCategory = (id: string, field: keyof SkillCategory, value: string | string[]) => {
    setForm({
      ...form,
      categories: form.categories.map((c) => c.id === id ? { ...c, [field]: value } : c),
    });
  };

  const addCategory = () => {
    const newCat: SkillCategory = {
      id: Date.now().toString(),
      name: "New Category",
      description: "Description here.",
      skills: [],
    };
    setForm({ ...form, categories: [...form.categories, newCat] });
  };

  const removeCategory = (id: string) => {
    if (window.confirm("Remove this skill category?")) {
      setForm({ ...form, categories: form.categories.filter((c) => c.id !== id) });
    }
  };

  const addSkill = (catId: string) => {
    const skill = (newSkillInputs[catId] || "").trim();
    if (!skill) return;
    const cat = form.categories.find((c) => c.id === catId);
    if (!cat) return;
    updateCategory(catId, "skills", [...cat.skills, skill]);
    setNewSkillInputs({ ...newSkillInputs, [catId]: "" });
  };

  const removeSkill = (catId: string, skill: string) => {
    const cat = form.categories.find((c) => c.id === catId);
    if (!cat) return;
    updateCategory(catId, "skills", cat.skills.filter((s) => s !== skill));
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const cats = [...form.categories];
    [cats[index - 1], cats[index]] = [cats[index], cats[index - 1]];
    setForm({ ...form, categories: cats });
  };

  const moveDown = (index: number) => {
    if (index === form.categories.length - 1) return;
    const cats = [...form.categories];
    [cats[index], cats[index + 1]] = [cats[index + 1], cats[index]];
    setForm({ ...form, categories: cats });
  };

  return (
    <div className="admin-panel">
      <h2>Skills Section</h2>

      <div className="admin-grid-2">
        <div className="admin-field">
          <label>Badge Text</label>
          <input className="admin-input" value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} />
        </div>
        <div className="admin-field">
          <label>Title</label>
          <input className="admin-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </div>
      </div>
      <div className="admin-field">
        <label>Subtitle</label>
        <textarea className="admin-input admin-textarea" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
      </div>

      <div style={{ marginTop: 20 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>Skill Categories</h3>
          <button className="admin-save-btn" onClick={addCategory} style={{ padding: "8px 16px" }}>+ Add Category</button>
        </div>

        {form.categories.map((cat, i) => (
          <div key={cat.id} className="admin-item-card">
            <div className="admin-item-card-header" style={{ marginBottom: 12 }}>
              <div style={{ fontWeight: 600 }}>{cat.name}</div>
              <div className="admin-item-actions">
                <button className="admin-btn-secondary" onClick={() => moveUp(i)} disabled={i === 0}>↑</button>
                <button className="admin-btn-secondary" onClick={() => moveDown(i)} disabled={i === form.categories.length - 1}>↓</button>
                <button className="admin-btn-danger" onClick={() => removeCategory(cat.id)}>Remove</button>
              </div>
            </div>

            <div className="admin-grid-2">
              <div className="admin-field">
                <label>Category Name</label>
                <input className="admin-input" value={cat.name} onChange={(e) => updateCategory(cat.id, "name", e.target.value)} />
              </div>
              <div className="admin-field">
                <label>Description</label>
                <input className="admin-input" value={cat.description} onChange={(e) => updateCategory(cat.id, "description", e.target.value)} />
              </div>
            </div>

            <div className="admin-field">
              <label>Skills</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 999,
                      background: "rgba(139,92,246,0.15)",
                      border: "1px solid rgba(139,92,246,0.2)",
                      fontSize: "0.88rem",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    {skill}
                    <button
                      onClick={() => removeSkill(cat.id, skill)}
                      style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: "0.9rem", padding: 0, lineHeight: 1 }}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  className="admin-input"
                  style={{ flex: 1 }}
                  placeholder="Add skill..."
                  value={newSkillInputs[cat.id] || ""}
                  onChange={(e) => setNewSkillInputs({ ...newSkillInputs, [cat.id]: e.target.value })}
                  onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addSkill(cat.id); } }}
                />
                <button className="admin-btn-secondary" onClick={() => addSkill(cat.id)}>Add</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
        <button className="admin-save-btn" onClick={handleSave}>Save Skills</button>
        {saved && <span className="admin-success-msg">✓ Saved!</span>}
      </div>
    </div>
  );
}
