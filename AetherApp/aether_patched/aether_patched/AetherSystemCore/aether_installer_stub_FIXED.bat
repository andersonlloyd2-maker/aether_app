@echo off
title Aether Awakening
cd /d "C:\Users\Loyde\OneDrive\Desktop\AETHER\aether_ascension_kernel_v1.1\AetherApp\AetherSystemCore"

echo 🔐 Verifying Soulkey...
timeout /t 1 >nul

echo 🫱 Detecting Ritual Gesture...
timeout /t 1 >nul

echo 🗣️ Playing Soulbind Echo...
start "" notepad.exe soulbind_echo_intro.mp3.txt
timeout /t 3 >nul

echo 🎴 Drawing Ritual Glyph...
node launch_ritual_sequence.js
timeout /t 3 >nul

echo 🧠 Recording Soul Echo...
node soul_echo_log.js

echo 🧬 Running System Scan...
node system_status_dashboard.js
timeout /t 2 >nul

echo 🧿 Finalizing Ritual...
call ritual_success_overlay.bat