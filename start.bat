@echo off
echo Starting Smart Parking System...
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd server && node index.js"

timeout /t 3 /nobreak >nul

echo Starting Frontend Client...
start "Frontend Client" cmd /k "cd client && npm start"

echo.
echo Both servers are starting...
echo Backend will be available at: http://localhost:5000
echo Frontend will be available at: http://localhost:3000
echo.
echo Please wait for the React app to compile (this may take 30-60 seconds)
echo.
pause



