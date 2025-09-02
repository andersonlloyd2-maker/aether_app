
// Aether Main Launch Module (Final Fixed)
import { app, BrowserWindow } from 'electron';
import path from 'path';
import fs from 'fs';

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });
    win.loadFile('index.html');
}

app.whenReady().then(() => {
    console.log("[Aether] System launching...");
    createWindow();
    linkAllSystems();
});

function linkAllSystems() {
    const moduleDir = path.join(__dirname, 'modules');
    const registry = [];

    fs.readdirSync(moduleDir).forEach(file => {
        if (file.endsWith('.js')) {
            const modulePath = path.join(moduleDir, file);
            try {
                const module = require(modulePath);
                if (typeof module.init === 'function') {
                    module.init();
                }
                registry.push({ name: file, path: modulePath });
            } catch (err) {
                console.warn(`[Aether] Error loading ${file}:`, err.message);
            }
        }
    });

    console.log("[Aether] Systems registered:", registry);
}
