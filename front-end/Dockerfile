# --- Stage 1: Build React/Vite App ---
FROM node:20-alpine AS build

WORKDIR /app

# Copy package config
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Định nghĩa biến môi trường VITE_API_URL lúc build
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

# Build dự án (kết quả ở thư mục /app/dist)
RUN npm run build

# --- Stage 2: Serve tĩnh bằng Nginx ---
FROM nginx:alpine

# Copy kết quả build từ stage trước
COPY --from=build /app/dist /usr/share/nginx/html

# Copy cấu hình nginx custom
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
