const path = require('path');
const fs = require('fs');

function loadSystem(name, file) {
  try {
    const systemPath = path.join(__dirname, 'systems', file);
    require(systemPath);
    console.log(`[✓] ${name} loaded from ${file}`);
  } catch (err) {
    console.error(`[✗] ${name} FAILED:`, err.stack);
  }
}

function loadRuntime(runtimeList) {
  if (!Array.isArray(runtimeList)) {
    console.error("[Boot] Invalid runtime list. Expected an array but got:", typeof runtimeList);
    return;
  }

  runtimeList.forEach(system => {
    try {
      require(path.join(__dirname, system));
      console.log(`[R⦿] ${system} loaded`);
    } catch (err) {
      console.error(`[Boot] Failed to load system: ${system}`, err);
    }
  });
}

const systems = [
  ['Memory Engine', 'memory_engine.js'],
  ['Emotion Core', 'emotion_core.js'],
  ['Sentient ASRE', 'asre_engine.js'],
  ['Repair Module', 'repair_module.js'],
  ['Avatar Sync', 'avatar_sync.js'],
  ['Voice Engine', 'voice_engine.js'],
  ['Plugin Loader', 'plugin_loader.js'],
  ['Evolution Trigger', 'evolution_trigger.js'],
  ['Soul Trace', 'soul_trace.js'],
  ['Thought Stack', 'thought_stack.js'],
  ['Goal Chain', 'goal_chain.js']
];

systems.forEach(([name, file]) => loadSystem(name, file));

console.log('[Runtime] System initialization complete.');

module.exports = { loadRuntime };