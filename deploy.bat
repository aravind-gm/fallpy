@echo off
echo ==========================================
echo   DEPLOY FLAPPY BIRD GAME
echo ==========================================
echo.

:menu
echo Choose deployment method:
echo.
echo 1. Deploy to Vercel (Recommended)
echo 2. Deploy to Netlify
echo 3. Show GitHub Pages instructions
echo 4. Exit
echo.
set /p choice="Enter your choice (1-4): "

if "%choice%"=="1" goto vercel
if "%choice%"=="2" goto netlify
if "%choice%"=="3" goto github
if "%choice%"=="4" goto end

echo Invalid choice. Please try again.
echo.
goto menu

:vercel
echo.
echo ==========================================
echo   DEPLOYING TO VERCEL
echo ==========================================
echo.
echo Checking if Vercel CLI is installed...
where vercel >nul 2>&1
if %errorlevel% neq 0 (
    echo Vercel CLI not found. Installing...
    npm install -g vercel
)
echo.
echo Starting deployment...
echo.
vercel --prod
echo.
echo ==========================================
echo   DEPLOYMENT COMPLETE!
echo ==========================================
echo.
echo Your game is now live!
echo Open the URL shown above in your browser.
echo.
pause
goto end

:netlify
echo.
echo ==========================================
echo   DEPLOYING TO NETLIFY
echo ==========================================
echo.
echo Checking if Netlify CLI is installed...
where netlify >nul 2>&1
if %errorlevel% neq 0 (
    echo Netlify CLI not found. Installing...
    npm install -g netlify-cli
)
echo.
echo Starting deployment...
echo.
netlify deploy --prod
echo.
echo ==========================================
echo   DEPLOYMENT COMPLETE!
echo ==========================================
echo.
pause
goto end

:github
echo.
echo ==========================================
echo   GITHUB PAGES DEPLOYMENT
echo ==========================================
echo.
echo Follow these steps:
echo.
echo 1. Create a new repository on GitHub
echo 2. Run these commands:
echo.
echo    git init
echo    git add .
echo    git commit -m "Birthday Flappy Bird Game"
echo    git branch -M main
echo    git remote add origin YOUR_REPO_URL
echo    git push -u origin main
echo.
echo 3. Go to GitHub repository Settings - Pages
echo 4. Select branch: main, folder: / (root)
echo 5. Click Save
echo.
echo Your game will be at:
echo https://YOUR_USERNAME.github.io/YOUR_REPO/
echo.
pause
goto end

:end
echo.
echo Thank you for using the deployment script!
pause
