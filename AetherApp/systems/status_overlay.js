// status_overlay.js — Live HUD Overlay Engine

const { ipcMain } = require('electron');

function installOverlayHooks(win) {
  // Emotion relay
  global.Aether.emotion.onUpdate = (emotion) => {
    win.webContents.send('emotion', { emotion });
  };

  // Memory relay (optional)
  global.Aether.memory = (thought, response, tag = 'cognition') => {
    win.webContents.send('memory', { thought, response, tag });
    const oldMem = require('./memory_core').memoryThread;
    return oldMem(thought, response, tag);
  };

  console.log('[Overlay] HUD overlay hooks bound.');
}

module.exports = { installOverlayHooks };
