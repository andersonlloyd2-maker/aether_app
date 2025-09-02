
@echo off
echo 🔁 Aether Auto-Update Triggered
cd /d "%~dp0"
node check_for_updates.js
exit
