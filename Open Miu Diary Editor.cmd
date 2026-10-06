@echo off
if not exist "%~dp0dist\MiuDiaryEditor.exe" (
  echo Build the app with build_windows.bat first.
  pause
  exit /b 1
)
start "" "%~dp0dist\MiuDiaryEditor.exe"
