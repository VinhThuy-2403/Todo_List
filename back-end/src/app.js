require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const routes = require('./routes');
const { errorHandler } = require('./middlewares/errorHandler');

const app = express();

// ── Middleware ──────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Health check ────────────────────────────────────────────────
app.get('/api/v1/health', (req, res) => res.json({ status: 'ok' }));

// ── Routes ──────────────────────────────────────────────────────
app.use('/api/v1', routes);

// ── Error Handler (phải đặt cuối cùng) ─────────────────────────
app.use(errorHandler);

// ── Kết nối DB khi khởi động ────────────────────────────────────
sequelize
  .authenticate()
  .then(() => console.log('✅ Kết nối database thành công'))
  .catch((err) => console.error('❌ Lỗi kết nối database:', err));

module.exports = app;