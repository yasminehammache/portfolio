import { useEffect, useRef } from "react";
import { useContent } from "@/context/ContentContext";

export function About() {
  const { content } = useContent();
  const { about, visibility } = content;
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

  if (!visibility.about) return null;

  return (
    <section className="section container" id="about" ref={sectionRef}>
      <div className="badge reveal">{about.badge}</div>
      <h2 className="section-title reveal">{about.title}</h2>
      <p className="section-subtitle reveal">{about.subtitle}</p>

      <div className="about-grid">
        <div className="about-card glass reveal">
          <h3>{about.card1Title}</h3>
          <p>{about.card1Text}</p>
        </div>

        <div className="about-card glass reveal">
          <h3>{about.card2Title}</h3>
          <p>{about.card2Text}</p>
        </div>
      </div>
    </section>
  );
}
