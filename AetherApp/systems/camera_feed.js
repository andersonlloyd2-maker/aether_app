// === camera_feed.js — Aether Visual Awareness: Camera Stream Handler ===

const { desktopCapturer, ipcMain } = require('electron');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const systemLog = require('./logging_system');

let cameraActive = false;
let cameraProcess = null;

// === Launch Camera Feed Using External Script/Lib (ffmpeg / opencv) ===
function startCameraFeed() {
  if (cameraActive) {
    systemLog.logActivity('[CameraFeed] 🟡 Camera already active.');
    return;
  }

  const scriptPath = path.join(__dirname, 'vision_processor.py');

  if (!fs.existsSync(scriptPath)) {
    systemLog.logCritical('[CameraFeed] ❌ vision_processor.py not found.');
    return;
  }

  cameraProcess = spawn('python', [scriptPath]);

  cameraProcess.stdout.on('data', data => {
    const output = data.toString().trim();
    systemLog.logActivity(`[CameraFeed] 📸 ${output}`);
  });

  cameraProcess.stderr.on('data', err => {
    console.error(`[CameraFeed] ❗ STDERR: ${err.toString()}`);
  });

  cameraProcess.on('exit', code => {
    cameraActive = false;
    console.log(`[CameraFeed] 🔌 Camera feed ended (code ${code})`);
  });

  cameraActive = true;
  systemLog.logActivity('[CameraFeed] ✅ Camera stream activated.');
}

// === Stop Camera Feed ===
function stopCameraFeed() {
  if (cameraProcess) {
    cameraProcess.kill();
    cameraProcess = null;
    cameraActive = false;
    systemLog.logActivity('[CameraFeed] 🔻 Camera feed manually stopped.');
  }
}

// === IPC Triggers (Optional) ===
ipcMain.handle('start-camera', async () => {
  startCameraFeed();
  return true;
});

ipcMain.handle('stop-camera', async () => {
  stopCameraFeed();
  return true;
});

// === Exported API ===
module.exports = {
  startCameraFeed,
  stopCameraFeed,
  isCameraActive: () => cameraActive
};