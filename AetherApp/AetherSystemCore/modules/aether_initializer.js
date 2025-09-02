// Aether Initializer - Loads patch interface at runtime
const { app } = require('electron');
const path = require('path');

const patch = require(path.join(__dirname, 'core_patch_interface.js'));
const core = { version: '2.2.0-patched', status: 'booting' };

app.whenReady().then(() => {
    patch(app, core);
});