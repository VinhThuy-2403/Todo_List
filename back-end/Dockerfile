FROM node:20-alpine

# Cài đặt bash để chạy script entrypoint nếu cần
RUN apk add --no-cache bash

WORKDIR /app

# Copy package config
COPY package*.json ./

# Cài đặt toàn bộ dependencies (bao gồm cả devDependencies để chạy migration)
RUN npm install

# Copy toàn bộ code
COPY . .

# Copy entrypoint script và phân quyền thực thi
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 5000

ENTRYPOINT ["/entrypoint.sh"]
