// voice_input.js — Aether Unified Voice Handler

const { ipcMain } = require('electron');

function initializeVoiceInput(callback) {
  console.log('[VoiceInput] Listening for renderer transcript events...');

  // Bind to IPC channel from renderer
  ipcMain.on('simulate-voice', (event, transcript) => {
    console.log('[VoiceInput] Transcript received:', transcript);

    try {
      // Route to memory + thought if available
      const Aether = global.Aether || {};
      if (Aether.thought?.push) Aether.thought.push(transcript);
      if (Aether.thought?.inject) Aether.thought.inject(transcript);
      if (Aether.memory) Aether.memory(transcript, "[VoiceInput]");

      callback?.(transcript);
    } catch (err) {
      console.error('[VoiceInput] Error routing transcript:', err.message);
    }
  });
}

module.exports = { initializeVoiceInput };