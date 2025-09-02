// preload.js — Phase 3 bridge
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('AetherBridge', {
  // LLM & conversation
  sendToMain: (text) => ipcRenderer.invoke('simulate-voice', text),
  askLLM: (prompt) => ipcRenderer.invoke('llm:ask', prompt),
  onToken: (cb) => ipcRenderer.on('llm:token', (_e, tok) => cb(tok)),
  onVoice: (cb) => ipcRenderer.on('voice', (_e, msg) => cb(msg)),
  onThought: (cb) => ipcRenderer.on('thought', (_e, msg) => cb(msg)),

  // Memory
  putMemory: (event) => ipcRenderer.invoke('memory:put', event),
  searchMemory: (q) => ipcRenderer.invoke('memory:search', q),

  // Config
  getConfig: () => ipcRenderer.invoke('config:get'),
  setConfig: (patch) => ipcRenderer.invoke('config:set', patch),
});
