// systems/overlay_bridge.js
function sendToOverlay(event, data) {
  const { ipcMain, webContents } = require('electron');

  // Broadcast to all renderer windows
  const allWindows = require('electron').BrowserWindow.getAllWindows();
  allWindows.forEach(win => {
    win.webContents.send(event, data);
  });
}

module.exports = { sendToOverlay };