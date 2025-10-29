#!/bin/bash

echo "========================================"
echo " BioTwin Backend - Starting..."
echo "========================================"
echo ""

cd backend

echo "Checking if Maven is installed..."
if ! command -v mvn &> /dev/null; then
    echo "ERROR: Maven is not installed or not in PATH"
    echo "Please install Maven from https://maven.apache.org/download.cgi"
    exit 1
fi

echo ""
echo "Starting Spring Boot application..."
echo "Backend will be available at: http://localhost:8080"
echo "WebSocket will be available at: ws://localhost:8080/ws/live"
echo ""
echo "Press Ctrl+C to stop the backend"
echo ""

mvn spring-boot:run
