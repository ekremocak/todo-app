import { useState } from "react";
import { PRIORITY_LABELS, CATEGORY_LABELS } from "../Interfaces/ITodo";

/**
 * TodoItem Bileşeni
 * Tek bir görev satırını gösterir.
 * Güncelleme (GÜNCELLE) ve silme (SİL) işlemlerini yönetir.
 */
const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editPriority, setEditPriority] = useState(todo.priority);
  const [editCategory, setEditCategory] = useState(todo.category);
  const [editError, setEditError] = useState("");

  const handleSave = () => {
    if (!editText.trim()) { setEditError("Boş bırakılamaz!"); return; }
    onUpdate(todo.id, { text: editText.trim(), priority: editPriority, category: editCategory });
    setIsEditing(false);
    setEditError("");
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setEditPriority(todo.priority);
    setEditCategory(todo.category);
    setIsEditing(false);
    setEditError("");
  };

  const priorityInfo = PRIORITY_LABELS[todo.priority];
  const categoryInfo = CATEGORY_LABELS[todo.category];

  const createdDate = new Date(todo.createdAt).toLocaleDateString("tr-TR", {
    day: "2-digit", month: "short", year: "numeric",
  });

  return (
    <div className={`card mb-4 transition-all duration-200 ${todo.completed ? "opacity-60" : ""}`}>
      {isEditing ? (
        /* ── DÜZENLEME MODU ── */
        <div className="animate-fade-in">
          <p className="font-body text-xs text-ink-700/60 uppercase tracking-widest mb-3">
            Düzenleniyor...
          </p>
          <input
            type="text"
            value={editText}
            onChange={(e) => { setEditText(e.target.value); setEditError(""); }}
            className="input-field w-full mb-3"
            autoFocus
          />
          {editError && <p className="text-rose-500 text-sm mb-2">{editError}</p>}

          <div className="grid grid-cols-2 gap-3 mb-4">
            <select value={editPriority} onChange={(e) => setEditPriority(e.target.value)} className="input-field">
              {Object.entries(PRIORITY_LABELS).map(([k, { label }]) => (
                <option key={k} value={k}>{label}</option>
              ))}
            </select>
            <select value={editCategory} onChange={(e) => setEditCategory(e.target.value)} className="input-field">
              {Object.entries(CATEGORY_LABELS).map(([k, { label, icon }]) => (
                <option key={k} value={k}>{icon} {label}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-2">
            <button onClick={handleSave} className="btn-primary flex-1 text-center text-sm">
              ✓ Kaydet
            </button>
            <button onClick={handleCancel} className="btn-secondary flex-1 text-center text-sm">
              ✕ İptal
            </button>
          </div>
        </div>
      ) : (
        /* ── GÖRÜNTÜLEME MODU ── */
        <div className="flex items-start gap-4">
          {/* Checkbox */}
          <button
            onClick={() => onToggle(todo.id)}
            className={`mt-0.5 w-6 h-6 flex-shrink-0 border-2 border-ink-800 transition-all duration-200 flex items-center justify-center ${
              todo.completed ? "bg-ink-900 text-cream-50" : "bg-cream-50 hover:bg-cream-200"
            }`}
            title={todo.completed ? "Tamamlandı — geri al" : "Tamamla"}
          >
            {todo.completed && <span className="text-xs font-bold">✓</span>}
          </button>

          {/* İçerik */}
          <div className="flex-1 min-w-0">
            <p className={`font-body text-base leading-snug ${todo.completed ? "line-through text-ink-700/50" : "text-ink-900"}`}>
              {todo.text}
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className={`font-mono text-xs px-2 py-0.5 border border-ink-800 ${priorityInfo.color}`}>
                {priorityInfo.label}
              </span>
              <span className="font-mono text-xs px-2 py-0.5 border border-ink-800 bg-cream-100 text-ink-800">
                {categoryInfo.icon} {categoryInfo.label}
              </span>
              <span className="font-mono text-xs text-ink-700/50">{createdDate}</span>
            </div>
          </div>

          {/* Eylem butonları */}
          <div className="flex gap-2 flex-shrink-0">
            <button
              onClick={() => setIsEditing(true)}
              className="w-8 h-8 border-2 border-ink-800 bg-amber-400 hover:bg-amber-500 shadow-paper-sm hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all duration-150 flex items-center justify-center text-ink-900"
              title="Düzenle"
            >
              ✎
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="w-8 h-8 border-2 border-ink-800 bg-rose-400 hover:bg-rose-500 shadow-paper-sm hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all duration-150 flex items-center justify-center text-white"
              title="Sil"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
