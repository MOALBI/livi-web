@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo [1/2] Building site into the "dist" folder...
call npm run build
if errorlevel 1 (
  echo Build failed.
  pause
  exit /b 1
)
echo.
echo [2/2] Opening THIS file only (not the small index.html in the project root):
echo       %cd%\dist\index.html
echo.
start "" "%cd%\dist\index.html"
