// main.js — Phase 2: lifecycle + IPC + config set/get + streaming
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1480,
    height: 940,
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
  return /(_ui|overlay|renderer)\.js$/i.test(name);
}

let lifecycle, llm, memory, voice;

function loadCore() {
  lifecycle = safeRequire(path.join(__dirname, 'systems', 'runtime_lifecycle.js'));
  llm = safeRequire(path.join(__dirname, 'systems', 'llm_bridge.js'));
  memory = safeRequire(path.join(__dirname, 'systems', 'memory_engine.js'));
  voice = safeRequire(path.join(__dirname, 'systems', 'voice_output.js'));

  if (lifecycle?.init) lifecycle.init({ win, ipcMain });
  if (memory?.init) memory.init({ baseDir: path.join(__dirname, 'data') });
  if (voice?.init) voice.init({ win });
}

function loadSystems() {
  const dir = path.join(__dirname, 'systems');
  if (!fs.existsSync(dir)) return;

  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.js')) continue;
    if (['runtime_lifecycle.js','llm_bridge.js','memory_engine.js','voice_output.js','utils_text.js'].includes(file)) continue;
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

function readConfig() {
  const fp = path.join(__dirname, 'config', 'llm.json');
  try { return JSON.parse(fs.readFileSync(fp, 'utf8')); }
  catch { return { backend: 'template', tts: true }; }
}
function writeConfig(cfg) {
  const dir = path.join(__dirname, 'config');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const fp = path.join(dir, 'llm.json');
  fs.writeFileSync(fp, JSON.stringify(cfg, null, 2));
}

function wireIPC() {
  ipcMain.handle('simulate-voice', async (_e, text) => {
    lifecycle?.setState?.('INTERACTIVE');
    win?.webContents.send('thought', { text, ts: Date.now(), source: 'ui' });
    const tokens = [];
    try {
      await llm.generateLLMResponse(text, { stream: (tok) => {
        tokens.push(tok);
        win?.webContents.send('llm:token', tok);
      }});
    } catch (e) {
      console.warn('[LLM] error', e.message);
    }
    const finalText = tokens.join('');
    memory?.put?.({ type: 'interaction', role: 'user', text, ts: Date.now() });
    memory?.put?.({ type: 'interaction', role: 'assistant', text: finalText, ts: Date.now() });
    const { tts=true } = readConfig();
    win?.webContents.send('voice', { say: finalText, tts });
    voice?.enqueue?.(finalText); // IPC echo queue
    return { ok: true };
  });

  ipcMain.handle('llm:ask', async (_e, prompt) => {
    const parts = [];
    await llm.generateLLMResponse(prompt, { stream: (tok) => {
      parts.push(tok);
      win?.webContents.send('llm:token', tok);
    }});
    const out = parts.join('');
    return { text: out };
  });

  ipcMain.handle('memory:put', async (_e, event) => {
    memory?.put?.(event);
    return { ok: true };
  });

  ipcMain.handle('memory:search', async (_e, q) => {
    const res = await memory?.search?.(q);
    return res || [];
  });

  ipcMain.handle('lifecycle:get', async () => {
    return { state: lifecycle?.getState?.() || 'UNKNOWN' };
  });

  // Config
  ipcMain.handle('config:get', async () => {
    return readConfig();
  });
  ipcMain.handle('config:set', async (_e, patch) => {
    const cfg = Object.assign({}, readConfig(), patch || {});
    writeConfig(cfg);
    return cfg;
  });
}

app.whenReady().then(() => {
  createWindow();
  wireIPC();
  loadCore();
  setTimeout(loadSystems, 50);
  lifecycle?.setState?.('READY');
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
