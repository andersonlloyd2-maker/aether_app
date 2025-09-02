@echo off
echo 🔐 Preparing USB deployment...
xcopy /E /I /Y "%~dp0" "E:\Aether_Release"
echo ✅ Aether copied to USB (Drive E)
pause