// preload.js — Phase 4 bridge
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('AetherBridge', {
  // Chat & LLM
  sendToMain: (text) => ipcRenderer.invoke('simulate-voice', text),
  askLLM: (prompt) => ipcRenderer.invoke('llm:ask', prompt),
  onToken: (cb) => ipcRenderer.on('llm:token', (_e, tok) => cb(tok)),
  onVoice: (cb) => ipcRenderer.on('voice', (_e, msg) => cb(msg)),
  onThought: (cb) => ipcRenderer.on('thought', (_e, msg) => cb(msg)),

  // Emotion / Telemetry
  onEmotion: (cb) => ipcRenderer.on('emotion', (_e, data) => cb(data)),
  onTelemetry: (cb) => ipcRenderer.on('telemetry', (_e, data) => cb(data)),

  // Memory
  putMemory: (evt) => ipcRenderer.invoke('memory:put', evt),
  searchMemory: (q) => ipcRenderer.invoke('memory:search', q),

  // Config
  getConfig: () => ipcRenderer.invoke('config:get'),
  setConfig: (patch) => ipcRenderer.invoke('config:set', patch),
});
