#!/bin/bash

echo "========================================"
echo " BioTwin Frontend - Starting..."
echo "========================================"
echo ""

cd frontend

echo "Checking if Node.js is installed..."
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed or not in PATH"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo ""
echo "Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo ""
    echo "ERROR: Failed to install dependencies"
    exit 1
fi

echo ""
echo "Starting Angular development server..."
echo "Frontend will be available at: http://localhost:4200"
echo ""
echo "IMPORTANT: Make sure the backend is running on http://localhost:8080"
echo ""
echo "Press Ctrl+C to stop the frontend"
echo ""

npm start
