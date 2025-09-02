// src/preload.js

const { contextBridge, ipcRenderer } = require('electron');

// Correct path: preload.js is in src/, and avatar_ui.js lives in src/modules/
const AvatarUI = require('./modules/avatar_ui.js');

contextBridge.exposeInMainWorld('aetherAPI', {
  sendToAI: (msg) => ipcRenderer.invoke('ai-message', msg),
  onAIReply: (cb) => ipcRenderer.on('ai-reply', (event, data) => cb(data)),
  createAvatar: (canvasId) => new AvatarUI(canvasId),
  getMemory: () => ipcRenderer.invoke('get-memory'),
  getEmotion: () => ipcRenderer.invoke('get-emotion'),
  getKnowledge: () => ipcRenderer.invoke('get-knowledge')
});
