@echo off
echo 🔥 Launching Aether Enhanced Modules...
start "" cmd /c node flamebound_echo_voice.js
timeout /t 2 >nul
start "" cmd /c node offline_llm_stub.js
timeout /t 2 >nul
call aether_usb_deploy.bat