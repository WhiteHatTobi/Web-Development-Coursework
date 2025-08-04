@echo off
echo Starting Sneaker Store Project...
echo.

echo Checking if Node.js is installed...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Checking if MySQL is running...
netstat -an | findstr :3306 >nul 2>&1
if errorlevel 1 (
    echo WARNING: MySQL might not be running on port 3306
    echo Please make sure MySQL is started and the database 'sneaker_store' exists
    echo.
)

echo Installing dependencies...
echo Installing root dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install root dependencies
    pause
    exit /b 1
)

echo Installing frontend dependencies...
cd frontend
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install frontend dependencies
    pause
    exit /b 1
)

echo Installing backend dependencies...
cd ../backend
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)

cd ..

echo.
echo Starting servers...
echo Backend will run on http://localhost:5000
echo Frontend will run on http://localhost:5173
echo.

start "Backend Server" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo.
echo Servers are starting...
echo Please wait a moment for both servers to fully start.
echo.
echo If you see any errors, please check:
echo 1. MySQL is running and accessible
echo 2. Database 'sneaker_store' exists
echo 3. Ports 5000 and 5173 are available
echo.
pause 