# 📓 Modern Spiral Todo List

Một ứng dụng Todo List được thiết kế độc đáo theo phong cách **sổ tay lò xo (spiral notebook)**, hiệu ứng lật trang 3D mượt mà, giao diện thân thiện tối ưu cho cả máy tính và điện thoại.

🔗 **Link Demo:** [https://todo-list-lvt.netlify.app/](https://todo-list-lvt.netlify.app/)

---

## 🛠️ Công nghệ sử dụng (Tech Stack)

### **Frontend**
* **Framework:** ReactJS (phiên bản 18+)
* **Build Tool:** Vite (khởi động cực nhanh)
* **Styling:** Tailwind CSS & Custom CSS (quản lý giao diện, hiệu ứng lật trang)
* **API Client:** Axios (kèm Interceptor xử lý lỗi tập trung)

### **Backend**
* **Runtime:** NodeJS
* **Framework:** ExpressJS (tối giản, linh hoạt)
* **ORM:** Sequelize (quản lý models và migrations)
* **Database:** MySQL
* **Validation:** Express Validator (xác thực dữ liệu chặt chẽ)

### **DevOps & Deployment**
* **Database Cloud:** Aiven.io (MySQL Managed Service)
* **Backend Hosting:** Render.com (Web Service)
* **Frontend Hosting:** Netlify (Continuous Deployment)
* **Keep-alive Monitor:** UptimeRobot (giữ server luôn thức giấc)
* **Containerization:** Docker & Docker Compose (cho môi trường local/self-host)
* **Web Server (Docker environment):** Nginx (tối ưu hóa phân phối file tĩnh)

---

## 🚀 Hướng dẫn chạy dự án

Bạn có thể chạy dự án theo 2 cách dưới đây. Trước khi bắt đầu, hãy clone dự án về máy.

---

### 🔹 Cách 1: Chạy trực tiếp trên máy cục bộ (Local Run)

#### **Yêu cầu hệ thống:**
* Node.js (v18 hoặc mới hơn).
* MySQL Server.

#### **Bước 1: Cấu hình cơ sở dữ liệu**
1. Tạo một database mới:
   ```sql
   CREATE DATABASE todolist;
   ```
2. Vào thư mục `back-end`, tạo tệp `.env` từ `.env.example` và thiết lập thông số kết nối:
   ```env
   PORT=5000
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_NAME=todolist
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   ```

#### **Bước 2: Cài đặt và khởi chạy Backend**
Trong thư mục `back-end`:
1. Cài đặt các gói phụ thuộc:
   ```bash
   npm install
   ```
2. Chạy Migration tạo các bảng:
   ```bash
   npx sequelize-cli db:migrate
   ```
3. (Tùy chọn) Nạp dữ liệu mẫu:
   ```bash
   npm run seed
   ```
4. Khởi chạy server:
   ```bash
   npm run dev
   ```

#### **Bước 3: Cài đặt và khởi chạy Frontend**
Trong thư mục `front-end`:
1. Cài đặt các gói phụ thuộc:
   ```bash
   npm install
   ```
2. Khởi chạy ứng dụng:
   ```bash
   npm run dev
   ```

---

### 🔹 Cách 2: Chạy thông qua Docker

#### **Yêu cầu hệ thống:**
* Docker & Docker Compose.

#### **Các bước thực hiện:**

1. **Khởi động hệ thống:**
   Tại thư mục gốc của dự án, chạy lệnh:
   ```bash
   docker compose up -d --build
   ```

2. **Khởi tạo dữ liệu mẫu (Tùy chọn):**
   Chạy lệnh nạp 20 công việc mẫu vào database trong container:
   ```bash
   docker exec -it todo_backend npm run seed
   ```

3. **Truy cập ứng dụng:**
   * **Frontend:** [http://localhost](http://localhost) (Cổng 80)
   * **Backend API:** [http://localhost:5000/api/v1](http://localhost:5000/api/v1)

4. **Dừng hệ thống:**
   ```bash
   docker compose down
   ```
   *(Dùng lệnh `docker compose down -v` nếu muốn xóa sạch dữ liệu trong volume database)*

---

## ✨ Các tính năng nổi bật

* **Thiết kế Responsive:** Tương thích tốt trên thiết bị di động (các spiral binding và filter tự động co giãn thông minh).
* **Phân trang thông minh:** Giới hạn tối đa 15 công việc/trang giúp giao diện sổ gọn gàng, tăng tốc độ tải.
* **Thời gian thông minh:** Hiển thị thời gian tạo dạng tương đối: *Hôm nay, Hôm qua, x ngày trước* (quá 7 ngày sẽ tự hiển thị chính xác ngày/tháng/năm).
* **Quản lý trạng thái tổng thể:** Thanh tiến trình (progress bar) hiển thị số lượng hoàn thành thực tế trên toàn bộ danh sách, không bị ảnh hưởng bởi tab lọc hiện tại.
