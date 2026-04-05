import { useEffect, useRef, useState } from "react";
import { useContent } from "@/context/ContentContext";

export function Contact() {
  const { content } = useContent();
  const { contact, visibility } = content;
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  if (!visibility.contact) return null;

  return (
    <section className="section container" id="contact" ref={sectionRef}>
      <div className="badge reveal">{contact.badge}</div>
      <h2 className="section-title reveal">{contact.title}</h2>
      <p className="section-subtitle reveal">{contact.subtitle}</p>

      <div className="contact-grid">
        <div className="contact-card glass reveal">
          <h3>{contact.cardTitle}</h3>
          <p>{contact.cardText}</p>

          <ul className="contact-list">
            {contact.contactItems.map((item) => (
              <li key={item.id}>
                <strong>{item.label}:</strong> {item.value}
              </li>
            ))}
          </ul>
        </div>

        <div className="contact-card glass reveal">
          <h3>{contact.formTitle}</h3>
          {submitted ? (
            <div style={{ color: "var(--success)", padding: "20px 0", fontSize: "1rem", fontWeight: 600 }}>
              ✓ Message sent! I'll get back to you soon.
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder={contact.formNamePlaceholder || "Your name"}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <input
                type="email"
                placeholder={contact.formEmailPlaceholder || "Your email"}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
              <textarea
                placeholder={contact.formMessagePlaceholder || "Tell me about your project"}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
              <button type="submit" className="btn btn-primary" data-testid="button-submit-contact">
                {contact.formButtonLabel || "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
