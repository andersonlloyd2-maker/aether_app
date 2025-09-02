// === preload.js — Full Aether Renderer Bridge: Thought, Emotion, Sentience, Avatar ===

const { contextBridge, ipcRenderer } = require('electron');

const VALID_SEND_CHANNELS = [
  'emotion', 'thought', 'voice', 'memory', 'overlay',
  'avatar', 'log', 'transcript', 'sentience', 'soul_echo'
];

contextBridge.exposeInMainWorld('AetherBridge', {
  // === Outbound Commands ===

  // 🎙 Inject a voice-style thought (used by input box)
  sendToMain: (text) => ipcRenderer.invoke('simulate-voice', text),

  // 🌐 Mobile Stream (App.js, React Native integration)
  streamThought: (text) => ipcRenderer.invoke('stream-mobile-thought', text),

  // ⚡ Secure IPC Dispatch
  send: (channel, data) => {
    if (VALID_SEND_CHANNELS.includes(channel)) {
      ipcRenderer.send(channel, data);
    } else {
      console.warn('[AetherBridge] Invalid send channel:', channel);
    }
  },

  // 🧠 Superintellect Activation
  toggleSuperintellect: (state) => ipcRenderer.send('toggle-superintellect', state),
  activateSuperintellect: () => ipcRenderer.invoke('activate-superintellect'),

  // 🎛 UI Channel Toggle
  toggleOverlayChannel: (type, state) =>
    ipcRenderer.invoke('toggle-channel', { type, enabled: state }),

  // 🎭 Avatar Controls
  updateAvatarState: (emotion) => ipcRenderer.send('avatar-update', emotion),


  // === Inbound Listeners ===

  onEmotion: (cb) => ipcRenderer.on('emotion', (_e, data) => cb(data)),
  onSentience: (cb) => ipcRenderer.on('sentience', (_e, data) => cb(data)),
  onThought: (cb) => ipcRenderer.on('thought', (_e, data) => cb(data)),
  onVoice: (cb) => ipcRenderer.on('voice', (_e, data) => cb(data)),
  onMemory: (cb) => ipcRenderer.on('memory', (_e, data) => cb(data)),
  onTranscript: (cb) => ipcRenderer.on('voice-transcript', (_e, data) => cb(data)),
  onSuperintellect: (cb) => ipcRenderer.on('superintellect', (_e, state) => cb(state)),
  onSoulGlyph: (cb) => ipcRenderer.on('soul_echo', (_e, glyph) => cb(glyph)),

  // === General Hooks ===
  receive: (channel, cb) => {
    ipcRenderer.on(channel, (_event, data) => cb(data));
  },

  invoke: (channel, data) => ipcRenderer.invoke(channel, data)
});
