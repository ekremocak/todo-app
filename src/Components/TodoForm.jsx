import { useState } from "react";
import { PRIORITY_LABELS, CATEGORY_LABELS } from "../Interfaces/ITodo";

/**
 * TodoForm Bileşeni
 * Yeni görev ekleme formunu render eder. (EKLE işlemi)
 */
const TodoForm = ({ onAdd }) => {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("medium");
  const [category, setCategory] = useState("other");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) {
      setError("Görev metni boş olamaz!");
      return;
    }
    if (text.trim().length < 2) {
      setError("Görev en az 2 karakter olmalıdır.");
      return;
    }
    onAdd(text, priority, category);
    setText("");
    setPriority("medium");
    setCategory("other");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="card mb-8">
      <h2 className="font-display text-2xl text-ink-900 mb-5 pb-3 border-b-2 border-ink-800">
        ✦ Yeni Görev Ekle
      </h2>

      {/* Görev metni */}
      <div className="mb-4">
        <label className="block font-body font-medium text-ink-800 mb-1.5 text-sm tracking-wide uppercase">
          Görev
        </label>
        <input
          type="text"
          value={text}
          onChange={(e) => { setText(e.target.value); setError(""); }}
          placeholder="Yapılacak görevi yaz..."
          className="input-field w-full"
          autoFocus
        />
        {error && (
          <p className="mt-1.5 text-rose-500 text-sm font-body animate-fade-in">{error}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-5">
        {/* Öncelik */}
        <div>
          <label className="block font-body font-medium text-ink-800 mb-1.5 text-sm tracking-wide uppercase">
            Öncelik
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="input-field w-full"
          >
            {Object.entries(PRIORITY_LABELS).map(([key, { label }]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>

        {/* Kategori */}
        <div>
          <label className="block font-body font-medium text-ink-800 mb-1.5 text-sm tracking-wide uppercase">
            Kategori
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input-field w-full"
          >
            {Object.entries(CATEGORY_LABELS).map(([key, { label, icon }]) => (
              <option key={key} value={key}>{icon} {label}</option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="btn-primary w-full text-center">
        + Görevi Ekle
      </button>
    </form>
  );
};

export default TodoForm;
