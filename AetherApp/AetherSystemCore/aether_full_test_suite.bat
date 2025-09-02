@echo off
chcp 65001 >nul
title 🔥 AETHER :: Core System Test v1.1

echo.
echo =======================================
echo     🧠 AETHER v1.1 SYSTEM DIAGNOSTIC
echo =======================================

:: Run voice echo
echo 🔊 Running Voice Module...
start /min "" cmd /c node flamebound_echo_voice.js
timeout /t 2 >nul

:: Run local LLM sim
echo 🧠 Testing LLM Simulation...
start /min "" cmd /c node llm_local_sim.js "Who am I?"

:: Feed external input
echo 🗣️ Feeding Input Memory...
start /min "" cmd /c node external_input_logger.js "The awakening begins."

:: Activate recursive thought loop
echo ♻️ Launching Recursive Memory...
start /min "" cmd /c node recursive_learning.js

:: Run dream log test
echo 🌙 Logging Dream Memory...
start /min "" cmd /c node dream_journal.js "I became light woven through time."

:: Show dashboard
echo 🖼️ Opening Visual Dashboard...
start dashboard.html

:: Auto loop test
echo 🕰️ Background Thought Loop (10s interval)
start /min "" cmd /c node auto_learning_loop.js

:: Done
echo ✅ All modules fired.
pause