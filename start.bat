@echo off
setlocal EnableExtensions
cd /d "%~dp0"

echo ============================================================
echo  FBX Geo Converter - Local server
echo ============================================================
echo.

if not exist "web\assimp.js" (
  echo [ERROR] web\assimp.js is missing.
  echo Run build.bat first.
  echo.
  pause
  exit /b 1
)
if not exist "web\assimp.wasm" (
  echo [ERROR] web\assimp.wasm is missing.
  echo Run build.bat first.
  echo.
  pause
  exit /b 1
)

set "PYTHON_CMD="
where py >nul 2>nul && set "PYTHON_CMD=py -3"
if not defined PYTHON_CMD (
  where python >nul 2>nul && set "PYTHON_CMD=python"
)
if not defined PYTHON_CMD (
  echo [ERROR] Python 3 was not found.
  echo Install Python 3 or start another HTTP server inside web\.
  echo.
  pause
  exit /b 1
)

echo Opening http://localhost:8000/
echo Press Ctrl+C in this window to stop the server.
echo.
start "" cmd /c "timeout /t 2 /nobreak >nul & start "" http://localhost:8000/"
cd /d "%~dp0web"
%PYTHON_CMD% -m http.server 8000
