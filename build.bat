@echo off
setlocal EnableExtensions
cd /d "%~dp0"

echo ============================================================
echo  FBX Geo Converter - Build WebAssembly for Windows
echo ============================================================
echo.

call :require git "Git" || goto :fail
call :require cmake "CMake" || goto :fail
call :require ninja "Ninja" || goto :fail

set "PYTHON_CMD="
where py >nul 2>nul && set "PYTHON_CMD=py -3"
if not defined PYTHON_CMD (
  where python >nul 2>nul && set "PYTHON_CMD=python"
)
if not defined PYTHON_CMD (
  echo [ERROR] Python 3 was not found in PATH.
  echo Install Python 3 and enable "Add Python to PATH".
  goto :fail
)

set "EMSDK_DIR=%CD%\.emsdk"
if not exist "%EMSDK_DIR%\emsdk.bat" (
  echo [1/5] Downloading Emscripten SDK...
  git clone --depth 1 https://github.com/emscripten-core/emsdk.git "%EMSDK_DIR%"
  if errorlevel 1 goto :fail
) else (
  echo [1/5] Emscripten SDK already exists.
)

pushd "%EMSDK_DIR%"
echo [2/5] Installing/updating Emscripten...
call emsdk.bat install latest
if errorlevel 1 (popd & goto :fail)
call emsdk.bat activate latest
if errorlevel 1 (popd & goto :fail)
call emsdk_env.bat
if errorlevel 1 (popd & goto :fail)
popd

echo [3/5] Configuring Assimp + WebAssembly...
if exist build-wasm rmdir /s /q build-wasm
call emcmake cmake -S . -B build-wasm -G Ninja -DCMAKE_BUILD_TYPE=Release
if errorlevel 1 goto :fail

echo [4/5] Building... The first build may take several minutes.
cmake --build build-wasm --config Release --parallel 2
if errorlevel 1 goto :fail

echo [5/5] Copying WASM files to web\...
if not exist "build-wasm\assimp.js" (
  echo [ERROR] No se genero build-wasm\assimp.js
  goto :fail
)
if not exist "build-wasm\assimp.wasm" (
  echo [ERROR] No se genero build-wasm\assimp.wasm
  goto :fail
)
copy /y "build-wasm\assimp.js" "web\assimp.js" >nul
copy /y "build-wasm\assimp.wasm" "web\assimp.wasm" >nul

for %%F in ("web\assimp.js" "web\assimp.wasm") do echo   OK: %%~nxF  %%~zF bytes

echo.
echo ============================================================
echo  BUILD COMPLETED
echo ============================================================
echo Now run start.bat to test the application.
echo.
pause
exit /b 0

:require
where %~1 >nul 2>nul
if errorlevel 1 (
  echo [ERROR] %~2 was not found in PATH.
  echo Install %~2, open a new terminal, and run build.bat again.
  exit /b 1
)
exit /b 0

:fail
echo.
echo ============================================================
echo  BUILD FAILED
echo ============================================================
echo Review the error message above.
echo.
pause
exit /b 1
