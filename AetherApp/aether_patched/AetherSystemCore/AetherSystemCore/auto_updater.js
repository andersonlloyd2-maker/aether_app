// File: AetherSystemCore/auto_updater.js
const { autoUpdater } = require('electron-updater');

function init(win) {
  autoUpdater.on('update-available', (info) => {
    win.webContents.send('update-available', info);
  });
  autoUpdater.on('update-downloaded', () => {
    win.webContents.send('update-downloaded');
  });
  setImmediate(() => {
    autoUpdater.checkForUpdatesAndNotify();
  });
}

module.exports = { init };
