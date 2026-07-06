import { useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import SearchFilterBar from '../components/SearchFilterBar';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import Pagination from '../components/Pagination';

// Số lỗ spiral: 5 trên mobile, 9 trên desktop
const SPIRAL_COUNT_MOBILE = 5;
const SPIRAL_COUNT        = 9;

/**
 * Toast notification component
 */
function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-medium toast-enter
        ${toast.type === 'error'
          ? 'bg-red-50 text-red-700 border border-red-200'
          : 'bg-forest-50 text-forest-700 border border-forest-200'
        }
      `}
      role="alert"
    >
      <span>{toast.message}</span>
    </div>
  );
}

/**
 * Trang chính — layout quyển sổ spiral notebook
 */
function TodoPage() {
  const {
    tasks,
    loading,
    toast,
    filter,
    search,
    page,
    pagination,
    globalStats,
    handleFilterChange,
    handleSearchChange,
    handlePageChange,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
  } = useTasks();

  const [editingTask, setEditingTask] = useState(null);

  const totalCount = pagination.total;

  const handleSubmit = async (data) => {
    if (editingTask) {
      await updateTask(editingTask.id, data);
      setEditingTask(null);
    } else {
      await addTask(data);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    // Scroll to top gently
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  return (
    <div className="min-h-screen flex items-start justify-center px-4 pt-8 pb-16">
      {/* ── Notebook container ─────────────────────────────────── */}
      <div className="w-full max-w-2xl">

        {/* Page title */}
        <div className="text-center mb-6">
          <h1 className="font-outfit text-3xl font-bold text-forest-800 tracking-tight">
            📓 My Notebook
          </h1>
          <p className="text-sm text-forest-500 mt-1 font-light">
            Ghi chép, theo dõi, hoàn thành — từng ngày một
          </p>
        </div>

        {/* ── Main notebook card ─────────────────────────────── */}
        <div
          className="relative bg-paper rounded-2xl overflow-hidden"
          style={{
            boxShadow: '6px 6px 30px rgba(0,0,0,0.15), -3px -3px 15px rgba(255,255,255,0.7), inset 0 0 0 1px rgba(212,197,169,0.3)',
          }}
        >
          {/* ── Spiral binding header ──────────────────────── */}
          <div
            className="relative flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4"
            style={{
              background: 'linear-gradient(135deg, #2d6a57 0%, #3d856c 50%, #52b788 100%)',
            }}
          >
            {/* Spiral holes — 5 trên mobile, 9 trên desktop */}
            <div className="flex items-center gap-3 sm:gap-4 flex-1 justify-center">
              {Array.from({ length: SPIRAL_COUNT }).map((_, i) => (
                <div
                  key={i}
                  className={`spiral-hole ${i >= SPIRAL_COUNT_MOBILE ? 'hidden sm:block' : ''}`}
                />
              ))}
            </div>

            {/* Progress pill (absolute) */}
            <div className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 flex items-center gap-1.5 sm:gap-2 bg-white/20 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 sm:py-1.5">
              <div className="w-12 sm:w-16 h-1.5 bg-white/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-500"
                  style={{ width: globalStats.total ? `${(globalStats.completed / globalStats.total) * 100}%` : '0%' }}
                />
              </div>
              <span className="text-xs text-white font-medium whitespace-nowrap">
                {globalStats.completed}/{globalStats.total}
              </span>
            </div>
          </div>

          {/* ── Notebook title strip ──────────────────────── */}
          <div
            className="px-6 py-3 flex items-center justify-between border-b-2 border-parchment-300"
            style={{ background: 'linear-gradient(to right, #f5ecd8, #faf5ec)' }}
          >
            <div className="flex items-center gap-3">
              <div className="w-1 h-6 bg-forest-500 rounded-full" />
              <div>
                <h2 className="font-outfit text-base font-semibold text-forest-800">
                  Danh sách công việc
                </h2>
                <p className="text-xs text-forest-400">
                  {new Date().toLocaleDateString('vi-VN', {
                    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
                  })}
                </p>
              </div>
            </div>

            {/* Refresh indicator */}
            {loading && (
              <div className="w-4 h-4 border-2 border-forest-300 border-t-forest-600 rounded-full animate-spin" />
            )}
          </div>

          {/* ── Search & Filter ───────────────────────────── */}
          <div style={{ background: '#faf5ec' }}>
            <SearchFilterBar
              filter={filter}
              search={search}
              onFilterChange={handleFilterChange}
              onSearchChange={handleSearchChange}
            />
          </div>

          {/* ── Task Form ─────────────────────────────────── */}
          <div style={{ background: '#faf5ec' }}>
            <TaskForm
              editingTask={editingTask}
              onSubmit={handleSubmit}
              onCancel={handleCancelEdit}
            />
          </div>

          {/* ── Task List (notebook body) ──────────────────── */}
          <div
            className="relative"
            style={{
              background: '#fefcf6',
              minHeight: '380px',
            }}
          >
            {/* Left margin line (red line of notebook) */}
            <div
              className="absolute left-[52px] top-0 bottom-0 w-px opacity-30 pointer-events-none"
              style={{ background: '#e57373' }}
            />

            <TaskList
              tasks={tasks}
              loading={loading}
              filter={filter}
              search={search}
              onToggle={toggleTask}
              onEdit={handleEdit}
              onDelete={deleteTask}
              page={pagination.page}
              limit={pagination.limit}
            />
          </div>

          {/* ── Pagination ────────────────────────────────── */}
          <Pagination
            pagination={pagination}
            onPageChange={handlePageChange}
            loading={loading}
          />

          {/* ── Notebook footer ───────────────────────────── */}
          <div
            className="px-6 py-3 flex items-center justify-between border-t border-parchment-300"
            style={{ background: 'linear-gradient(to right, #f5ecd8, #faf5ec)' }}
          >
            <span className="text-xs text-forest-400">
              {totalCount === 0
                ? 'Không có task nào'
                : `${totalCount} task · trang ${pagination.page}/${pagination.totalPages}`
              }
            </span>
            <div className="flex gap-1">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-1 h-1 rounded-full bg-parchment-400" />
              ))}
            </div>
          </div>
        </div>

        {/* Hint text */}
        <p className="text-center text-xs text-forest-400 mt-4 opacity-60">
          💡 Nhấn <kbd className="px-1 py-0.5 bg-white/50 rounded text-forest-500 font-mono">/</kbd> để tìm kiếm nhanh · Bấm 2 lần vào 🗑️ để xóa
        </p>
      </div>

      {/* Toast notifications */}
      <Toast toast={toast} />
    </div>
  );
}

export default TodoPage;
