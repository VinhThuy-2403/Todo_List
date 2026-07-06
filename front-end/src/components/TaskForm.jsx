import { useState, useEffect, useRef } from 'react';

/**
 * Form thêm task mới hoặc sửa task đang có.
 * @param {{ editingTask: object|null, onSubmit: fn, onCancel: fn }} props
 */
function TaskForm({ editingTask, onSubmit, onCancel }) {
  const [title, setTitle]             = useState('');
  const [description, setDescription] = useState('');
  const [error, setError]             = useState('');
  const [submitting, setSubmitting]   = useState(false);
  const [expanded, setExpanded]       = useState(false);
  const titleRef = useRef(null);

  const isEditing = Boolean(editingTask);

  // Điền data khi edit
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || '');
      setDescription(editingTask.description || '');
      setExpanded(true);
      setTimeout(() => titleRef.current?.focus(), 50);
    } else {
      setTitle('');
      setDescription('');
      setExpanded(false);
    }
    setError('');
  }, [editingTask]);

  const validate = () => {
    if (!title.trim()) {
      setError('Vui lòng nhập tiêu đề công việc');
      return false;
    }
    if (title.trim().length > 255) {
      setError('Tiêu đề tối đa 255 ký tự');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setError('');
    try {
      await onSubmit({ title: title.trim(), description: description.trim() || null });
      if (!isEditing) {
        setTitle('');
        setDescription('');
        setExpanded(false);
      }
    } catch (err) {
      setError(err.message || 'Có lỗi xảy ra, thử lại');
    } finally {
      setSubmitting(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onCancel?.();
    }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSubmit(e);
    }
  };

  return (
    <div className="px-6 py-4 border-b border-parchment-300">
      <form onSubmit={handleSubmit} onKeyDown={handleKeyDown} noValidate>
        {/* Title row */}
        <div className="flex gap-2 items-center">
          {/* Decorative bullet */}
          <span className="text-forest-400 text-lg flex-shrink-0 mt-0.5">✦</span>

          <div className="flex-1 relative">
            <input
              id="task-title-input"
              ref={titleRef}
              type="text"
              value={title}
              onChange={(e) => { setTitle(e.target.value); setError(''); }}
              onFocus={() => !isEditing && setExpanded(true)}
              placeholder={isEditing ? 'Sửa tiêu đề...' : 'Thêm công việc mới...'}
              maxLength={255}
              className={`
                w-full bg-transparent border-b-2 py-1.5 text-sm font-medium
                text-forest-800 placeholder-forest-300
                focus:outline-none transition-colors duration-200
                ${error ? 'border-red-400' : 'border-parchment-300 focus:border-forest-500'}
              `}
            />
            {title.length > 200 && (
              <span className="absolute right-0 -bottom-5 text-xs text-parchment-500">
                {title.length}/255
              </span>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-1.5 flex-shrink-0">
            {isEditing && (
              <button
                type="button"
                onClick={onCancel}
                className="px-3 py-1.5 text-xs text-forest-500 border border-parchment-300 rounded-lg hover:bg-parchment-100 transition-colors"
              >
                Hủy
              </button>
            )}
            <button
              id={isEditing ? 'btn-save-task' : 'btn-add-task'}
              type="submit"
              disabled={submitting || !title.trim()}
              className={`
                flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold
                transition-all duration-200
                ${submitting || !title.trim()
                  ? 'bg-parchment-200 text-parchment-400 cursor-not-allowed'
                  : 'bg-forest-600 text-white hover:bg-forest-700 active:scale-95 shadow-sm hover:shadow-md'
                }
              `}
            >
              {submitting ? (
                <span className="inline-block w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <span>{isEditing ? '💾' : '+'}</span>
              )}
              <span>{isEditing ? 'Lưu' : 'Thêm'}</span>
            </button>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <p className="mt-2 ml-6 text-xs text-red-500 flex items-center gap-1">
            <span>⚠️</span> {error}
          </p>
        )}

        {/* Description (expandable) */}
        {expanded && (
          <div className="mt-3 ml-6 animate-slide-down">
            <textarea
              id="task-description-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Thêm mô tả (tùy chọn)..."
              rows={2}
              className="w-full bg-white/40 border border-parchment-300 rounded-lg px-3 py-2 text-xs text-forest-700 placeholder-forest-300 focus:outline-none focus:border-forest-400 focus:bg-white/60 resize-none transition-all"
            />
            <p className="text-xs text-forest-300 mt-1">
              Nhấn <kbd className="px-1 py-0.5 bg-parchment-200 rounded text-forest-500 font-mono text-xs">Ctrl+Enter</kbd> để lưu nhanh
            </p>
          </div>
        )}
      </form>
    </div>
  );
}

export default TaskForm;
