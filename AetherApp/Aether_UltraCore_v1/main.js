// main.js — Aether UltraCore v1
// Safe boot, event bus, hot module loader, autonomy/planner/skills, LLM streaming.

const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

let win, bus, registry, lifecycle, configStore, memory, llm, tts, safety, planner, autonomy, scheduler, watchdog;

function createWindow() {
  win = new BrowserWindow({
    width: 1480,
    height: 940,
    title: 'AETHER • UltraCore v1',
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

function hotRequire(modPath) {
  delete require.cache[require.resolve(modPath)];
  return safeRequire(modPath);
}

function wireCore() {
  bus       = safeRequire(path.join(__dirname, 'systems', 'event_bus.js'));
  registry  = safeRequire(path.join(__dirname, 'systems', 'module_registry.js'));
  lifecycle = safeRequire(path.join(__dirname, 'systems', 'lifecycle_fsm.js'));
  configStore = safeRequire(path.join(__dirname, 'systems', 'config_store.js'));
  memory    = safeRequire(path.join(__dirname, 'systems', 'memory_vector.js'));
  llm       = safeRequire(path.join(__dirname, 'systems', 'llm_bridge.js'));
  tts       = safeRequire(path.join(__dirname, 'systems', 'voice_tts.js'));
  safety    = safeRequire(path.join(__dirname, 'systems', 'tool_safety.js'));
  planner   = safeRequire(path.join(__dirname, 'systems', 'planner_agent.js'));
  autonomy  = safeRequire(path.join(__dirname, 'systems', 'autonomy_daemon.js'));
  scheduler = safeRequire(path.join(__dirname, 'systems', 'scheduler.js'));
  watchdog  = safeRequire(path.join(__dirname, 'systems', 'watchdog.js'));

  bus?.init({ win });
  lifecycle?.init({ bus, win });
  configStore?.init({ configDir: path.join(__dirname, 'config') });
  memory?.init({ baseDir: path.join(__dirname, 'data'), bus });
  tts?.init({ win, bus });
  safety?.init({ bus, configStore });
  planner?.init({ bus, llm, memory, skillsDir: path.join(__dirname, 'skills'), safety });
  autonomy?.init({ bus, planner, memory, configStore });
  scheduler?.init({ bus, autonomy });
  watchdog?.init({ bus });

  // dynamic registry (optional)
  registry?.init({ dir: path.join(__dirname, 'systems'), bus });
}

function wireIPC() {
  // Chat & LLM
  ipcMain.handle('llm:ask', async (_e, prompt) => {
    const out = await llm.generate(prompt, { stream: t => win?.webContents.send('llm:token', t) });
    return { text: out };
  });
  ipcMain.handle('simulate-voice', async (_e, text) => {
    bus.emit('user:thought', { text });
    const res = await llm.generate(text, { stream: t => win?.webContents.send('llm:token', t) });
    memory.put({ type:'interaction', role:'user', text, ts: Date.now() });
    memory.put({ type:'interaction', role:'assistant', text: res, ts: Date.now() });
    tts.say(res);
    return { ok: true };
  });

  // Memory
  ipcMain.handle('memory:put', async (_e, evt) => { memory.put(evt); return { ok:true }; });
  ipcMain.handle('memory:search', async (_e, q) => memory.search(q));

  // Config
  ipcMain.handle('config:get', async () => configStore.getAll());
  ipcMain.handle('config:set', async (_e, patch) => { configStore.merge(patch); return configStore.getAll(); });

  // Autonomy/Goals
  ipcMain.handle('goal:add', async (_e, goal) => { bus.emit('goal:add', goal); return { ok:true }; });
  ipcMain.handle('goal:list', async () => autonomy.list());
  ipcMain.handle('goal:enable', async (_e, on) => { autonomy.enable(on); return { enabled: autonomy.enabled() }; });

  // Skills
  ipcMain.handle('skills:list', async () => planner.listSkills());
}

function watchDev() {
  const watchTargets = ['systems','skills'].map(d => path.join(__dirname, d));
  for (const dir of watchTargets) {
    if (!fs.existsSync(dir)) continue;
    fs.watch(dir, { recursive: true }, (_ev, file) => {
      if (!file || !file.endsWith('.js')) return;
      try {
        win?.webContents.send('log', `[hot] reloading ${file}`);
        // naive hot reload (core may need restart)
      } catch {}
    });
  }
}

app.whenReady().then(() => {
  createWindow();
  wireCore();
  wireIPC();
  watchDev();
  lifecycle?.set('READY');
});

app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
