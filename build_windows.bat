@echo off
setlocal
cd /d "%~dp0"
set "MIU_BUILD_DIR=%~dp0target"
if defined CARGO_TARGET_DIR set "MIU_BUILD_DIR=%CARGO_TARGET_DIR%"
node build-frontend.cjs
if errorlevel 1 exit /b 1
cargo build --release --locked
if errorlevel 1 exit /b 1
if not exist dist mkdir dist
copy /y "%MIU_BUILD_DIR%\release\miu_diary_editor.exe" "dist\JournalEditor.exe" >nul
if errorlevel 1 (
  echo Could not replace the executable. Close Journal Editor and try again.
  exit /b 1
)
echo Ready: %CD%\dist\JournalEditor.exe


