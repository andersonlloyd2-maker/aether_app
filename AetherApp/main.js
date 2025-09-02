// main.js — Phase 6.1: Voice & Vision glue (wake-word + ASR + timeline trace + emotion)
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

let win;
function createWindow(){
  win = new BrowserWindow({
    width: 1520, height: 980, title: 'AETHER • Phase 6.1',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      experimentalFeatures: true // WebGPU
    }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}

function safeRequire(p){ try{return require(p);}catch(e){ console.warn('[!] load fail', p, e.message); return null; } }

let configStore = safeRequire(path.join(__dirname, 'systems','config_store.js'));
let memory = safeRequire(path.join(__dirname,'systems','memory_engine.js'));
let llm = safeRequire(path.join(__dirname,'systems','llm_bridge.js'));
let trace = safeRequire(path.join(__dirname,'systems','trace_bus.js'));
let approvals = safeRequire(path.join(__dirname,'systems','approvals.js'));
let router = safeRequire(path.join(__dirname,'systems','function_router.js'));
let emotion = safeRequire(path.join(__dirname,'systems','emotion_core.js'));

function wireCore(){
  configStore?.init({ configDir: path.join(__dirname,'config') });
  memory?.init({ baseDir: path.join(__dirname,'data') });
  trace?.init({ win });
  approvals?.init({ trace, configStore, win });
  router?.init({ trace, approvals, memory });
  emotion?.init({ trace });
}

function wireIPC(){
  // chat
  ipcMain.handle('simulate-voice', async (_e, text) => {
    trace.token('user', text);
    win?.webContents.send('thought', { text, ts: Date.now() });
    const tokens=[];
    await llm.generateLLMResponse(text, { stream: tok => { tokens.push(tok); win?.webContents.send('llm:token', tok); trace.token('llm', tok); } });
    const finalText = tokens.join('');
    memory.put({ type:'interaction', role:'user', text, ts: Date.now() });
    memory.put({ type:'interaction', role:'assistant', text: finalText, ts: Date.now() });
    win?.webContents.send('voice', { say: finalText });
    trace.event('assistant.final', { len: finalText.length });
    return { ok:true };
  });
  ipcMain.handle('llm:ask', async (_e, prompt) => {
    const parts=[]; await llm.generateLLMResponse(prompt, { stream: tok => { parts.push(tok); win?.webContents.send('llm:token', tok); trace.token('llm', tok); } });
    return { text: parts.join('') };
  });

  // memory
  ipcMain.handle('memory:put', async (_e, evt)=>{ memory.put(evt); trace.event('memory.put', evt); return {ok:true}; });
  ipcMain.handle('memory:search', async (_e, q)=>{ const res = await memory.search(q); trace.event('memory.search',{q, n:res.length}); return res; });

  // config
  ipcMain.handle('config:get', async ()=>configStore.getAll());
  ipcMain.handle('config:set', async (_e, patch)=>{ configStore.merge(patch); return configStore.getAll(); });

  // trace
  ipcMain.handle('trace:list', async ()=>trace.list());

  // approvals + tools
  ipcMain.handle('approvals:list', async ()=>approvals.list());
  ipcMain.handle('approvals:resolve', async (_e, {id, allow})=>approvals.resolve(id, allow));
  ipcMain.handle('tool:exec', async (_e, {name, args})=>router.exec(name, args));

  // perception: wakeword + asr control (renderer drives audio capture)
  ipcMain.handle('wakeword:detected', async ()=>{ trace.event('wakeword.detected',{}); win?.webContents.send('wake', { ts: Date.now() }); return { ok:true }; });
  ipcMain.handle('asr:result', async (_e, text)=>{ trace.event('asr.result', { text }); win?.webContents.send('thought',{ text, ts: Date.now(), source:'asr' }); const resp = await llm.generateLLMResponse(text, { stream: tok => win?.webContents.send('llm:token', tok) }); return { ok:true }; });

  // emotion
  ipcMain.handle('emotion:set', async (_e, s)=>{ emotion.set(s); return { state: emotion.get() }; });
  ipcMain.handle('emotion:get', async ()=>({ state: emotion.get() }));
}

app.whenReady().then(()=>{ createWindow(); wireCore(); wireIPC(); });
app.on('activate', ()=>{ if(BrowserWindow.getAllWindows().length===0) createWindow(); });
app.on('window-all-closed', ()=>{ if(process.platform!=='darwin') app.quit(); });
