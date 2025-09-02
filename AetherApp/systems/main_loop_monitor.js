// main_loop_monitor.js — Aether Runtime Health Monitor

const fs = require('fs');
const path = require('path');

const STATUS_FILE = path.join(__dirname, '..', 'logs', 'runtime_status.json');
const CHECK_INTERVAL = 15000; // 15 seconds

function getStatus() {
  const status = {
    timestamp: new Date().toISOString(),
    memory: !!global.Aether?.memory,
    emotion: !!global.Aether?.emotion?.get,
    thought: !!global.Aether?.thought?.push,
    voice: !!global.Aether?.voice?.input && !!global.Aether.voice?.output,
    system: 'stable'
  };

  if (!status.memory || !status.thought) {
    status.system = 'degraded';
  }

  if (!status.emotion && !status.voice) {
    status.system = 'critical';
  }

  return status;
}

function logStatus() {
  const current = getStatus();
  console.log(`[Monitor] System: ${current.system} | Thought: ${current.thought} | Voice: ${current.voice}`);

  try {
    fs.writeFileSync(STATUS_FILE, JSON.stringify(current, null, 2));
  } catch (err) {
    console.warn('[Monitor] Failed to write status log:', err.message);
  }
}

function startHealthMonitor() {
  console.log('📊 [Monitor] Starting system health tracker...');
  logStatus();
  setInterval(logStatus, CHECK_INTERVAL);
}

module.exports = { startHealthMonitor };