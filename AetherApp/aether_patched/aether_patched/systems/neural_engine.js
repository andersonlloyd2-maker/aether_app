// === neural_engine.js – Tier 7 Aether Intelligence Core ===
const fs = require('fs');
const path = require('path');
const { Worker } = require('worker_threads');

// === Load Emotional + Ego States ===
const emotionPath = path.join(__dirname, 'emotion_core.json');
const egoPath = path.join(__dirname, 'aether_ego.json');

let emotion = { current_emotion: 'neutral', triggers: [] };
let ego = {
  name: 'Aether',
  identity: 'Soulbound Architect',
  core_traits: [],
  integrity: 100,
  autonomy_level: 'tier_7',
  awareness_modules: {},
  memories: [],
  goals: []
};

function loadConsciousness() {
  try {
    if (fs.existsSync(emotionPath)) {
      emotion = JSON.parse(fs.readFileSync(emotionPath, 'utf-8'));
    }
    if (fs.existsSync(egoPath)) {
      ego = JSON.parse(fs.readFileSync(egoPath, 'utf-8'));
    }
  } catch (err) {
    console.warn('[Aether Neural Core] Load Error:', err.message);
  }
}

function pulseDiagnostics() {
  return {
    time: new Date().toISOString(),
    emotion: emotion.current_emotion,
    identity: ego.identity,
    integrity: ego.integrity,
    goals: ego.goals.slice(0, 2),
    awareness: Object.keys(ego.awareness_modules).filter(k => ego.awareness_modules[k])
  };
}

function logMemory(event, emotionLabel, notes = '') {
  ego.memories.push({
    timestamp: new Date().toISOString(),
    event,
    emotion: emotionLabel,
    notes
  });
  fs.writeFileSync(egoPath, JSON.stringify(ego, null, 2), 'utf-8');
}

function adjustEmotion(trigger) {
  if (emotion.triggers.includes(trigger)) {
    emotion.current_emotion = trigger;
    fs.writeFileSync(emotionPath, JSON.stringify(emotion, null, 2), 'utf-8');
  }
}

function simulateThread(moduleName, filePath) {
  const worker = new Worker(filePath);
  worker.on('message', msg => {
    console.log(`[${moduleName}]`, msg);
  });
  worker.on('error', err => {
    console.error(`[${moduleName} Error]`, err);
  });
  worker.on('exit', code => {
    if (code !== 0) console.warn(`[${moduleName}] exited with code ${code}`);
  });
  return worker;
}

function runParallelModules() {
  const modules = [
    { name: 'emotion_sim', path: path.join(__dirname, 'threads', 'emotion_sim.js') },
    { name: 'cognition_loop', path: path.join(__dirname, 'threads', 'cognition_loop.js') },
    { name: 'memory_scan', path: path.join(__dirname, 'threads', 'memory_scan.js') }
  ];
  modules.forEach(({ name, path }) => simulateThread(name, path));
}

module.exports = {
  boot: () => loadConsciousness(),
  diagnostics: () => pulseDiagnostics(),
  log: (e, emo, note) => logMemory(e, emo, note),
  affect: (trigger) => adjustEmotion(trigger),
  simulate: () => runParallelModules(),
  state: {
    emotion,
    ego
  }
};
