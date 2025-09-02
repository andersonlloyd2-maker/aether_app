// main.js — Singularity Pack v1
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

let win;
let bus, lifecycle, configStore, memoryVec, graph, llm, tts, safety, router, autonomy, scheduler, watchdog, approvals, director;

function createWindow() {
  win = new BrowserWindow({
    width: 1520,
    height: 960,
    title: 'AETHER • Singularity v1',
    autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}

function safeReq(p){ try { return require(p); } catch(e){ console.warn('[!] load', p, e.message); return null; } }

function wireCore() {
  bus         = safeReq(path.join(__dirname, 'systems', 'event_bus.js'));
  lifecycle   = safeReq(path.join(__dirname, 'systems', 'lifecycle_fsm.js'));
  configStore = safeReq(path.join(__dirname, 'systems', 'config_store.js'));
  memoryVec   = safeReq(path.join(__dirname, 'systems', 'memory_vector.js'));
  graph       = safeReq(path.join(__dirname, 'systems', 'graph_memory.js'));
  llm         = safeReq(path.join(__dirname, 'systems', 'llm_bridge.js'));
  tts         = safeReq(path.join(__dirname, 'systems', 'voice_tts.js'));
  safety      = safeReq(path.join(__dirname, 'systems', 'tool_safety.js'));
  router      = safeReq(path.join(__dirname, 'systems', 'function_router.js'));
  approvals   = safeReq(path.join(__dirname, 'systems', 'approvals.js'));
  director    = safeReq(path.join(__dirname, 'agents', 'director_agent.js'));
  autonomy    = safeReq(path.join(__dirname, 'systems', 'autonomy_daemon.js'));
  scheduler   = safeReq(path.join(__dirname, 'systems', 'scheduler.js'));
  watchdog    = safeReq(path.join(__dirname, 'systems', 'watchdog.js'));

  bus?.init({ win });
  lifecycle?.init({ bus, win });
  configStore?.init({ configDir: path.join(__dirname, 'config') });
  memoryVec?.init({ baseDir: path.join(__dirname, 'data'), bus });
  graph?.init({ baseDir: path.join(__dirname, 'data'), bus });
  tts?.init({ win, bus });
  safety?.init({ bus, configStore });
  router?.init({ bus, skillsDir: path.join(__dirname, 'skills'), safety });
  approvals?.init({ bus, win });
  director?.init({ bus, llm, memory: memoryVec, graph, router, approvals, tts });
  autonomy?.init({ bus, director });
  scheduler?.init({ bus, autonomy });
  watchdog?.init({ bus });
}

function wireIPC(){
  // Chat / LLM
  ipcMain.handle('llm:ask', async (_e, prompt) => {
    const out = await llm.generate(prompt, { stream: t => win?.webContents.send('llm:token', t) });
    return { text: out };
  });
  ipcMain.handle('simulate-voice', async (_e, text) => {
    bus.emit('user:thought', { text });
    const res = await llm.generate(text, { stream: t => win?.webContents.send('llm:token', t) });
    memoryVec.put({ type:'interaction', role:'user', text, ts: Date.now() });
    memoryVec.put({ type:'interaction', role:'assistant', text: res, ts: Date.now() });
    tts.say(res);
    return { ok:true };
  });

  // Config
  ipcMain.handle('config:get', async () => configStore.getAll());
  ipcMain.handle('config:set', async (_e, patch) => { configStore.merge(patch); return configStore.getAll(); });

  // Memory & graph
  ipcMain.handle('memory:search', async (_e, q) => memoryVec.search(q));
  ipcMain.handle('graph:get', async () => graph.dump());
  ipcMain.handle('graph:query', async (_e, q) => graph.query(q));

  // Tools
  ipcMain.handle('tools:list', async () => router.list());
  ipcMain.handle('tools:execute', async (_e, { name, args }) => router.execute(name, args));

  // Approvals
  ipcMain.handle('approval:list', async () => approvals.list());
  ipcMain.handle('approval:resolve', async (_e, { id, allow }) => approvals.resolve(id, allow));

  // Autonomy
  ipcMain.handle('goal:add', async (_e, goal) => { autonomy.add(goal); return { ok:true }; });
  ipcMain.handle('goal:list', async () => autonomy.list());
  ipcMain.handle('goal:enable', async (_e, on) => { autonomy.enable(on); return { enabled: autonomy.enabled() }; });

  // Agents (Director entrypoint)
  ipcMain.handle('agent:run', async (_e, task) => director.runTask(task));
}

app.whenReady().then(()=>{ createWindow(); wireCore(); wireIPC(); lifecycle?.set('READY'); });
app.on('window-all-closed', ()=>{ if(process.platform!=='darwin') app.quit(); });
app.on('activate', ()=>{ if (BrowserWindow.getAllWindows().length===0) createWindow(); });
