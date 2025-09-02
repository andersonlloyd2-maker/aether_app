const fs = require('fs');
const path = require('path');

module.exports.linkModules = function () {
  const modulesPath = path.join(__dirname);
  fs.readdirSync(modulesPath).forEach(file => {
    if (file.endsWith('.js') && file !== 'module_registry.js') {
      try {
        require(path.join(modulesPath, file));
        console.log('[Aether] Module linked:', file);
      } catch (e) {
        console.warn('[Aether] Failed to load', file, e.message);
      }
    }
  });
};