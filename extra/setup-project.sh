#!/bin/bash

echo "========================================"
echo "    KhatraKicks Project Setup"
echo "========================================"
echo

echo "[1/4] Installing backend dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Backend dependencies installation failed"
    exit 1
fi
echo "✅ Backend dependencies installed"

echo
echo "[2/4] Setting up database and seeding data..."
node setup.js
if [ $? -ne 0 ]; then
    echo "❌ Database setup failed"
    echo "Please check your MySQL connection and config.env file"
    exit 1
fi
echo "✅ Database setup completed"

echo
echo "[3/4] Installing frontend dependencies..."
cd ../frontend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Frontend dependencies installation failed"
    exit 1
fi
echo "✅ Frontend dependencies installed"

echo
echo "[4/4] Setup completed successfully!"
echo
echo "========================================"
echo "    Next Steps:"
echo "========================================"
echo
echo "1. Start the backend server:"
echo "   cd backend"
echo "   npm start"
echo
echo "2. In a new terminal, start the frontend:"
echo "   cd frontend"
echo "   npm run dev"
echo
echo "3. Open your browser to: http://localhost:5173"
echo
echo "4. Test accounts:"
echo "   - Normal User: john@gmail.com / john123"
echo "   - Normal User: Bahubali@gmail.com / bahubali123"
echo "   - Admin User: admin@gmail.com / admin123"
echo
echo "========================================" 