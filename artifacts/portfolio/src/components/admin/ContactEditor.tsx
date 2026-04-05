import { useState } from "react";
import { useContent, ContactItem } from "@/context/ContentContext";

export function ContactEditor() {
  const { content, updateSection } = useContent();
  const [form, setForm] = useState({ ...content.contact });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateSection("contact", form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateItem = (id: string, field: keyof ContactItem, value: string) => {
    setForm({
      ...form,
      contactItems: form.contactItems.map((item) => item.id === id ? { ...item, [field]: value } : item),
    });
  };

  const addItem = () => {
    const newItem: ContactItem = { id: Date.now().toString(), label: "Label", value: "Value" };
    setForm({ ...form, contactItems: [...form.contactItems, newItem] });
  };

  const removeItem = (id: string) => {
    setForm({ ...form, contactItems: form.contactItems.filter((i) => i.id !== id) });
  };

  const textField = (key: string, label: string, multiline = false) => (
    <div className="admin-field" key={key}>
      <label>{label}</label>
      {multiline ? (
        <textarea
          className="admin-input admin-textarea"
          value={(form as Record<string, string>)[key]}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        />
      ) : (
        <input
          className="admin-input"
          value={(form as Record<string, string>)[key]}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        />
      )}
    </div>
  );

  return (
    <div className="admin-panel">
      <h2>Contact Section</h2>

      <div className="admin-grid-2">
        {textField("badge", "Badge Text")}
        {textField("title", "Title")}
        {textField("cardTitle", "Card Title")}
        {textField("formTitle", "Form Title")}
      </div>
      {textField("subtitle", "Subtitle", true)}
      {textField("cardText", "Card Text", true)}

      <h3 style={{ marginTop: 20 }}>Contact Form Labels</h3>
      <div className="admin-grid-2">
        {textField("formNamePlaceholder", "Name Field Placeholder")}
        {textField("formEmailPlaceholder", "Email Field Placeholder")}
        {textField("formMessagePlaceholder", "Message Field Placeholder")}
        {textField("formButtonLabel", "Submit Button Label")}
      </div>

      <div style={{ marginTop: 20 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>Contact Items</h3>
          <button className="admin-save-btn" onClick={addItem} style={{ padding: "8px 16px" }}>+ Add Item</button>
        </div>

        {form.contactItems.map((item) => (
          <div key={item.id} className="admin-item-card">
            <div className="admin-item-card-header">
              <div style={{ display: "flex", gap: 10, flex: 1, flexWrap: "wrap" }}>
                <input
                  className="admin-input"
                  style={{ flex: 1, minWidth: 120 }}
                  value={item.label}
                  placeholder="Label"
                  onChange={(e) => updateItem(item.id, "label", e.target.value)}
                />
                <input
                  className="admin-input"
                  style={{ flex: 2, minWidth: 160 }}
                  value={item.value}
                  placeholder="Value"
                  onChange={(e) => updateItem(item.id, "value", e.target.value)}
                />
              </div>
              <div className="admin-item-actions">
                <button className="admin-btn-danger" onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
        <button className="admin-save-btn" onClick={handleSave}>Save Contact</button>
        {saved && <span className="admin-success-msg">✓ Saved!</span>}
      </div>
    </div>
  );
}
