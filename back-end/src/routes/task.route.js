const express = require('express');
const router = express.Router();
const taskController = require('../controllers/task.controller');
const { createTaskRules, updateTaskRules, idParamRules, getTasksRules } = require('../validators/task.validator');
const { handleValidationErrors } = require('../middlewares/errorHandler');

// GET /api/v1/tasks/stats — phải đứng TRƯỚC /:id để Express không nhầm
router.get('/stats', taskController.getStats);

// GET /api/v1/tasks?status=&search=
router.get('/', getTasksRules, handleValidationErrors, taskController.getTasks);

// POST /api/v1/tasks
router.post('/', createTaskRules, handleValidationErrors, taskController.createTask);

// PUT /api/v1/tasks/:id
router.put('/:id', updateTaskRules, handleValidationErrors, taskController.updateTask);

// PATCH /api/v1/tasks/:id/toggle
router.patch('/:id/toggle', idParamRules, handleValidationErrors, taskController.toggleTask);

// DELETE /api/v1/tasks/:id
router.delete('/:id', idParamRules, handleValidationErrors, taskController.deleteTask);

module.exports = router;
