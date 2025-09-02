// preload.js — UltraCore bridge
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('Aether', {
  sendToMain: (text) => ipcRenderer.invoke('simulate-voice', text),
  askLLM: (prompt) => ipcRenderer.invoke('llm:ask', prompt),
  onToken: (cb) => ipcRenderer.on('llm:token', (_e, tok) => cb(tok)),
  onVoice: (cb) => ipcRenderer.on('voice', (_e, msg) => cb(msg)),
  onLog: (cb) => ipcRenderer.on('log', (_e, msg) => cb(msg)),

  putMemory: (evt) => ipcRenderer.invoke('memory:put', evt),
  searchMemory: (q) => ipcRenderer.invoke('memory:search', q),

  getConfig: () => ipcRenderer.invoke('config:get'),
  setConfig: (patch) => ipcRenderer.invoke('config:set', patch),

  addGoal: (goal) => ipcRenderer.invoke('goal:add', goal),
  listGoals: () => ipcRenderer.invoke('goal:list'),
  enableAutonomy: (on) => ipcRenderer.invoke('goal:enable', on),

  listSkills: () => ipcRenderer.invoke('skills:list'),
});
