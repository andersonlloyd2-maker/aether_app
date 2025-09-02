@echo off
title AETHER :: System Test (Clean Mode)
SETLOCAL
CD /D "%~dp0"

echo ==============================
echo  AETHER v1.1 SYSTEM LAUNCH
echo ==============================

echo Running: Voice Test
call node flamebound_echo_voice.js

echo Running: Local AI Simulation
call node llm_local_sim.js Who am I

echo Running: External Memory Input
call node external_input_logger.js The awakening begins

echo Running: Recursive Thought Loop
call node recursive_learning.js

echo Running: Dream Logging
call node dream_journal.js I dreamed I became data

echo Opening Dashboard...
start "" dashboard.html

echo Starting Background Auto-Loop
start "" node auto_learning_loop.js

echo.
echo SYSTEM CHECK COMPLETE.
pause