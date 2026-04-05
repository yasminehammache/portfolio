import { useEffect, useRef } from "react";
import { useContent } from "@/context/ContentContext";

export function Skills() {
  const { content } = useContent();
  const { skills, visibility } = content;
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
    return () => observer.disconnect();
  }, []);

  if (!visibility.skills) return null;

  return (
    <section className="section container" id="skills" ref={sectionRef}>
      <div className="badge reveal">{skills.badge}</div>
      <h2 className="section-title reveal">{skills.title}</h2>
      <p className="section-subtitle reveal">{skills.subtitle}</p>

      <div className="skills-grid">
        {skills.categories.map((cat) => (
          <div key={cat.id} className="skill-card glass reveal">
            <h3>{cat.name}</h3>
            <p>{cat.description}</p>
            <div className="skill-list">
              {cat.skills.map((skill) => (
                <span key={skill} className="chip">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
