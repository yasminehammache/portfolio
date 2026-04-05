import { useEffect, useRef } from "react";
import { useContent } from "@/context/ContentContext";

export function Projects() {
  const { content } = useContent();
  const { projects, visibility } = content;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reveals = el.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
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
      const leave = () => {
        card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
      };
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

  return (
    <section className="section container" id="projects" ref={sectionRef}>
      <div className="badge reveal">{projects.badge}</div>
      <h2 className="section-title reveal">{projects.title}</h2>
      <p className="section-subtitle reveal">{projects.subtitle}</p>

      <div className="projects-grid">
        {projects.items.map((project) => (
          <article key={project.id} className="project-card glass tilt-card reveal">
            <div className="project-visual">
              {project.imageUrl && (
                <img src={project.imageUrl} alt={project.title} />
              )}
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="chip">{tag}</span>
              ))}
            </div>
            <div className="project-actions">
              {project.liveUrl && project.liveUrl !== "#" && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Live Demo
                </a>
              )}
              {project.githubUrl && project.githubUrl !== "#" && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  GitHub
                </a>
              )}
              {(!project.liveUrl || project.liveUrl === "#") && (!project.githubUrl || project.githubUrl === "#") && (
                <>
                  <a href="#" className="btn btn-primary">Live Demo</a>
                  <a href="#" className="btn btn-outline">GitHub</a>
                </>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
