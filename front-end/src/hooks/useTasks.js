import { useState, useEffect, useCallback, useRef } from 'react';
import { taskApi } from '../services/api';

const DEFAULT_LIMIT = 15;

/**
 * Custom hook quản lý toàn bộ state và logic gọi API cho danh sách task.
 */
export function useTasks() {
  const [tasks, setTasks]       = useState([]);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);
  const [toast, setToast]       = useState(null);

  // Filter & search state
  const [filter, setFilter]     = useState('all');
  const [search, setSearch]     = useState('');

  // Pagination state
  const [page, setPage]         = useState(1);
  const [pagination, setPagination] = useState({
    page: 1, limit: DEFAULT_LIMIT, total: 0, totalPages: 1,
  });

  // Stats tổng thể — luôn hiển thị toàn bộ, không phụ thuộc filter
  const [globalStats, setGlobalStats] = useState({ total: 0, completed: 0, pending: 0 });

  const searchDebounce = useRef(null);

  // ── Global stats (không phụ thuộc filter) ───────────────────
  const fetchGlobalStats = useCallback(async () => {
    try {
      const res = await taskApi.getStats();
      setGlobalStats(res.data.data || { total: 0, completed: 0, pending: 0 });
    } catch (_) { /* silent */ }
  }, []);

  // ── Toast helper ────────────────────────────────────────────
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // ── Fetch tasks ──────────────────────────────────────────────
  const fetchTasks = useCallback(async (statusFilter, searchQuery, pageNum) => {
    setLoading(true);
    setError(null);
    try {
      const params = { limit: DEFAULT_LIMIT, page: pageNum || 1 };
      if (statusFilter && statusFilter !== 'all') params.status = statusFilter;
      if (searchQuery && searchQuery.trim()) params.search = searchQuery.trim();

      const res = await taskApi.getAll(params);
      setTasks(res.data.data || []);
      setPagination(res.data.pagination || { page: 1, limit: DEFAULT_LIMIT, total: 0, totalPages: 1 });
    } catch (err) {
      setError(err.message);
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  // Fetch khi filter hoặc page thay đổi
  useEffect(() => {
    fetchTasks(filter, search, page);
  }, [filter, page]); // eslint-disable-line react-hooks/exhaustive-deps

  // Fetch stats tổng thể lần đầu
  useEffect(() => {
    fetchGlobalStats();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Handlers ─────────────────────────────────────────────────
  const handleSearchChange = useCallback((value) => {
    setSearch(value);
    if (searchDebounce.current) clearTimeout(searchDebounce.current);
    searchDebounce.current = setTimeout(() => {
      setPage(1); // Reset về trang 1 khi search
      fetchTasks(filter, value, 1);
    }, 400);
  }, [filter, fetchTasks]);

  const handleFilterChange = useCallback((value) => {
    setFilter(value);
    setPage(1); // Reset về trang 1 khi đổi filter
  }, []);

  const handlePageChange = useCallback((newPage) => {
    setPage(newPage);
    // Scroll lên đầu danh sách
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // ── Add task ─────────────────────────────────────────────────
  const addTask = useCallback(async ({ title, description }) => {
    try {
      await taskApi.create({ title: title.trim(), description: description?.trim() || null });
      showToast('✅ Thêm công việc thành công!');
      setPage(1);
      await Promise.all([fetchTasks(filter, search, 1), fetchGlobalStats()]);
    } catch (err) {
      showToast(err.message, 'error');
      throw err;
    }
  }, [filter, search, fetchTasks, fetchGlobalStats, showToast]);

  // ── Update task ──────────────────────────────────────────────
  const updateTask = useCallback(async (id, { title, description }) => {
    try {
      await taskApi.update(id, { title: title.trim(), description: description?.trim() || null });
      showToast('✏️ Cập nhật thành công!');
      await fetchTasks(filter, search, page);
    } catch (err) {
      showToast(err.message, 'error');
      throw err;
    }
  }, [filter, search, page, fetchTasks, showToast]);

  // ── Toggle task ──────────────────────────────────────────────
  const toggleTask = useCallback(async (id) => {
    // Optimistic update
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === 'pending' ? 'completed' : 'pending' } : t
      )
    );
    try {
      await taskApi.toggle(id);
      // Cập nhật stats tổng thể (progress bar)
      fetchGlobalStats();
      if (filter !== 'all') {
        await fetchTasks(filter, search, page);
      }
    } catch (err) {
      // Rollback
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, status: t.status === 'pending' ? 'completed' : 'pending' } : t
        )
      );
      showToast(err.message, 'error');
    }
  }, [filter, search, page, fetchTasks, fetchGlobalStats, showToast]);

  // ── Delete task ──────────────────────────────────────────────
  const deleteTask = useCallback(async (id) => {
    try {
      await taskApi.delete(id);
      showToast('🗑️ Đã xóa công việc');
      const remainingOnPage = tasks.length - 1;
      const targetPage = remainingOnPage === 0 && page > 1 ? page - 1 : page;
      setPage(targetPage);
      await Promise.all([fetchTasks(filter, search, targetPage), fetchGlobalStats()]);
    } catch (err) {
      showToast(err.message, 'error');
    }
  }, [tasks.length, filter, search, page, fetchTasks, fetchGlobalStats, showToast]);

  return {
    tasks,
    loading,
    error,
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
    fetchTasks,
  };
}
