'use strict';

const { validationResult } = require('express-validator');

/**
 * Middleware kiểm tra kết quả validation từ express-validator.
 * Gọi trước controller để reject request không hợp lệ sớm.
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: errors.array()[0].msg,
      errors: errors.array(),
    });
  }
  next();
};

/**
 * Custom error class cho lỗi Not Found (404).
 */
class NotFoundError extends Error {
  constructor(message = 'Không tìm thấy tài nguyên') {
    super(message);
    this.name = 'NotFoundError';
    this.statusCode = 404;
  }
}

/**
 * Middleware bắt lỗi tập trung — đặt cuối cùng sau tất cả routes.
 */
const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${err.name}: ${err.message}`);

  if (err.name === 'NotFoundError') {
    return res.status(404).json({ message: err.message });
  }

  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({ message: err.errors[0].message });
  }

  if (err.name === 'SequelizeDatabaseError') {
    return res.status(400).json({ message: 'Lỗi cơ sở dữ liệu' });
  }

  return res.status(err.statusCode || 500).json({
    message: err.message || 'Lỗi máy chủ nội bộ',
  });
};

module.exports = { handleValidationErrors, errorHandler, NotFoundError };
