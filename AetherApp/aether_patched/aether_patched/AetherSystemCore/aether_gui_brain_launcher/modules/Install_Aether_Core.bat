
@echo off
echo Setting up Aether...
cd /d "%~dp0"
npm install --prefix .\AetherApp\AetherSystemCore
echo Starting Aether...
cd .\AetherApp\AetherSystemCore
start npm start
exit
