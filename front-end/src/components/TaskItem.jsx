import { useState, memo } from 'react';

/**
 * Một dòng task theo kiểu lined notebook.
 * @param {{ task: object, onToggle: fn, onEdit: fn, onDelete: fn }} props
 */
const TaskItem = memo(function TaskItem({ task, onToggle, onEdit, onDelete, index, displayNumber }) {
  const [deleting, setDeleting]   = useState(false);
  const [toggling, setToggling]   = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const isCompleted = task.status === 'completed';

  const handleToggle = async () => {
    if (toggling) return;
    setToggling(true);
    await onToggle(task.id);
    setToggling(false);
  };

  const handleDelete = async () => {
    if (!showConfirm) {
      setShowConfirm(true);
      setTimeout(() => setShowConfirm(false), 3000);
      return;
    }
    setDeleting(true);
    await onDelete(task.id);
  };

  /**
   * Hiển thị ngày tương đối nếu trong vòng 7 ngày,
   * ngày chính xác nếu lâu hơn.
   */
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const now  = new Date();
    const date = new Date(dateStr);
    const diffMs   = now - date;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Hôm nay';
    if (diffDays === 1) return 'Hôm qua';
    if (diffDays < 7)   return `${diffDays} ngày trước`;

    // Hơn 7 ngày → hiển thị ngày đầy đủ
    return date.toLocaleDateString('vi-VN', {
      day:   '2-digit',
      month: '2-digit',
      year:  'numeric',
    });
  };

  return (
    <div
      className="animate-task-in group relative flex items-start gap-3 px-6 py-3 border-b border-parchment-300/70 hover:bg-forest-50/40 transition-colors duration-150"
      style={{ animationDelay: `${index * 40}ms` }}
      role="listitem"
    >
      {/* Line number (decorative) */}
      <span className="hidden sm:block text-[10px] text-parchment-400 font-mono w-5 text-right mt-1 flex-shrink-0 select-none">
        {String(displayNumber).padStart(2, '0')}
      </span>

      {/* Checkbox */}
      <div className="flex-shrink-0 mt-0.5">
        <input
          id={`task-checkbox-${task.id}`}
          type="checkbox"
          checked={isCompleted}
          onChange={handleToggle}
          disabled={toggling}
          className="task-checkbox"
          aria-label={`Đánh dấu "${task.title}" là ${isCompleted ? 'chưa hoàn thành' : 'hoàn thành'}`}
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm leading-relaxed break-words transition-all duration-300 ${
            isCompleted
              ? 'task-completed-text text-forest-400 line-through decoration-forest-400'
              : 'text-forest-800 font-medium'
          }`}
        >
          {task.title}
        </p>
        {task.description && (
          <p className={`text-xs mt-0.5 leading-relaxed break-words ${
            isCompleted ? 'text-parchment-400' : 'text-forest-500'
          }`}>
            {task.description}
          </p>
        )}
        <span className="text-[10px] text-parchment-400 mt-0.5 block">
          {formatDate(task.created_at)}
        </span>
      </div>

      {/* Status badge */}
      <div className="flex-shrink-0 hidden sm:flex items-center">
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
          isCompleted
            ? 'bg-forest-100 text-forest-600'
            : 'bg-parchment-200 text-parchment-600'
        }`}>
          {isCompleted ? 'Xong' : 'Đang làm'}
        </span>
      </div>

      {/* Action buttons (hiện khi hover) */}
      <div className="flex-shrink-0 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
        {/* Edit */}
        <button
          id={`btn-edit-${task.id}`}
          onClick={() => onEdit(task)}
          className="p-1.5 text-forest-400 hover:text-forest-700 hover:bg-forest-100 rounded-lg transition-all"
          title="Chỉnh sửa"
          aria-label={`Chỉnh sửa "${task.title}"`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
        </button>

        {/* Delete với confirm */}
        <button
          id={`btn-delete-${task.id}`}
          onClick={handleDelete}
          disabled={deleting}
          className={`p-1.5 rounded-lg transition-all ${
            showConfirm
              ? 'bg-red-500 text-white hover:bg-red-600 animate-wiggle'
              : 'text-parchment-400 hover:text-red-500 hover:bg-red-50'
          }`}
          title={showConfirm ? 'Bấm lần nữa để xác nhận xóa' : 'Xóa'}
          aria-label={`Xóa "${task.title}"`}
        >
          {deleting ? (
            <span className="inline-block w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : showConfirm ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 9v4m0 4h.01"/>
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
          )}
        </button>
      </div>
    </div>
  );
});

export default TaskItem;
