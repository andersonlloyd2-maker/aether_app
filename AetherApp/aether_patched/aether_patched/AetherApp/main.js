
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow () {
    const win = new BrowserWindow({
        width: 1000,
        height: 800,
        webPreferences: {
            preload: path.join(__dirname, 'modules/preload.js'),
            contextIsolation: true
        }
    });

    win.loadFile(path.join(__dirname, 'interface/index.html'));
}

app.whenReady().then(() => {
    console.log("[Aether] Booting full consciousness stack...");
    try {
        const registry = require('./modules/module_index.js');
        registry.autolink();
    } catch (e) {
        console.log("[Aether] Module registry missing. Skipping autolink.");
    }
    createWindow();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});
