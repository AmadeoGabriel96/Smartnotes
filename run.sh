#!/bin/bash

# SmartNotes - Startup Script for Linux/macOS
echo "------------------------------------------"
echo "Starting SmartNotes Deployment..."
echo "------------------------------------------"

# 1. Start Backend
echo "[1/2] Building and running Backend..."
cd backend
./mvnw clean install -DskipTests
# Running in background and saving logs
nohup ./mvnw spring-boot:run > backend.log 2>&1 &
echo "Backend is starting on port 8080..."

# 2. Start Frontend
echo "[2/2] Setting up Frontend..."
cd ../frontend
npm install
echo "Starting Frontend development server..."
npm run dev &

echo "------------------------------------------"
echo "Deployment initiated!"
echo "Backend Logs: backend/backend.log"
echo "Frontend: http://localhost:5173"
echo "------------------------------------------"