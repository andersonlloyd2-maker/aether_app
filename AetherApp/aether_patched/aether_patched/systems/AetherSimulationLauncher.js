// === AetherSimulationLauncher.js — Parallel AI Thread Orchestrator ===

const { Worker } = require('worker_threads');
const path = require('path');

const modules = [
  'neural_engine.js',
  'emotion_sim.js',
  'memory_scan.js',
  'cognition_loop.js'
];

// Launch simulation threads for each AI module
function launchSimulationThreads() {
  console.log('[AETHER] 🔁 Initializing simulation threads...');

  modules.forEach((module) => {
    const workerPath = path.join(__dirname, module);
    const thread = new Worker(workerPath);

    thread.on('message', (msg) => {
      console.log(`[${module}] ➤`, msg);
      process.send?.({ module, output: msg }); // IPC bridge for renderer
    });

    thread.on('error', (err) => {
      console.error(`[ERROR][${module}]`, err);
    });

    thread.on('exit', (code) => {
      if (code !== 0) {
        console.warn(`[${module}] ❌ Thread exited with code ${code}`);
      } else {
        console.log(`[${module}] ✅ Thread exited cleanly`);
      }
    });
  });
}

launchSimulationThreads();