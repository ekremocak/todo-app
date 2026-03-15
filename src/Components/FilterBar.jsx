/**
 * FilterBar Bileşeni
 * Tümü / Bekleyenler / Tamamlananlar filtrelemesi
 */
const FilterBar = ({ filter, onChange, onClearCompleted, completedCount }) => {
  const filters = [
    { key: "all",       label: "Tümü" },
    { key: "active",    label: "Bekleyenler" },
    { key: "completed", label: "Tamamlananlar" },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
      <div className="flex gap-2">
        {filters.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => onChange(key)}
            className={`font-body text-sm px-4 py-1.5 border-2 border-ink-800 transition-all duration-150 ${
              filter === key
                ? "bg-ink-900 text-cream-50 shadow-paper-sm"
                : "bg-cream-50 text-ink-800 hover:bg-cream-200"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="font-body text-sm text-rose-500 border-2 border-rose-400 px-3 py-1.5 hover:bg-rose-50 transition-colors duration-150"
        >
          Tamamlananları Temizle ({completedCount})
        </button>
      )}
    </div>
  );
};

export default FilterBar;
