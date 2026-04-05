import { useState } from "react";
import { useContent, Project } from "@/context/ContentContext";
import type { Lang } from "@/context/LanguageContext";

const EMPTY_PROJECT: Project = { id: "", title: "", description: "", tags: [], imageUrl: "", liveUrl: "", githubUrl: "", featured: false };

function ProjectModal({ project, onSave, onClose, isNew, lang }: { project: Project; onSave: (p: Project) => void; onClose: () => void; isNew: boolean; lang: Lang }) {
  const [form, setForm] = useState({ ...project });
  const [tagsInput, setTagsInput] = useState(project.tags.join(", "));

  const handleSave = () => {
    onSave({ ...form, id: form.id || Date.now().toString(), tags: tagsInput.split(",").map((t) => t.trim()).filter(Boolean) });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h3>{isNew ? "Add Project" : "Edit Project"}</h3>
        <div className="admin-field">
          <label>Title</label>
          <input className="admin-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} dir={lang === "ar" ? "rtl" : "ltr"} />
        </div>
        <div className="admin-field">
          <label>Description</label>
          <textarea className="admin-input admin-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} dir={lang === "ar" ? "rtl" : "ltr"} />
        </div>
        <div className="admin-field">
          <label>Tags (comma separated)</label>
          <input className="admin-input" value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} placeholder="React, Node.js, MongoDB" />
        </div>
        <div className="admin-field">
          <label>Thumbnail Image URL</label>
          <input className="admin-input" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://..." />
        </div>
        <div className="admin-grid-2">
          <div className="admin-field">
            <label>Live Demo URL</label>
            <input className="admin-input" value={form.liveUrl} onChange={(e) => setForm({ ...form, liveUrl: e.target.value })} placeholder="https://..." />
          </div>
          <div className="admin-field">
            <label>GitHub URL</label>
            <input className="admin-input" value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} placeholder="https://github.com/..." />
          </div>
        </div>
        <div className="admin-toggle">
          <input type="checkbox" id="featured" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
          <label htmlFor="featured">Featured project</label>
        </div>
        <div className="modal-actions">
          <button className="admin-btn-secondary" onClick={onClose}>Cancel</button>
          <button className="admin-save-btn" onClick={handleSave}>Save Project</button>
        </div>
      </div>
    </div>
  );
}

export function ProjectsEditor({ lang }: { lang: Lang }) {
  const { allContent, updateSection } = useContent();
  const [form, setForm] = useState({ ...allContent[lang].projects });
  const [saved, setSaved] = useState(false);
  const [modal, setModal] = useState<{ open: boolean; project: Project; isNew: boolean }>({ open: false, project: EMPTY_PROJECT, isNew: true });

  const handleSave = () => {
    updateSection(lang, "projects", form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const openAdd = () => setModal({ open: true, project: { ...EMPTY_PROJECT }, isNew: true });
  const openEdit = (p: Project) => setModal({ open: true, project: { ...p }, isNew: false });
  const closeModal = () => setModal((m) => ({ ...m, open: false }));

  const saveProject = (p: Project) => {
    const items = modal.isNew ? [...form.items, p] : form.items.map((item) => (item.id === p.id ? p : item));
    setForm({ ...form, items });
    closeModal();
  };

  const deleteProject = (id: string) => {
    if (window.confirm("Delete this project?")) setForm({ ...form, items: form.items.filter((p) => p.id !== id) });
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const items = [...form.items];
    [items[index - 1], items[index]] = [items[index], items[index - 1]];
    setForm({ ...form, items });
  };

  const moveDown = (index: number) => {
    if (index === form.items.length - 1) return;
    const items = [...form.items];
    [items[index], items[index + 1]] = [items[index + 1], items[index]];
    setForm({ ...form, items });
  };

  return (
    <>
      <div className="admin-panel">
        <h2>Projects Section</h2>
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
            <h3 style={{ margin: 0 }}>Projects ({form.items.length})</h3>
            <button className="admin-save-btn" onClick={openAdd} style={{ padding: "8px 16px" }}>+ Add Project</button>
          </div>
          {form.items.map((project, i) => (
            <div key={project.id} className="admin-item-card">
              <div className="admin-item-card-header">
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>{project.title || "Untitled"}</div>
                  <div style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
                    {project.tags.join(", ")}
                    {project.featured && <span style={{ color: "var(--accent)", marginLeft: 8 }}>★ Featured</span>}
                  </div>
                </div>
                <div className="admin-item-actions">
                  <button className="admin-btn-secondary" onClick={() => moveUp(i)} disabled={i === 0}>↑</button>
                  <button className="admin-btn-secondary" onClick={() => moveDown(i)} disabled={i === form.items.length - 1}>↓</button>
                  <button className="admin-btn-secondary" onClick={() => openEdit(project)}>Edit</button>
                  <button className="admin-btn-danger" onClick={() => deleteProject(project.id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
          <button className="admin-save-btn" onClick={handleSave}>Save Projects</button>
          {saved && <span className="admin-success-msg">✓ Saved!</span>}
        </div>
      </div>

      {modal.open && (
        <ProjectModal project={modal.project} onSave={saveProject} onClose={closeModal} isNew={modal.isNew} lang={lang} />
      )}
    </>
  );
}
