import { useState } from "react";
import { useContent, Project } from "@/context/ContentContext";
import type { Lang } from "@/context/LanguageContext";

const EMPTY_PROJECT: Project = {
  id: "",
  title: "",
  description: "",
  tags: [],
  imageUrl: "",
  videoUrl: "",
  videoEnabled: false,
  liveUrl: "",
  githubUrl: "",
  featured: false,
};

function ProjectModal({
  project,
  onSave,
  onClose,
  isNew,
  lang,
}: {
  project: Project;
  onSave: (p: Project) => void;
  onClose: () => void;
  isNew: boolean;
  lang: Lang;
}) {
  const [form, setForm] = useState({ ...project });
  const [tagsInput, setTagsInput] = useState(project.tags.join(", "));
  const [videoError, setVideoError] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  const handleVideoUrl = (url: string) => {
    setVideoError("");
    setShowPreview(false);
    setForm({ ...form, videoUrl: url });
  };

  const validateAndPreview = () => {
    const url = form.videoUrl.trim();
    if (!url) { setVideoError("Please enter a video URL first."); return; }
    if (!url.toLowerCase().endsWith(".mp4") && !url.includes(".mp4?")) {
      setVideoError("Only .mp4 URLs are supported.");
      return;
    }
    setShowPreview(true);
    setVideoError("");
  };

  const handleSave = () => {
    onSave({
      ...form,
      id: form.id || Date.now().toString(),
      tags: tagsInput.split(",").map((t) => t.trim()).filter(Boolean),
      videoUrl: form.videoUrl.trim(),
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ width: "min(100%, 640px)" }} onClick={(e) => e.stopPropagation()}>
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
          <input className="admin-input" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://example.com/image.jpg" />
        </div>

        <div className="admin-video-section">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <label style={{ fontWeight: 600, color: "var(--text)", fontSize: "0.95rem" }}>🎬 Demo Video (MP4)</label>
            <div className="admin-toggle" style={{ padding: 0, border: "none", marginBottom: 0 }}>
              <input
                type="checkbox"
                id="videoEnabled"
                checked={form.videoEnabled}
                onChange={(e) => setForm({ ...form, videoEnabled: e.target.checked })}
              />
              <label htmlFor="videoEnabled" style={{ fontSize: "0.88rem", color: "var(--muted)" }}>Enable video button on card</label>
            </div>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            <input
              className="admin-input"
              style={{ flex: 1 }}
              value={form.videoUrl}
              onChange={(e) => handleVideoUrl(e.target.value)}
              placeholder="https://example.com/demo.mp4"
            />
            <button
              className="admin-btn-secondary"
              style={{ whiteSpace: "nowrap", flexShrink: 0, padding: "10px 14px" }}
              onClick={validateAndPreview}
              type="button"
            >
              Preview
            </button>
            {form.videoUrl && (
              <button
                className="admin-btn-danger"
                style={{ whiteSpace: "nowrap", flexShrink: 0, padding: "10px 14px" }}
                onClick={() => { setForm({ ...form, videoUrl: "", videoEnabled: false }); setShowPreview(false); }}
                type="button"
              >
                Remove
              </button>
            )}
          </div>

          {videoError && (
            <p style={{ color: "#ef4444", fontSize: "0.85rem", marginTop: 6 }}>⚠ {videoError}</p>
          )}

          {showPreview && form.videoUrl && (
            <div style={{ marginTop: 12, borderRadius: 14, overflow: "hidden", border: "1px solid rgba(92,181,244,0.2)" }}>
              <video
                src={form.videoUrl}
                controls
                playsInline
                preload="metadata"
                style={{ width: "100%", maxHeight: 240, display: "block", borderRadius: 14, background: "#000" }}
                onError={() => { setVideoError("Could not load this video URL. Please check the link."); setShowPreview(false); }}
              />
            </div>
          )}

          <p style={{ color: "var(--muted)", fontSize: "0.82rem", marginTop: 8 }}>
            Paste a direct .mp4 URL. When enabled, a "Watch Demo" button will appear on the project card.
          </p>
        </div>

        <div className="admin-grid-2" style={{ marginTop: 4 }}>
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
  const [modal, setModal] = useState<{ open: boolean; project: Project; isNew: boolean }>({
    open: false,
    project: EMPTY_PROJECT,
    isNew: true,
  });

  const handleSave = () => {
    updateSection(lang, "projects", form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const openAdd = () => setModal({ open: true, project: { ...EMPTY_PROJECT }, isNew: true });
  const openEdit = (p: Project) => setModal({ open: true, project: { ...p }, isNew: false });
  const closeModal = () => setModal((m) => ({ ...m, open: false }));

  const saveProject = (p: Project) => {
    const items = modal.isNew
      ? [...form.items, p]
      : form.items.map((item) => (item.id === p.id ? p : item));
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
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>
                    {project.title || "Untitled"}
                    {project.videoEnabled && project.videoUrl && (
                      <span style={{ marginLeft: 8, fontSize: "0.78rem", padding: "2px 8px", borderRadius: 999, background: "rgba(48,109,202,0.2)", border: "1px solid rgba(92,181,244,0.3)", color: "var(--primary-light)" }}>🎬 Video</span>
                    )}
                  </div>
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
