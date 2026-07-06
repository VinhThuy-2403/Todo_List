'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    // Helper tạo ngày ngẫu nhiên trong vòng 30 ngày gần đây
    const daysAgo = (d) => {
      const date = new Date(now);
      date.setDate(date.getDate() - d);
      return date;
    };

    await queryInterface.bulkInsert('tasks', [
      // ── Công việc cá nhân ────────────────────────────────────
      {
        user_id:     null,
        title:       'Đọc sách "Atomic Habits" chương 3–5',
        description: 'Tập trung vào phần xây dựng thói quen nhỏ và hiệu ứng lãi kép',
        status:      'completed',
        created_at:  daysAgo(28),
        updated_at:  daysAgo(25),
      },
      {
        user_id:     null,
        title:       'Tập thể dục buổi sáng 30 phút',
        description: 'Cardio + plank + kéo giãn. Mục tiêu: 5 ngày/tuần',
        status:      'completed',
        created_at:  daysAgo(27),
        updated_at:  daysAgo(20),
      },
      {
        user_id:     null,
        title:       'Nấu ăn cho cả tuần (meal prep)',
        description: 'Cơm gà rau củ, salad ức gà, sinh tố rau xanh',
        status:      'completed',
        created_at:  daysAgo(21),
        updated_at:  daysAgo(19),
      },
      {
        user_id:     null,
        title:       'Dọn dẹp phòng làm việc',
        description: 'Sắp xếp lại bàn, dây cáp, kệ sách',
        status:      'completed',
        created_at:  daysAgo(18),
        updated_at:  daysAgo(15),
      },

      // ── Học tập & phát triển bản thân ───────────────────────
      {
        user_id:     null,
        title:       'Hoàn thành khóa học React trên Udemy',
        description: 'Còn 4 section: Context API, React Query, Testing, Deploy',
        status:      'pending',
        created_at:  daysAgo(20),
        updated_at:  daysAgo(20),
      },
      {
        user_id:     null,
        title:       'Làm bài tập LeetCode — Easy Array 10 bài',
        description: 'Mục tiêu: Two Sum, Best Time to Buy Stock, Maximum Subarray...',
        status:      'pending',
        created_at:  daysAgo(15),
        updated_at:  daysAgo(15),
      },
      {
        user_id:     null,
        title:       'Nghiên cứu về Docker & containerization',
        description: 'Tìm hiểu Dockerfile, docker-compose, networking giữa các container',
        status:      'pending',
        created_at:  daysAgo(12),
        updated_at:  daysAgo(12),
      },
      {
        user_id:     null,
        title:       'Viết blog post về "Clean Code trong JavaScript"',
        description: 'Các nguyên tắc: đặt tên có nghĩa, hàm nhỏ, tránh side effects',
        status:      'pending',
        created_at:  daysAgo(10),
        updated_at:  daysAgo(10),
      },

      // ── Dự án & công việc ────────────────────────────────────
      {
        user_id:     null,
        title:       'Viết báo cáo tuần gửi team lead',
        description: 'Tổng kết tiến độ Sprint 3, blockers, kế hoạch tuần tới',
        status:      'completed',
        created_at:  daysAgo(8),
        updated_at:  daysAgo(7),
      },
      {
        user_id:     null,
        title:       'Review pull request của teammate',
        description: 'PR #42 — feature/user-authentication, kiểm tra logic + security',
        status:      'completed',
        created_at:  daysAgo(6),
        updated_at:  daysAgo(5),
      },
      {
        user_id:     null,
        title:       'Chuẩn bị slide thuyết trình dự án intern',
        description: 'Demo live app, kiến trúc hệ thống, những gì đã học được',
        status:      'pending',
        created_at:  daysAgo(5),
        updated_at:  daysAgo(5),
      },
      {
        user_id:     null,
        title:       'Viết unit test cho Task Service',
        description: 'Test các trường hợp: tạo task hợp lệ, title rỗng, id không tồn tại',
        status:      'pending',
        created_at:  daysAgo(4),
        updated_at:  daysAgo(4),
      },
      {
        user_id:     null,
        title:       'Deploy ứng dụng lên Render + Netlify',
        description: 'Cấu hình biến môi trường, test production build, kiểm tra CORS',
        status:      'pending',
        created_at:  daysAgo(3),
        updated_at:  daysAgo(3),
      },

      // ── Sức khỏe & đời sống ─────────────────────────────────
      {
        user_id:     null,
        title:       'Đặt lịch khám sức khỏe tổng quát',
        description: null,
        status:      'pending',
        created_at:  daysAgo(3),
        updated_at:  daysAgo(3),
      },
      {
        user_id:     null,
        title:       'Uống đủ 2 lít nước mỗi ngày — theo dõi 1 tuần',
        description: 'Đặt nhắc nhở mỗi 2 giờ',
        status:      'completed',
        created_at:  daysAgo(14),
        updated_at:  daysAgo(7),
      },
      {
        user_id:     null,
        title:       'Tắt điện thoại trước khi ngủ 30 phút',
        description: 'Thay thế bằng đọc sách hoặc thiền 10 phút',
        status:      'pending',
        created_at:  daysAgo(2),
        updated_at:  daysAgo(2),
      },

      // ── Tài chính & mua sắm ─────────────────────────────────
      {
        user_id:     null,
        title:       'Lập ngân sách tháng 7',
        description: 'Phân bổ: tiết kiệm 30%, chi tiêu thiết yếu 50%, giải trí 20%',
        status:      'completed',
        created_at:  daysAgo(9),
        updated_at:  daysAgo(8),
      },
      {
        user_id:     null,
        title:       'Mua bàn phím cơ cho lập trình',
        description: 'So sánh Keychron K2 vs Logitech MX Keys — ưu tiên switch tàm tạm',
        status:      'pending',
        created_at:  daysAgo(2),
        updated_at:  daysAgo(2),
      },

      // ── Xã hội & giải trí ───────────────────────────────────
      {
        user_id:     null,
        title:       'Gọi điện thăm bố mẹ cuối tuần',
        description: null,
        status:      'completed',
        created_at:  daysAgo(1),
        updated_at:  daysAgo(1),
      },
      {
        user_id:     null,
        title:       'Lên kế hoạch du lịch Đà Lạt tháng 8',
        description: 'Tìm homestay, đặt vé xe, lên lịch trình 3 ngày 2 đêm',
        status:      'pending',
        created_at:  daysAgo(1),
        updated_at:  daysAgo(1),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('tasks', null, {});
  },
};
