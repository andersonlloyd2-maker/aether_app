// preload.js — Aether Bridge (Phase 2)
const { contextBridge, ipcRenderer } = require('electron');

const VALID_SEND_CHANNELS = [
  'emotion','thought','voice','memory','overlay',
  'avatar','log','transcript','sentience','soul_echo'
];

contextBridge.exposeInMainWorld('AetherBridge', {
  sendToMain: (text) => ipcRenderer.invoke('simulate-voice', text),
  askLLM: (prompt) => ipcRenderer.invoke('llm:ask', prompt),
  putMemory: (event) => ipcRenderer.invoke('memory:put', event),
  searchMemory: (q) => ipcRenderer.invoke('memory:search', q),
  getLifecycle: () => ipcRenderer.invoke('lifecycle:get'),

  // Config
  getConfig: () => ipcRenderer.invoke('config:get'),
  setConfig: (patch) => ipcRenderer.invoke('config:set', patch),

  send: (channel, data) => {
    if (VALID_SEND_CHANNELS.includes(channel)) ipcRenderer.send(channel, data);
  },

  onToken: (cb) => ipcRenderer.on('llm:token', (_e, tok) => cb(tok)),
  onVoice: (cb) => ipcRenderer.on('voice', (_e, msg) => cb(msg)),
  onThought: (cb) => ipcRenderer.on('thought', (_e, msg) => cb(msg)),
});
