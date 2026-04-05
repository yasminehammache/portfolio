import { useEffect, useRef, useState } from "react";
import { useTranslatedContent } from "@/context/ContentContext";
import type { Project } from "@/context/ContentContext";
import { getVideoObjectUrl } from "@/utils/videoStore";

function VideoModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [resolvedUrl, setResolvedUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const objUrlRef = useRef<string | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    (async () => {
      setLoading(true);
      try {
        if (project.videoStorageKey) {
          const url = await getVideoObjectUrl(project.videoStorageKey);
          if (url) {
            objUrlRef.current = url;
            setResolvedUrl(url);
          } else {
            setResolvedUrl(project.videoUrl || null);
          }
        } else {
          setResolvedUrl(project.videoUrl || null);
        }
      } catch {
        setResolvedUrl(project.videoUrl || null);
      } finally {
        setLoading(false);
      }
    })();

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
      if (objUrlRef.current) URL.revokeObjectURL(objUrlRef.current);
    };
  }, [onClose, project]);

  return (
    <div className="video-modal-overlay" onClick={onClose}>
      <div className="video-modal-inner" onClick={(e) => e.stopPropagation()}>
        <div className="video-modal-header">
          <div>
            <h3 className="video-modal-title">{project.title}</h3>
            <p className="video-modal-sub">Project Demo</p>
          </div>
          <button className="video-modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="video-modal-player">
          {loading ? (
            <div className="video-modal-loading">
              <div className="video-loading-spinner" />
              <span>Loading video…</span>
            </div>
          ) : resolvedUrl ? (
            <video
              src={resolvedUrl}
              controls
              autoPlay
              playsInline
              preload="auto"
              className="video-player"
              poster={project.imageUrl || undefined}
            />
          ) : (
            <div className="video-modal-loading">
              <span>Video not available.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const content = useTranslatedContent();
  const { projects, visibility } = content;
  const sectionRef = useRef<HTMLElement>(null);
  const [activeVideo, setActiveVideo] = useState<Project | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reveals = el.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("visible"); }); },
      { threshold: 0.12 }
    );
    reveals.forEach((r) => observer.observe(r));

    const tiltCards = el.querySelectorAll<HTMLElement>(".tilt-card");
    const handlers: { card: HTMLElement; move: (e: MouseEvent) => void; leave: () => void }[] = [];
    tiltCards.forEach((card) => {
      const move = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateY = ((x / rect.width) - 0.5) * 12;
        const rotateX = ((y / rect.height) - 0.5) * -12;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      };
      const leave = () => { card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)"; };
      card.addEventListener("mousemove", move);
      card.addEventListener("mouseleave", leave);
      handlers.push({ card, move, leave });
    });
    return () => {
      observer.disconnect();
      handlers.forEach(({ card, move, leave }) => {
        card.removeEventListener("mousemove", move);
        card.removeEventListener("mouseleave", leave);
      });
    };
  }, [projects.items]);

  if (!visibility.projects) return null;

  const hasVideo = (p: Project) =>
    p.videoEnabled && (p.videoStorageKey?.trim() || p.videoUrl?.trim());

  return (
    <>
      <section className="section container" id="projects" ref={sectionRef}>
        <div className="badge reveal">{projects.badge}</div>
        <h2 className="section-title reveal">{projects.title}</h2>
        <p className="section-subtitle reveal">{projects.subtitle}</p>
        <div className="projects-grid">
          {projects.items.map((project) => (
            <article key={project.id} className="project-card glass tilt-card reveal">
              <div className="project-visual">
                {project.imageUrl ? <img src={project.imageUrl} alt={project.title} /> : null}
                {hasVideo(project) && (
                  <button
                    className="project-play-btn"
                    onClick={() => setActiveVideo(project)}
                    aria-label={`Watch demo for ${project.title}`}
                  >
                    <span className="project-play-icon">▶</span>
                  </button>
                )}
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (<span key={tag} className="chip">{tag}</span>))}
              </div>
              <div className="project-actions">
                {hasVideo(project) && (
                  <button className="btn btn-primary" onClick={() => setActiveVideo(project)}>
                    <span style={{ marginRight: 6 }}>▶</span> Watch Demo
                  </button>
                )}
                {project.liveUrl && project.liveUrl !== "#" && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                    className={`btn ${hasVideo(project) ? "btn-outline" : "btn-primary"}`}>
                    Live Demo
                  </a>
                )}
                {project.githubUrl && project.githubUrl !== "#" && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">GitHub</a>
                )}
                {!hasVideo(project) && (!project.liveUrl || project.liveUrl === "#") && (!project.githubUrl || project.githubUrl === "#") && (
                  <><a href="#" className="btn btn-primary">Live Demo</a><a href="#" className="btn btn-outline">GitHub</a></>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {activeVideo && (
        <VideoModal project={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </>
  );
}
