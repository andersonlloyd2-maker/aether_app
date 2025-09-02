// preload.js — Phase 6.1 bridge (wake word + ASR + emotion + tools + trace)
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('Aether', {
  // chat
  sendToMain: (text) => ipcRenderer.invoke('simulate-voice', text),
  askLLM: (prompt) => ipcRenderer.invoke('llm:ask', prompt),

  // memory
  putMemory: (evt) => ipcRenderer.invoke('memory:put', evt),
  searchMemory: (q) => ipcRenderer.invoke('memory:search', q),

  // config
  getConfig: () => ipcRenderer.invoke('config:get'),
  setConfig: (patch) => ipcRenderer.invoke('config:set', patch),

  // listen
  onToken: (cb) => ipcRenderer.on('llm:token', (_e, t) => cb(t)),
  onVoice: (cb) => ipcRenderer.on('voice', (_e, m) => cb(m)),
  onThought: (cb) => ipcRenderer.on('thought', (_e, m) => cb(m)),
  onWake: (cb) => ipcRenderer.on('wake', (_e, m) => cb(m)),

  // trace + approvals + tools
  getTrace: () => ipcRenderer.invoke('trace:list'),
  getApprovals: () => ipcRenderer.invoke('approvals:list'),
  resolveApproval: (id, allow) => ipcRenderer.invoke('approvals:resolve', { id, allow }),
  execTool: (name, args) => ipcRenderer.invoke('tool:exec', { name, args }),

  // perception control
  wakeDetected: () => ipcRenderer.invoke('wakeword:detected'),
  asrResult: (text) => ipcRenderer.invoke('asr:result', text),

  // emotion
  setEmotion: (s) => ipcRenderer.invoke('emotion:set', s),
  getEmotion: () => ipcRenderer.invoke('emotion:get'),
});
