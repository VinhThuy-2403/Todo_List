'use strict';

const taskService = require('../services/task.service');

/**
 * GET /api/v1/tasks
 * Query: status (all|pending|completed), search (string), page (number), limit (number)
 */
const getTasks = async (req, res, next) => {
  try {
    const { status = 'all', search = '', page = 1, limit = 15 } = req.query;
    const result = await taskService.getAllTasks(
      status,
      search,
      parseInt(page, 10),
      parseInt(limit, 10)
    );
    res.json({
      data: result.tasks,
      pagination: {
        page:       result.page,
        limit:      result.limit,
        total:      result.total,
        totalPages: result.totalPages,
      },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/v1/tasks
 * Body: { title, description? }
 */
const createTask = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const task = await taskService.createTask({ title, description });
    res.status(201).json({ data: task, message: 'Tạo công việc thành công' });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/v1/tasks/:id
 * Body: { title?, description? }
 */
const updateTask = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { title, description } = req.body;
    const task = await taskService.updateTask(id, { title, description });
    res.json({ data: task, message: 'Cập nhật công việc thành công' });
  } catch (err) {
    next(err);
  }
};

/**
 * PATCH /api/v1/tasks/:id/toggle
 */
const toggleTask = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const task = await taskService.toggleTask(id);
    res.json({ data: task, message: 'Cập nhật trạng thái thành công' });
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/v1/tasks/:id
 */
const deleteTask = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    await taskService.deleteTask(id);
    res.json({ message: 'Xóa công việc thành công' });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/v1/tasks/stats
 * Trả về tổng số task, số hoàn thành, số đang làm (không phụ thuộc filter).
 */
const getStats = async (req, res, next) => {
  try {
    const stats = await taskService.getStats();
    res.json({ data: stats });
  } catch (err) {
    next(err);
  }
};

module.exports = { getStats, getTasks, createTask, updateTask, toggleTask, deleteTask };
