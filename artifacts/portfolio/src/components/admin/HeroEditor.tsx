import { useState } from "react";
import { useContent } from "@/context/ContentContext";
import type { Lang } from "@/context/LanguageContext";

export function HeroEditor({ lang }: { lang: Lang }) {
  const { allContent, updateSection } = useContent();
  const [form, setForm] = useState(allContent[lang].hero);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateSection(lang, "hero", form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const field = (key: keyof typeof form, label: string, multiline = false) => (
    <div className="admin-field" key={key}>
      <label>{label}</label>
      {multiline ? (
        <textarea
          className="admin-input admin-textarea"
          value={form[key] as string}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          dir={lang === "ar" ? "rtl" : "ltr"}
        />
      ) : (
        <input
          className="admin-input"
          value={form[key] as string}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          dir={lang === "ar" ? "rtl" : "ltr"}
        />
      )}
    </div>
  );

  return (
    <div className="admin-panel">
      <h2>Hero Section</h2>
      <h3>Badge & Headline</h3>
      <div className="admin-grid-2">
        {field("badge", "Badge Text")}
        {field("heading", "Heading (before highlight)")}
        {field("headingHighlight", "Heading Highlight")}
        {field("headingSuffix", "Heading Suffix (after highlight)")}
      </div>
      {field("description", "Description", true)}

      <h3 style={{ marginTop: 16 }}>CTA Buttons</h3>
      <div className="admin-grid-2" style={{ marginTop: 8 }}>
        {field("ctaPrimary", "Primary Button Label")}
        {field("ctaPrimaryLink", "Primary Button Link")}
        {field("ctaSecondary", "Secondary Button Label")}
        {field("ctaSecondaryLink", "Secondary Button Link")}
      </div>

      <h3 style={{ marginTop: 20 }}>Stats</h3>
      <div className="admin-grid-2">
        {field("stat1Value", "Stat 1 Value")}
        {field("stat1Label", "Stat 1 Label")}
        {field("stat2Value", "Stat 2 Value")}
        {field("stat2Label", "Stat 2 Label")}
        {field("stat3Value", "Stat 3 Value")}
        {field("stat3Label", "Stat 3 Label")}
      </div>

      <h3 style={{ marginTop: 20 }}>Mini Cards (3D Scene)</h3>
      <div className="admin-grid-2">
        {field("miniCard1Tag", "Card 1 Tag")}
        {field("miniCard1Title", "Card 1 Title")}
        {field("miniCard1Text", "Card 1 Text")}
        {field("miniCard2Tag", "Card 2 Tag")}
        {field("miniCard2Title", "Card 2 Title")}
        {field("miniCard2Text", "Card 2 Text")}
        {field("miniCard3Tag", "Card 3 Tag")}
        {field("miniCard3Title", "Card 3 Title")}
        {field("miniCard3Text", "Card 3 Text")}
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
        <button className="admin-save-btn" onClick={handleSave}>Save Hero</button>
        {saved && <span className="admin-success-msg">✓ Saved!</span>}
      </div>
    </div>
  );
}
