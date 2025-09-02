// main.js — safe boot + IPC wiring for Aether
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 820,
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

function isRendererOnly(fp) {
  try {
    const t = fs.readFileSync(fp, 'utf8');
    return /\b(document|window|ipcRenderer)\b/.test(t);
  } catch { return false; }
}

function shouldSkipByName(name) {
  // keep UI/overlay/renderer modules out of main
  return /(_ui|overlay|renderer)\.js$/i.test(name);
}

function loadSystems() {
  const dir = path.join(__dirname, 'systems');
  if (!fs.existsSync(dir)) return;

  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.js')) continue;
    const full = path.join(dir, file);
    if (shouldSkipByName(file) || isRendererOnly(full)) {
      console.log(`[~] Skipping renderer-only in main: ${file}`);
      continue;
    }
    const mod = safeRequire(full);
    if (!mod) continue;

    if (typeof mod.init === 'function') {
      try { mod.init({ app, win, ipcMain }); console.log(`[*] Initialized: ${file}`); }
      catch (e) { console.warn(`[!] Init failed for ${file}: ${e.message}`); }
    } else {
      console.log(`[+] Loaded module: ${file}`);
    }
  }
}

function wireIPC() {
  // matches the preload.js API the user provided
  ipcMain.handle('simulate-voice', async (_e, text) => {
    console.log('[Input]', text);
    // route into thought/LLM; echo for now
    win?.webContents.send('thought', { text, ts: Date.now() });
    win?.webContents.send('voice', { say: `Echo: ${text}` });
    return { ok: true };
  });

  ipcMain.handle('stream-mobile-thought', async (_e, text) => {
    console.log('[MobileThought]', text);
    win?.webContents.send('thought', { text, ts: Date.now(), source: 'mobile' });
    return { ok: true };
  });

  ipcMain.on('toggle-superintellect', (_e, state) => {
    console.log('[Superintellect]', state);
    win?.webContents.send('superintellect', !!state);
  });

  ipcMain.handle('activate-superintellect', async () => {
    win?.webContents.send('superintellect', true);
    return { ok: true };
  });

  ipcMain.handle('toggle-channel', async (_e, { type, enabled }) => {
    console.log('[OverlayChannel]', type, enabled);
    win?.webContents.send('overlay', { type, enabled });
    return { ok: true };
  });
}

app.whenReady().then(() => {
  createWindow();
  wireIPC();
  setTimeout(loadSystems, 100); // Defer so UI paints even if some modules explode
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
