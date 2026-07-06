'use strict';

const { Op, fn, col, literal } = require('sequelize');
const { Task } = require('../models');
const { NotFoundError } = require('../middlewares/errorHandler');

/**
 * Lấy tổng quan số lượng task (không phụ thuộc filter).
 * @returns {Promise<{ total, completed, pending }>}
 */
const getStats = async () => {
  const [total, completed] = await Promise.all([
    Task.count(),
    Task.count({ where: { status: 'completed' } }),
  ]);
  return { total, completed, pending: total - completed };
};

/**
 * Lấy danh sách task, hỗ trợ filter, search và phân trang.
 * @param {string} status  - 'all' | 'pending' | 'completed'
 * @param {string} search  - chuỗi tìm kiếm trong title (LIKE, case-insensitive)
 * @param {number} page    - trang hiện tại (bắt đầu từ 1)
 * @param {number} limit   - số task mỗi trang
 * @returns {Promise<{ tasks, total, totalPages, page, limit }>}
 */
const getAllTasks = async (status = 'all', search = '', page = 1, limit = 15) => {
  const where = {};

  // Lọc theo status
  if (status && status !== 'all') {
    where.status = status;
  }

  // Tìm kiếm theo title (LIKE, không phân biệt hoa thường)
  if (search && search.trim() !== '') {
    where.title = { [Op.like]: `%${search.trim()}%` };
  }

  const offset = (page - 1) * limit;

  const { count, rows } = await Task.findAndCountAll({
    where,
    order: [['created_at', 'DESC']], // Mới nhất trước
    attributes: ['id', 'title', 'description', 'status', 'created_at', 'updated_at'],
    limit,
    offset,
  });

  return {
    tasks: rows,
    total: count,
    totalPages: Math.ceil(count / limit) || 1,
    page,
    limit,
  };
};

/**
 * Tạo task mới.
 * @param {{ title: string, description?: string }} data
 * @returns {Promise<Task>}
 */
const createTask = async ({ title, description }) => {
  const task = await Task.create({
    title: title.trim(),
    description: description ? description.trim() : null,
    status: 'pending',
  });
  return task;
};

/**
 * Cập nhật task theo id.
 * @param {number} id
 * @param {{ title?: string, description?: string }} data
 * @returns {Promise<Task>}
 */
const updateTask = async (id, { title, description }) => {
  const task = await Task.findByPk(id);
  if (!task) throw new NotFoundError('Không tìm thấy công việc');

  if (title !== undefined) task.title = title.trim();
  if (description !== undefined) task.description = description ? description.trim() : null;

  await task.save();
  return task;
};

/**
 * Toggle trạng thái task: pending ↔ completed.
 * @param {number} id
 * @returns {Promise<Task>}
 */
const toggleTask = async (id) => {
  const task = await Task.findByPk(id);
  if (!task) throw new NotFoundError('Không tìm thấy công việc');

  task.status = task.status === 'pending' ? 'completed' : 'pending';
  await task.save();
  return task;
};

/**
 * Xóa task theo id.
 * @param {number} id
 * @returns {Promise<void>}
 */
const deleteTask = async (id) => {
  const task = await Task.findByPk(id);
  if (!task) throw new NotFoundError('Không tìm thấy công việc');

  await task.destroy();
};

module.exports = { getStats, getAllTasks, createTask, updateTask, toggleTask, deleteTask };
