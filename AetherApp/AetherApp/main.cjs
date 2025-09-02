const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });
  win.loadFile('index.html');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

const systemsDir = path.join(__dirname, 'systems');
fs.readdirSync(systemsDir).forEach(file => {
  try {
    require(path.join(systemsDir, file));
    console.log('[System]', file, 'initialized.');
  } catch (err) {
    console.error('[System] Failed to load ' + file + ':', err);
  }
});
