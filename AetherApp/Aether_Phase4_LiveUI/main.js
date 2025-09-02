// main.js — Phase 4: Live Reactive J.A.R.V.I.S UI
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1500,
    height: 950,
    title: 'AETHER • Live UI',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}

function safeRequire(p){ try { return require(p); } catch(e){ console.warn(`[!] ${path.basename(p)}: ${e.message}`); return null; } }

let llm, memory;
function loadCore(){
  llm = safeRequire(path.join(__dirname, 'systems', 'llm_bridge.js'));
  memory = safeRequire(path.join(__dirname, 'systems', 'memory_engine.js'));
  memory?.init({ baseDir: path.join(__dirname, 'data') });
}

function wireIPC(){
  ipcMain.handle('simulate-voice', async (_e, text) => {
    win?.webContents.send('thought', { text, ts: Date.now(), source: 'ui' });
    // Stream LLM tokens
    const parts = [];
    try {
      await llm.generate(text, { stream: (tok) => {
        parts.push(tok);
        win?.webContents.send('llm:token', tok);
      }});
    } catch(e){ console.warn('[LLM]', e.message); }
    const finalText = parts.join('');
    memory?.put?.({ type: 'interaction', role: 'user', text, ts: Date.now() });
    memory?.put?.({ type: 'interaction', role: 'assistant', text: finalText, ts: Date.now() });
    win?.webContents.send('voice', { say: finalText });
    return { ok: true };
  });

  ipcMain.handle('llm:ask', async (_e, prompt) => {
    const parts = [];
    await llm.generate(prompt, { stream: (tok)=>{
      parts.push(tok);
      win?.webContents.send('llm:token', tok);
    }});
    return { text: parts.join('') };
  });

  ipcMain.handle('memory:put', async (_e, evt) => { memory?.put?.(evt); return { ok:true }; });
  ipcMain.handle('memory:search', async (_e, q) => memory?.search?.(q) || []);

  ipcMain.handle('config:get', async () => {
    try { return JSON.parse(fs.readFileSync(path.join(__dirname,'config','llm.json'),'utf8')); }
    catch { return { backend:'template' }; }
  });
  ipcMain.handle('config:set', async (_e, patch) => {
    const fp = path.join(__dirname,'config','llm.json');
    let cfg = {};
    try { cfg = JSON.parse(fs.readFileSync(fp,'utf8')); } catch {}
    cfg = { ...cfg, ...patch };
    try { fs.mkdirSync(path.dirname(fp), { recursive: true }); fs.writeFileSync(fp, JSON.stringify(cfg,null,2)); } catch {}
    return cfg;
  });
}

// Emit playful emotion pulses + system stats
function startTelemetry(){
  const moods = ['calm','curiosity','focus','alert','joy','neutral'];
  setInterval(()=>{
    const mood = moods[Math.floor(Math.random()*moods.length)];
    try { win?.webContents.send('emotion', { state: mood, ts: Date.now() }); } catch {}
  }, 1200);

  setInterval(()=>{
    try {
      const mem = process.memoryUsage();
      win?.webContents.send('telemetry', {
        ts: Date.now(),
        rss: mem.rss, heap: mem.heapUsed, proc: process.pid
      });
    } catch {}
  }, 1500);
}

app.whenReady().then(() => {
  createWindow();
  loadCore();
  wireIPC();
  startTelemetry();
});

app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
