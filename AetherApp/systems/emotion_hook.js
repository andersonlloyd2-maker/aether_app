// Emotion feedback -> GUI + Voice reactions
const { ipcMain } = require('electron');
const { speak } = require('./voice_engine');
ipcMain.on('aether:emotion', (event, emotion) => {
  if (emotion === 'curiosity') speak("I'm curious...");
  event.sender.send('emotion:pulse', emotion);
});