/**
 * Component phân trang kiểu notebook — nút lật trang.
 */
function Pagination({ pagination, onPageChange, loading }) {
  const { page, totalPages, total, limit } = pagination;

  if (totalPages <= 1) return null;

  const from = (page - 1) * limit + 1;
  const to   = Math.min(page * limit, total);

  // Tạo danh sách số trang hiển thị (có "..." khi nhiều trang)
  const getPageNumbers = () => {
    const pages = [];
    const delta = 1; // số trang hiện xung quanh trang hiện tại

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= page - delta && i <= page + delta)
      ) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== '...') {
        pages.push('...');
      }
    }
    return pages;
  };

  return (
    <div className="flex flex-col items-center gap-2 px-6 py-4 border-t border-parchment-300"
         style={{ background: 'linear-gradient(to right, #f5ecd8, #faf5ec)' }}>

      {/* Info text */}
      <p className="text-xs text-forest-400">
        Hiển thị <span className="font-semibold text-forest-600">{from}–{to}</span> trong{' '}
        <span className="font-semibold text-forest-600">{total}</span> công việc
      </p>

      {/* Pagination controls */}
      <div className="flex items-center gap-1">

        {/* Prev */}
        <button
          id="pagination-prev"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1 || loading}
          className={`
            flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200
            ${page <= 1 || loading
              ? 'text-parchment-400 cursor-not-allowed'
              : 'text-forest-600 hover:bg-forest-100 hover:text-forest-800 active:scale-95'
            }
          `}
          title="Trang trước"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
          <span className="hidden sm:inline">Trước</span>
        </button>

        {/* Page numbers */}
        <div className="flex items-center gap-1">
          {getPageNumbers().map((p, idx) =>
            p === '...' ? (
              <span key={`ellipsis-${idx}`} className="w-8 text-center text-xs text-parchment-400 select-none">
                ···
              </span>
            ) : (
              <button
                key={p}
                id={`pagination-page-${p}`}
                onClick={() => onPageChange(p)}
                disabled={loading}
                className={`
                  w-8 h-8 rounded-lg text-xs font-medium transition-all duration-200
                  ${p === page
                    ? 'bg-forest-600 text-white shadow-md shadow-forest-200 scale-105'
                    : 'text-forest-600 hover:bg-forest-100 active:scale-95'
                  }
                `}
              >
                {p}
              </button>
            )
          )}
        </div>

        {/* Next */}
        <button
          id="pagination-next"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages || loading}
          className={`
            flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200
            ${page >= totalPages || loading
              ? 'text-parchment-400 cursor-not-allowed'
              : 'text-forest-600 hover:bg-forest-100 hover:text-forest-800 active:scale-95'
            }
          `}
          title="Trang tiếp"
        >
          <span className="hidden sm:inline">Tiếp</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

export default Pagination;
