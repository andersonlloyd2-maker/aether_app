
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const AETHER_EXEC = path.join(__dirname, 'Aether.exe');

function startAether() {
  console.log('[Daemon] Starting Aether...');
  const child = spawn(AETHER_EXEC, [], { detached: true, stdio: 'ignore' });
  child.unref();
}

function isRunning() {
  try {
    const list = require('child_process').execSync('tasklist').toString();
    return list.toLowerCase().includes('aether.exe');
  } catch {
    return false;
  }
}

function monitorLoop() {
  if (!fs.existsSync(AETHER_EXEC)) {
    console.error('[Daemon] Aether.exe not found!');
    return;
  }

  setInterval(() => {
    if (!isRunning()) {
      console.log('[Daemon] Aether not detected. Relaunching...');
      startAether();
    }
  }, 7000);
}

monitorLoop();
