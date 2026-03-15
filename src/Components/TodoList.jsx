import TodoItem from "./TodoItem";

/**
 * TodoList Bileşeni
 * Görevleri filtreler ve listeler. (LİSTELEME işlemi)
 */
const TodoList = ({ todos, filter, onToggle, onDelete, onUpdate }) => {
  const filtered = todos.filter((todo) => {
    if (filter === "active")    return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  if (filtered.length === 0) {
    return (
      <div className="text-center py-16 animate-fade-in">
        <p className="font-display text-5xl mb-4 opacity-20">◎</p>
        <p className="font-body text-ink-700/50 text-lg">
          {filter === "completed"
            ? "Henüz tamamlanan görev yok."
            : filter === "active"
            ? "Bekleyen görev bulunmuyor."
            : "Henüz hiç görev eklenmedi."}
        </p>
      </div>
    );
  }

  return (
    <div>
      {filtered.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
};

export default TodoList;
