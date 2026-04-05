import { useState } from "react";
import { useContent, ProcessStep } from "@/context/ContentContext";
import type { Lang } from "@/context/LanguageContext";

export function ProcessEditor({ lang }: { lang: Lang }) {
  const { allContent, updateSection } = useContent();
  const [form, setForm] = useState({ ...allContent[lang].process });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateSection(lang, "process", form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateStep = (id: string, field: keyof ProcessStep, value: string) => {
    setForm({ ...form, steps: form.steps.map((s) => s.id === id ? { ...s, [field]: value } : s) });
  };

  const addStep = () => {
    const n = form.steps.length + 1;
    setForm({ ...form, steps: [...form.steps, { id: Date.now().toString(), number: String(n).padStart(2, "0"), title: "New Step", description: "Description here." }] });
  };

  const removeStep = (id: string) => {
    if (window.confirm("Remove this step?")) setForm({ ...form, steps: form.steps.filter((s) => s.id !== id) });
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const steps = [...form.steps];
    [steps[index - 1], steps[index]] = [steps[index], steps[index - 1]];
    setForm({ ...form, steps });
  };

  const moveDown = (index: number) => {
    if (index === form.steps.length - 1) return;
    const steps = [...form.steps];
    [steps[index], steps[index + 1]] = [steps[index + 1], steps[index]];
    setForm({ ...form, steps });
  };

  return (
    <div className="admin-panel">
      <h2>Process Section</h2>
      <div className="admin-grid-2">
        <div className="admin-field">
          <label>Badge Text</label>
          <input className="admin-input" value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} dir={lang === "ar" ? "rtl" : "ltr"} />
        </div>
        <div className="admin-field">
          <label>Title</label>
          <input className="admin-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} dir={lang === "ar" ? "rtl" : "ltr"} />
        </div>
      </div>
      <div className="admin-field">
        <label>Subtitle</label>
        <textarea className="admin-input admin-textarea" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} dir={lang === "ar" ? "rtl" : "ltr"} />
      </div>

      <div style={{ marginTop: 20 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>Steps</h3>
          <button className="admin-save-btn" onClick={addStep} style={{ padding: "8px 16px" }}>+ Add Step</button>
        </div>
        {form.steps.map((step, i) => (
          <div key={step.id} className="admin-item-card">
            <div className="admin-item-card-header" style={{ marginBottom: 12 }}>
              <div style={{ fontWeight: 600 }}>Step {step.number} — {step.title}</div>
              <div className="admin-item-actions">
                <button className="admin-btn-secondary" onClick={() => moveUp(i)} disabled={i === 0}>↑</button>
                <button className="admin-btn-secondary" onClick={() => moveDown(i)} disabled={i === form.steps.length - 1}>↓</button>
                <button className="admin-btn-danger" onClick={() => removeStep(step.id)}>Remove</button>
              </div>
            </div>
            <div className="admin-grid-2">
              <div className="admin-field">
                <label>Step Number</label>
                <input className="admin-input" value={step.number} onChange={(e) => updateStep(step.id, "number", e.target.value)} />
              </div>
              <div className="admin-field">
                <label>Title</label>
                <input className="admin-input" value={step.title} onChange={(e) => updateStep(step.id, "title", e.target.value)} dir={lang === "ar" ? "rtl" : "ltr"} />
              </div>
            </div>
            <div className="admin-field">
              <label>Description</label>
              <textarea className="admin-input admin-textarea" value={step.description} onChange={(e) => updateStep(step.id, "description", e.target.value)} dir={lang === "ar" ? "rtl" : "ltr"} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
        <button className="admin-save-btn" onClick={handleSave}>Save Process</button>
        {saved && <span className="admin-success-msg">✓ Saved!</span>}
      </div>
    </div>
  );
}
