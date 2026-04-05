import { useEffect, useRef } from "react";
import { useContent } from "@/context/ContentContext";

export function Process() {
  const { content } = useContent();
  const { process, visibility } = content;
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

  if (!visibility.process) return null;

  return (
    <section className="section container" id="process" ref={sectionRef}>
      <div className="badge reveal">{process.badge}</div>
      <h2 className="section-title reveal">{process.title}</h2>
      <p className="section-subtitle reveal">{process.subtitle}</p>

      <div className="process-grid">
        {process.steps.map((step) => (
          <div key={step.id} className="process-card glass reveal">
            <div className="process-number">{step.number}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
