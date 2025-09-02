const fs = require('fs');
const path = require('path');

function activateModules() {
  const modulePath = path.join(__dirname, 'systems');
  fs.readdirSync(modulePath).forEach(file => {
    if (file.endsWith('.js')) {
      const mod = require(path.join(modulePath, file));
      if (mod.init) {
        mod.init();
        console.log(`[Registry] Activated ${file}`);
      }
    }
  });
}

module.exports = { activateModules };