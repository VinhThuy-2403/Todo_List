#!/bin/bash

echo "Waiting for MySQL database (db:3306) to be ready..."
# Sử dụng npx wait-port để chờ database online
npx wait-port db:3306

echo "Database is ready. Running Sequelize migrations..."
npm run migrate

echo "Starting the NodeJS backend server..."
npm start
