// test_all_systems.js
const fs = require('fs');
const path = require('path');

const systemsDir = path.join(__dirname, 'systems');
const results = [];

fs.readdirSync(systemsDir)
  .filter(f => f.endsWith('.js'))
  .forEach(file => {
    const fullPath = path.join(systemsDir, file);
    try {
      const mod = require(fullPath);
      if (typeof mod.init === 'function') {
        mod.init();
        results.push(`[ OK ] ${file}`);
      } else {
        results.push(`[stub] ${file}`);
      }
    } catch (err) {
      results.push(`[ERR ] ${file}: ${err.message}`);
    }
  });

console.log('\n=== System Test Results ===');
results.forEach(r => console.log(r));