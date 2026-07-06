import { useRef, useEffect } from 'react';

const FILTERS = [
  { value: 'all',       label: 'Tất cả',    emoji: '📋' },
  { value: 'pending',   label: 'Đang làm',  emoji: '⏳' },
  { value: 'completed', label: 'Hoàn thành', emoji: '✅' },
];

/**
 * Thanh tìm kiếm + lọc theo trạng thái.
 */
function SearchFilterBar({ filter, search, onFilterChange, onSearchChange }) {
  const inputRef = useRef(null);

  // Keyboard shortcut: "/" để focus search (desktop only)
  useEffect(() => {
    const handler = (e) => {
      if (
        e.key === '/' &&
        document.activeElement.tagName !== 'INPUT' &&
        document.activeElement.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className="px-4 sm:px-6 pt-4 pb-2 space-y-3">
      {/* Search input */}
      <div className="relative group">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-forest-400 transition-colors group-focus-within:text-forest-600">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
        </span>
        <input
          id="search-tasks"
          ref={inputRef}
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder='Tìm kiếm công việc...'
          className="w-full pl-9 pr-4 py-2.5 bg-white/60 border border-parchment-300 rounded-xl text-sm text-forest-800 placeholder-forest-300 focus:bg-white focus:border-forest-400 focus:ring-2 focus:ring-forest-200 transition-all duration-200"
        />
        {search && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-forest-400 hover:text-forest-600 transition-colors"
            title="Xóa tìm kiếm"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        )}
      </div>

      {/* Filter tabs — flex-wrap để không tràn trên mobile nhỏ */}
      <div className="flex flex-wrap gap-2 items-center" role="group" aria-label="Lọc theo trạng thái">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            id={`filter-${f.value}`}
            onClick={() => onFilterChange(f.value)}
            className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
              transition-all duration-200 whitespace-nowrap
              ${filter === f.value
                ? 'bg-forest-600 text-white shadow-md shadow-forest-200 scale-105'
                : 'bg-white/50 text-forest-600 border border-parchment-300 hover:bg-white hover:border-forest-300'
              }
            `}
          >
            <span>{f.emoji}</span>
            <span>{f.label}</span>
          </button>
        ))}

        {/* Label filter đang chọn — ẩn trên mobile nhỏ */}
        <span className="ml-auto text-xs text-forest-400 self-center font-medium hidden sm:inline">
          {filter === 'all' ? 'Tất cả' : FILTERS.find(f => f.value === filter)?.label}
        </span>
      </div>
    </div>
  );
}

export default SearchFilterBar;
