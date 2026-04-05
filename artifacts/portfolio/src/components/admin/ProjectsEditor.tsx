import { useState, useEffect, useRef } from "react";
import { useContent, Project } from "@/context/ContentContext";
import type { Lang } from "@/context/LanguageContext";
import { saveVideo, getVideoObjectUrl, deleteVideo } from "@/utils/videoStore";

const EMPTY_PROJECT: Project = {
  id: "",
  title: "",
  description: "",
  tags: [],
  imageUrl: "",
  videoUrl: "",
  videoStorageKey: "",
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

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadPreviewUrl, setUploadPreviewUrl] = useState<string | null>(null);
  const [existingPreviewUrl, setExistingPreviewUrl] = useState<string | null>(null);
  const [pendingRemove, setPendingRemove] = useState(false);
  const [fileError, setFileError] = useState("");
  const [saving, setSaving] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const existingObjUrl = useRef<string | null>(null);
  const uploadObjUrl = useRef<string | null>(null);

  useEffect(() => {
    if (project.videoStorageKey && !pendingRemove) {
      getVideoObjectUrl(project.videoStorageKey)
        .then((url) => {
          if (url) {
            existingObjUrl.current = url;
            setExistingPreviewUrl(url);
          }
        })
        .catch(() => {});
    }
    return () => {
      if (existingObjUrl.current) URL.revokeObjectURL(existingObjUrl.current);
      if (uploadObjUrl.current) URL.revokeObjectURL(uploadObjUrl.current);
    };
  }, []);

  const processFile = (file: File) => {
    setFileError("");
    if (file.type !== "video/mp4" && !file.name.toLowerCase().endsWith(".mp4")) {
      setFileError("Only .mp4 files are supported.");
      return;
    }
    if (file.size > 200 * 1024 * 1024) {
      setFileError("File is too large. Maximum size is 200 MB.");
      return;
    }
    if (uploadObjUrl.current) URL.revokeObjectURL(uploadObjUrl.current);
    const url = URL.createObjectURL(file);
    uploadObjUrl.current = url;
    setUploadedFile(file);
    setUploadPreviewUrl(url);
    setPendingRemove(false);
    setForm((f) => ({ ...f, videoEnabled: true }));
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleRemove = () => {
    setUploadedFile(null);
    if (uploadObjUrl.current) { URL.revokeObjectURL(uploadObjUrl.current); uploadObjUrl.current = null; }
    setUploadPreviewUrl(null);
    setExistingPreviewUrl(null);
    if (existingObjUrl.current) { URL.revokeObjectURL(existingObjUrl.current); existingObjUrl.current = null; }
    setPendingRemove(true);
    setForm((f) => ({ ...f, videoEnabled: false, videoUrl: "" }));
    setFileError("");
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      let newStorageKey = form.videoStorageKey;
      let newVideoUrl = form.videoUrl.trim();

      if (uploadedFile) {
        const projectId = form.id || Date.now().toString();
        const key = `video_${projectId}_${Date.now()}`;
        if (form.videoStorageKey) await deleteVideo(form.videoStorageKey).catch(() => {});
        await saveVideo(key, uploadedFile);
        newStorageKey = key;
        newVideoUrl = "";
      } else if (pendingRemove) {
        if (form.videoStorageKey) await deleteVideo(form.videoStorageKey).catch(() => {});
        newStorageKey = "";
      }

      onSave({
        ...form,
        id: form.id || Date.now().toString(),
        tags: tagsInput.split(",").map((t) => t.trim()).filter(Boolean),
        videoStorageKey: newStorageKey,
        videoUrl: newVideoUrl,
        videoEnabled: uploadedFile
          ? true
          : pendingRemove
          ? false
          : form.videoEnabled,
      });
    } catch (err) {
      setFileError("Failed to save video. Please try again.");
      setSaving(false);
    }
  };

  const hasCurrentVideo = !pendingRemove && (uploadedFile || existingPreviewUrl || (form.videoStorageKey && !uploadedFile));
  const previewSrc = uploadPreviewUrl || existingPreviewUrl;
  const fileSizeMB = uploadedFile ? (uploadedFile.size / (1024 * 1024)).toFixed(1) : null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ width: "min(100%, 660px)" }} onClick={(e) => e.stopPropagation()}>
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
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <label style={{ fontWeight: 700, color: "var(--text)", fontSize: "1rem" }}>🎬 Demo Video (MP4)</label>
            {hasCurrentVideo && (
              <div className="admin-toggle" style={{ padding: 0, border: "none", marginBottom: 0 }}>
                <input
                  type="checkbox"
                  id="videoEnabled"
                  checked={form.videoEnabled}
                  onChange={(e) => setForm({ ...form, videoEnabled: e.target.checked })}
                />
                <label htmlFor="videoEnabled" style={{ fontSize: "0.88rem", color: "var(--muted)" }}>Show "Watch Demo" button</label>
              </div>
            )}
          </div>

          {!hasCurrentVideo ? (
            <div
              className={`video-upload-zone${isDragging ? " dragging" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="video-upload-icon">🎬</div>
              <p className="video-upload-title">Upload MP4 file</p>
              <p className="video-upload-hint">Drag & drop or click to browse · Max 200 MB</p>
              <button className="admin-save-btn" style={{ marginTop: 10, padding: "8px 20px" }} type="button">
                Choose File
              </button>
            </div>
          ) : (
            <div className="video-preview-box">
              {previewSrc ? (
                <video
                  src={previewSrc}
                  controls
                  playsInline
                  preload="metadata"
                  className="video-preview-player"
                />
              ) : (
                <div className="video-preview-loading">
                  <span>Loading preview…</span>
                </div>
              )}
              <div className="video-preview-meta">
                {uploadedFile ? (
                  <>
                    <span className="video-badge-new">New Upload</span>
                    <span style={{ color: "var(--muted)", fontSize: "0.84rem" }}>{uploadedFile.name} · {fileSizeMB} MB</span>
                  </>
                ) : (
                  <span style={{ color: "var(--muted)", fontSize: "0.84rem" }}>Uploaded video</span>
                )}
                <div style={{ display: "flex", gap: 8, marginLeft: "auto" }}>
                  <button
                    className="admin-btn-secondary"
                    style={{ fontSize: "0.84rem", padding: "6px 12px" }}
                    onClick={() => fileInputRef.current?.click()}
                    type="button"
                  >
                    Replace
                  </button>
                  <button
                    className="admin-btn-danger"
                    style={{ fontSize: "0.84rem", padding: "6px 12px" }}
                    onClick={handleRemove}
                    type="button"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="video/mp4"
            style={{ display: "none" }}
            onChange={handleFileInput}
          />

          {fileError && (
            <p style={{ color: "#ef4444", fontSize: "0.85rem", marginTop: 8 }}>⚠ {fileError}</p>
          )}

          <div className="video-url-fallback">
            <span style={{ color: "var(--muted)", fontSize: "0.8rem" }}>Or use a video URL instead (for externally hosted MP4s)</span>
            <input
              className="admin-input"
              style={{ marginTop: 6 }}
              value={form.videoUrl}
              onChange={(e) => {
                setForm({ ...form, videoUrl: e.target.value });
                if (e.target.value) {
                  setUploadedFile(null);
                  if (uploadObjUrl.current) { URL.revokeObjectURL(uploadObjUrl.current); uploadObjUrl.current = null; }
                  setUploadPreviewUrl(null);
                  setPendingRemove(false);
                }
              }}
              placeholder="https://example.com/demo.mp4"
              disabled={!!uploadedFile}
            />
          </div>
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
          <button className="admin-btn-secondary" onClick={onClose} disabled={saving}>Cancel</button>
          <button className="admin-save-btn" onClick={handleSave} disabled={saving}>
            {saving ? "Saving…" : "Save Project"}
          </button>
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
                    {project.videoEnabled && (project.videoStorageKey || project.videoUrl) && (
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
