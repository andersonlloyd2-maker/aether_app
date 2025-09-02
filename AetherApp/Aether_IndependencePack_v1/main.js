// main.js — Independence Pack v1 wiring
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1440,
    height: 900,
    title: 'AETHER Console',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}

function safeRequire(fp) {
  try { return require(fp); }
  catch (e) { console.warn(`[!] Failed to load ${path.basename(fp)}: ${e.message}`); return null; }
}

function wireAutonomy() {
  // lazy require to avoid crashing if files missing
  const permissionGate = safeRequire(path.join(__dirname, 'systems', 'permission_gate.js'));
  const skillRegistry  = safeRequire(path.join(__dirname, 'systems', 'skill_registry.js'));
  const planner        = safeRequire(path.join(__dirname, 'systems', 'planner.js'));
  const scheduler      = safeRequire(path.join(__dirname, 'systems', 'scheduler.js'));
  const autonomyLoop   = safeRequire(path.join(__dirname, 'systems', 'autonomy_loop.js'));
  const watchdog       = safeRequire(path.join(__dirname, 'systems', 'watchdog.js'));
  const memory         = safeRequire(path.join(__dirname, 'systems', 'memory_engine.js'));
  const lifecycle      = safeRequire(path.join(__dirname, 'systems', 'runtime_lifecycle.js'));
  const voice          = safeRequire(path.join(__dirname, 'systems', 'voice_output.js'));

  // init essentials
  if (lifecycle?.init) lifecycle.init({ win, ipcMain });
  if (memory?.init) memory.init({ baseDir: path.join(__dirname, 'data') });
  if (voice?.init) voice.init({ win });
  if (permissionGate?.init) permissionGate.init({ configDir: path.join(__dirname, 'config') });
  if (skillRegistry?.init) skillRegistry.init({ win });
  if (planner?.init) planner.init({ win });
  if (scheduler?.init) scheduler.init({ win });
  if (watchdog?.init) watchdog.init({ win });
  if (autonomyLoop?.init) autonomyLoop.init({ win });

  // seed a default goal queue if not present
  global.aetherGoalQueue = global.aetherGoalQueue || [];
  if (global.aetherGoalQueue.length === 0) {
    global.aetherGoalQueue.push('Create a short status report and save it to data/status_report.txt');
  }

  // IPC: enqueue goals from UI
  ipcMain.handle('goal:add', async (_e, text) => {
    global.aetherGoalQueue = global.aetherGoalQueue || [];
    global.aetherGoalQueue.push(text);
    win?.webContents.send('thought', { text:`[goal queued] ${text}`, source:'ui' });
    return { ok: true, size: global.aetherGoalQueue.length };
  });

  ipcMain.handle('goal:list', async () => {
    return global.aetherGoalQueue || [];
  });

  ipcMain.handle('goal:enable', async (_e, state) => {
    global.aetherAutonomyEnabled = !!state;
    return { enabled: global.aetherAutonomyEnabled };
  });
}

app.whenReady().then(() => {
  createWindow();
  wireAutonomy();
  setTimeout(() => {
    const lifecycle = safeRequire(path.join(__dirname, 'systems', 'runtime_lifecycle.js'));
    lifecycle?.setState?.('READY');
  }, 50);
});

app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
