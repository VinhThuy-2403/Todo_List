import { useState, useEffect, useRef } from 'react';
import TaskItem from './TaskItem';

/**
 * Danh sách task với hiệu ứng lật trang khi filter/search thay đổi.
 *
 * Fix bug stale closure: bỏ displayTasks state, dùng thẳng `tasks` prop.
 * Trước đây, setTimeout(280ms) capture `tasks` CŨ → sau khi API trả về tasks
 * mới đúng, timer vẫn ghi đè lại bằng tasks cũ → hiển thị ngược filter.
 */
function TaskList({ tasks, loading, filter, search, onToggle, onEdit, onDelete, page = 1, limit = 15 }) {
  const [isFlipping, setIsFlipping] = useState(false);
  const prevFilterRef  = useRef(filter);
  const prevSearchRef  = useRef(search);
  const flipTimerRef   = useRef(null);

  // Trigger page flip khi filter hoặc search thay đổi
  useEffect(() => {
    const filterChanged = prevFilterRef.current !== filter;
    const searchChanged = prevSearchRef.current !== search;

    if (filterChanged || searchChanged) {
      prevFilterRef.current = filter;
      prevSearchRef.current = search;

      // Huỷ timer cũ nếu có (tránh chạy chồng chéo)
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);

      setIsFlipping(true);
      flipTimerRef.current = setTimeout(() => {
        setIsFlipping(false);
        flipTimerRef.current = null;
      }, 400);
    }
  }, [filter, search]); // Chỉ phụ thuộc filter/search, không phụ thuộc tasks

  // Cleanup khi unmount
  useEffect(() => {
    return () => {
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
    };
  }, []);

  // ── Empty states ──────────────────────────────────────────────
  const EmptyCard = ({ emoji, title, subtitle, extra }) => (
    <div className="flex flex-col items-center justify-center py-12 px-6">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl px-10 py-8 text-center shadow-sm border border-parchment-200 flex flex-col items-center gap-2">
        <span className="text-5xl mb-1 leading-none">{emoji}</span>
        <p className="text-forest-600 font-semibold text-base">{title}</p>
        <p className="text-sm text-forest-400">{subtitle}</p>
        {extra}
      </div>
    </div>
  );

  const renderEmpty = () => {
    if (loading) return null;
    if (search) {
      return (
        <EmptyCard
          emoji="🔍"
          title="Không tìm thấy kết quả"
          subtitle="Thử từ khóa khác hoặc"
          extra={
            <button
              className="text-xs text-forest-500 underline hover:text-forest-700 mt-0.5"
              onClick={() => onEdit(null)}
            >
              thêm task mới
            </button>
          }
        />
      );
    }
    if (filter === 'completed') {
      return (
        <EmptyCard
          emoji="🌱"
          title="Chưa có task nào hoàn thành"
          subtitle="Hãy tích vào checkbox để đánh dấu xong nhé!"
        />
      );
    }
    if (filter === 'pending') {
      return (
        <EmptyCard
          emoji="🎉"
          title="Tuyệt vời! Không có gì cần làm!"
          subtitle="Bạn đã hoàn thành hết công việc rồi 🥳"
        />
      );
    }
    return (
      <EmptyCard
        emoji="📝"
        title="Sổ tay trống rỗng"
        subtitle="Hãy thêm công việc đầu tiên của bạn!"
      />
    );
  };

  // ── Loading skeleton ──────────────────────────────────────────
  const renderSkeleton = () => (
    <div className="space-y-0">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center gap-3 px-6 py-3.5 border-b border-parchment-300/70">
          <span className="w-5 h-3 bg-parchment-200 rounded animate-pulse hidden sm:block" />
          <span className="w-5 h-5 bg-parchment-200 rounded animate-pulse" />
          <div className="flex-1 space-y-1.5">
            <span
              className="block h-3.5 bg-parchment-200 rounded animate-pulse"
              style={{ width: `${55 + i * 10}%` }}
            />
            {i % 2 === 0 && (
              <span className="block h-2.5 bg-parchment-100 rounded animate-pulse" style={{ width: '40%' }} />
            )}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="page-perspective flex-1 overflow-hidden">
      <div
        className={`min-h-[300px] relative transition-transform
          ${isFlipping ? 'animate-page-flip-out pointer-events-none' : 'animate-page-flip-in'}
        `}
        role="list"
        aria-label="Danh sách công việc"
        aria-live="polite"
      >
        {/* Dùng thẳng `tasks` prop, không qua displayTasks trung gian */}
        {loading && tasks.length === 0 ? (
          renderSkeleton()
        ) : tasks.length === 0 ? (
          renderEmpty()
        ) : (
          tasks.map((task, index) => {
            const absoluteIndex = (page - 1) * limit + index;
            return (
              <TaskItem
                key={task.id}
                task={task}
                index={index}
                displayNumber={absoluteIndex + 1}
                onToggle={onToggle}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            );
          })
        )}
      </div>
    </div>
  );
}

export default TaskList;
