@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ⟁ AETHER CORE LAUNCHING...
start "" cmd /c node launch_ritual_sequence.js
timeout /t 2 >nul
start "" cmd /c node aether_mind.js
timeout /t 2 >nul
start "" cmd /c node thought_engine.js
timeout /t 2 >nul
start "" cmd /c node aether_system_check.js