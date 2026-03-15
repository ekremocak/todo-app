/**
 * Header Bileşeni
 */
const Header = ({ total, completed }) => {
  const remaining = total - completed;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <header className="mb-10">
      {/* Dekoratif çizgi */}
      <div className="flex items-center gap-3 mb-6">
        <div className="h-px flex-1 bg-ink-800/20" />
        <span className="font-mono text-xs text-ink-700/40 tracking-widest uppercase">
          ekremocak / todo-app
        </span>
        <div className="h-px flex-1 bg-ink-800/20" />
      </div>

      <h1 className="font-display text-6xl md:text-7xl text-ink-900 leading-none mb-2">
        Görev<br />
        <span className="text-amber-500">Defteri</span>
      </h1>
      <p className="font-body text-ink-700/60 mt-3 mb-6">
        Yapılacakları takip et, üstüne çiz, unut gitsin.
      </p>

      {/* İstatistikler */}
      {total > 0 && (
        <div className="flex items-center gap-6 mb-4">
          <div className="font-mono text-sm">
            <span className="text-ink-900 font-medium">{remaining}</span>
            <span className="text-ink-700/50"> bekliyor</span>
          </div>
          <div className="font-mono text-sm">
            <span className="text-sage-500 font-medium">{completed}</span>
            <span className="text-ink-700/50"> tamamlandı</span>
          </div>
          <div className="font-mono text-sm">
            <span className="text-ink-900 font-medium">{total}</span>
            <span className="text-ink-700/50"> toplam</span>
          </div>
        </div>
      )}

      {/* Progress bar */}
      {total > 0 && (
        <div className="h-2 bg-cream-200 border border-ink-800/30 overflow-hidden">
          <div
            className="h-full bg-ink-900 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      <div className="h-px bg-ink-800/20 mt-6" />
    </header>
  );
};

export default Header;
