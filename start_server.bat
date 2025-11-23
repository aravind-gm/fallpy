@echo off
echo ==========================================
echo Flappy Bird Birthday Game - Web Server
echo ==========================================
echo.
echo Starting local web server...
echo.
echo The game will open in your browser at:
echo http://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo.

cd /d "%~dp0"
python -m http.server 8000

if errorlevel 1 (
    echo.
    echo Error: Could not start server.
    echo Make sure Python is installed and added to PATH.
    echo.
    pause
)
