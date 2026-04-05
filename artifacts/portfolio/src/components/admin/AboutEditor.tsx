import { useState } from "react";
import { useContent } from "@/context/ContentContext";
import type { Lang } from "@/context/LanguageContext";

export function AboutEditor({ lang }: { lang: Lang }) {
  const { allContent, updateSection } = useContent();
  const [form, setForm] = useState(allContent[lang].about);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateSection(lang, "about", form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const f = (key: keyof typeof form, label: string, multiline = false) => (
    <div className="admin-field" key={key}>
      <label>{label}</label>
      {multiline ? (
        <textarea
          className="admin-input admin-textarea"
          value={form[key]}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          dir={lang === "ar" ? "rtl" : "ltr"}
        />
      ) : (
        <input
          className="admin-input"
          value={form[key]}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          dir={lang === "ar" ? "rtl" : "ltr"}
        />
      )}
    </div>
  );

  return (
    <div className="admin-panel">
      <h2>About Section</h2>
      <div className="admin-grid-2">
        {f("badge", "Badge Text")}
        {f("title", "Title")}
      </div>
      {f("subtitle", "Subtitle", true)}
      <h3 style={{ marginTop: 20 }}>About Cards</h3>
      <div className="admin-grid-2">
        {f("card1Title", "Card 1 Title")}
        {f("card2Title", "Card 2 Title")}
        {f("card1Text", "Card 1 Text", true)}
        {f("card2Text", "Card 2 Text", true)}
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
        <button className="admin-save-btn" onClick={handleSave}>Save About</button>
        {saved && <span className="admin-success-msg">✓ Saved!</span>}
      </div>
    </div>
  );
}
