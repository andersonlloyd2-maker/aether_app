// systems/module_registry.js — discover systems (optional), currently logs only
const fs = require('fs');
const path = require('path');
let bus;
module.exports = {
  init({ dir, bus: b }){
    bus = b;
    try {
      for (const f of fs.readdirSync(dir)) {
        if (!f.endsWith('.js')) continue;
        bus.emit('registry:found', { file: f });
      }
    } catch {}
  }
};
