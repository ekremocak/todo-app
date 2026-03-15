import { useState, useEffect } from "react";
import Header from "../Components/Header";
import TodoForm from "../Components/TodoForm";
import TodoList from "../Components/TodoList";
import FilterBar from "../Components/FilterBar";
import { createTodo } from "../Interfaces/ITodo";

/**
 * HomePage
 * Uygulamanın ana sayfası.
 * EKLE / LİSTELE / GÜNCELLE / SİL işlemlerini yönetir.
 */
const HomePage = () => {
  // LocalStorage'dan başlangıç verisini yükle
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem("todos");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [filter, setFilter] = useState("all");

  // Değişiklikleri LocalStorage'a kaydet
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // ── EKLE ──────────────────────────────────────────────
  const handleAdd = (text, priority, category) => {
    const newTodo = createTodo(text, priority, category);
    setTodos((prev) => [newTodo, ...prev]);
  };

  // ── TAMAMLA / GERİ AL ─────────────────────────────────
  const handleToggle = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  // ── SİL ───────────────────────────────────────────────
  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  // ── GÜNCELLE ──────────────────────────────────────────
  const handleUpdate = (id, updates) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  };

  // ── TAMAMLANANLARI TEMİZLE ────────────────────────────
  const handleClearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-cream-100">
      {/* Arka plan dokusu */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            #1a1208,
            #1a1208 1px,
            transparent 1px,
            transparent 32px
          )`,
        }}
      />

      <div className="relative max-w-2xl mx-auto px-4 py-12">
        <Header total={todos.length} completed={completedCount} />
        <TodoForm onAdd={handleAdd} />

        <FilterBar
          filter={filter}
          onChange={setFilter}
          onClearCompleted={handleClearCompleted}
          completedCount={completedCount}
        />

        <TodoList
          todos={todos}
          filter={filter}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onUpdate={handleUpdate}
        />

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t-2 border-ink-800/10 text-center">
          <p className="font-mono text-xs text-ink-700/30">
            github.com/ekremocak · todo-app · {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </div>
  );
};

export default HomePage;
