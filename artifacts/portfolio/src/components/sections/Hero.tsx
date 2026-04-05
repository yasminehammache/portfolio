import { useEffect, useRef } from "react";
import { useContent } from "@/context/ContentContext";

export function Hero() {
  const { content } = useContent();
  const { hero, visibility } = content;
  const sceneRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = scene.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 10;
      const rotateX = ((y / rect.height) - 0.5) * -8;
      scene.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleMouseLeave = () => {
      scene.style.transform = "rotateX(0deg) rotateY(0deg)";
    };

    scene.addEventListener("mousemove", handleMouseMove);
    scene.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      scene.removeEventListener("mousemove", handleMouseMove);
      scene.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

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

  if (!visibility.hero) return null;

  return (
    <section className="hero container" id="home" ref={sectionRef}>
      <div className="hero-grid">
        <div className="hero-text reveal">
          <div className="badge">{hero.badge}</div>
          <h1>
            {hero.heading} <span>{hero.headingHighlight}</span>
            {hero.headingSuffix ? ` ${hero.headingSuffix}` : ""}
          </h1>
          <p>{hero.description}</p>

          <div className="btn-group">
            <a href={hero.ctaPrimaryLink} className="btn btn-primary">{hero.ctaPrimary}</a>
            <a href={hero.ctaSecondaryLink} className="btn btn-outline">{hero.ctaSecondary}</a>
          </div>

          <div className="hero-stats">
            <div className="stat glass">
              <strong>{hero.stat1Value}</strong>
              <span>{hero.stat1Label}</span>
            </div>
            <div className="stat glass">
              <strong>{hero.stat2Value}</strong>
              <span>{hero.stat2Label}</span>
            </div>
            <div className="stat glass">
              <strong>{hero.stat3Value}</strong>
              <span>{hero.stat3Label}</span>
            </div>
          </div>
        </div>

        <div className="scene-wrap reveal">
          <div className="scene glass" id="heroScene" ref={sceneRef}>
            <div className="orb orb-1"></div>
            <div className="orb orb-2"></div>
            <div className="orb orb-3"></div>

            <div className="floating-card main-laptop">
              <div className="screen">
                <div className="screen-top">
                  <span className="dot"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                </div>
                <div className="screen-body">
                  <div className="code-line" style={{ width: "92%" }}></div>
                  <div className="code-line" style={{ width: "82%" }}></div>
                  <div className="code-line" style={{ width: "68%" }}></div>
                  <div className="code-line" style={{ width: "90%" }}></div>
                  <div className="code-line" style={{ width: "55%" }}></div>
                  <div className="code-line" style={{ width: "75%" }}></div>
                </div>
              </div>
            </div>

            <div className="floating-card floating-mini mini-top-left glass">
              <div className="tag">{hero.miniCard1Tag}</div>
              <div className="mini-title">{hero.miniCard1Title}</div>
              <div className="mini-text">{hero.miniCard1Text}</div>
            </div>

            <div className="floating-card floating-mini mini-bottom-left glass">
              <div className="tag">{hero.miniCard2Tag}</div>
              <div className="mini-title">{hero.miniCard2Title}</div>
              <div className="mini-text">{hero.miniCard2Text}</div>
            </div>

            <div className="floating-card floating-mini mini-right glass">
              <div className="tag">{hero.miniCard3Tag}</div>
              <div className="mini-title">{hero.miniCard3Title}</div>
              <div className="mini-text">{hero.miniCard3Text}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
