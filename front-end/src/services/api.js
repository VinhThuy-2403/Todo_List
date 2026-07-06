import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ── Request interceptor ───────────────────────────────────────
// Giai đoạn 2: thêm Authorization header ở đây
api.interceptors.request.use(
  (config) => {
    // const token = localStorage.getItem('token');
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor ──────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      (error.code === 'ECONNABORTED' ? 'Kết nối quá hạn, thử lại sau' : 'Có lỗi xảy ra');
    return Promise.reject(new Error(message));
  }
);

// ── Task API functions ────────────────────────────────────────

export const taskApi = {
  /** Lấy stats tổng thể (không phụ thuộc filter) */
  getStats: () => api.get('/tasks/stats'),

  /** Lấy danh sách task */
  getAll: (params = {}) => api.get('/tasks', { params }),

  /** Tạo task mới */
  create: (data) => api.post('/tasks', data),

  /** Cập nhật task */
  update: (id, data) => api.put(`/tasks/${id}`, data),

  /** Toggle trạng thái */
  toggle: (id) => api.patch(`/tasks/${id}/toggle`),

  /** Xóa task */
  delete: (id) => api.delete(`/tasks/${id}`),
};

export default api;