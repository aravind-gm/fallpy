@echo off
echo ==========================================
echo Flappy Bird Game - Setup
echo ==========================================
echo.
echo Installing dependencies...
pip install -r requirements.txt

if %errorlevel% equ 0 (
    echo.
    echo ✓ Installation successful!
    echo.
    echo To play the game:
    echo   1. Add your bird.png and flap.wav files to this folder
    echo   2. Run: python flappy_bird.py
    echo.
) else (
    echo.
    echo ✗ Installation failed. Please ensure Python and pip are installed.
    echo.
)
pause
