'use strict';

const { body, param, query } = require('express-validator');

/**
 * Rules validate khi tạo task mới (POST /tasks).
 */
const createTaskRules = [
  body('title')
    .exists({ checkFalsy: true })
    .withMessage('Title không được để trống')
    .bail()
    .isString()
    .withMessage('Title phải là chuỗi ký tự')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Title không được chỉ chứa khoảng trắng')
    .bail()
    .isLength({ max: 255 })
    .withMessage('Title tối đa 255 ký tự'),

  body('description')
    .optional({ nullable: true })
    .isString()
    .withMessage('Description phải là chuỗi ký tự')
    .trim(),
];

/**
 * Rules validate khi cập nhật task (PUT /tasks/:id).
 */
const updateTaskRules = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('ID phải là số nguyên dương'),

  body('title')
    .optional()
    .isString()
    .withMessage('Title phải là chuỗi ký tự')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Title không được để trống')
    .bail()
    .isLength({ max: 255 })
    .withMessage('Title tối đa 255 ký tự'),

  body('description')
    .optional({ nullable: true })
    .isString()
    .withMessage('Description phải là chuỗi ký tự')
    .trim(),
];

/**
 * Rules validate param :id (PATCH toggle, DELETE).
 */
const idParamRules = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('ID phải là số nguyên dương'),
];

/**
 * Rules validate query params (GET /tasks).
 */
const getTasksRules = [
  query('status')
    .optional()
    .isIn(['all', 'pending', 'completed'])
    .withMessage('Status chỉ được là: all, pending, completed'),

  query('search')
    .optional()
    .isString()
    .withMessage('Search phải là chuỗi ký tự')
    .trim(),

  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page phải là số nguyên dương'),

  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit phải từ 1 đến 100'),
];

module.exports = { createTaskRules, updateTaskRules, idParamRules, getTasksRules };
