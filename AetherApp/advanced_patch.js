/**
 * advanced_patch.js
 * Automatically require and initialize all modules in advanced_systems/
 */
const fs = require('fs');
const path = require('path');

const systemsDir = path.join(__dirname, 'advanced_systems');
fs.readdirSync(systemsDir)
  .filter(file => file.endsWith('.js'))
  .forEach(file => {
    try {
      const mod = require(path.join(systemsDir, file));
      if (typeof mod.init === 'function') {
        mod.init();
      }
    } catch (e) {
      console.error('Failed to initialize advanced system', file, e);
    }
  });
